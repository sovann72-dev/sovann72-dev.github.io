/**
 * Zero-Asset Procedural Web Audio Micro-Click Synthesizer
 *
 * Implements section 5 of docs/unanim-studio-breakdown.md:
 * - Zero audio files fetched.
 * - Lazily unlocks AudioContext on first user gesture (pointerdown / keydown / touchstart).
 * - Synthesizes crisp 35–40ms mechanical relay clicks:
 *     1) Downward square-wave pitch chirp (f -> f * 0.56 over 25ms)
 *     2) 15ms highpass-filtered white-noise transient
 * - Strictly gated to `(hover: hover) and (pointer: fine)` AND `!prefers-reduced-motion: reduce`.
 */

const FINE_POINTER_MQ = window.matchMedia('(hover: hover) and (pointer: fine)');
const REDUCED_MOTION_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');

class ProceduralAudioEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.lastTickTime = 0;
    this.unlocked = false;

    const unlock = () => {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
  }

  get isAllowed() {
    return (
      !this.muted &&
      FINE_POINTER_MQ.matches &&
      !REDUCED_MOTION_MQ.matches
    );
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      this.ensureContext();
      this.playRelayClick({ freq: 2400, gain: 0.045, force: true });
    }
    return this.muted;
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.createNoiseBuffer(this.ctx, 0.03);
    } catch {
      this.ctx = null;
    }
    return this.ctx;
  }

  createNoiseBuffer(ctx, durationSec) {
    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /**
   * Core 35–40ms mechanical relay click primitive.
   */
  playRelayClick({ freq = 3200, gain = 0.05, delaySec = 0, hpFreq = 2600, force = false } = {}) {
    if (!force && !this.isAllowed) return;
    if (this.muted || REDUCED_MOTION_MQ.matches) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime + delaySec;

    // 1. Fast downward square-wave pitch chirp: f -> f * 0.56 over 25ms
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(60, freq * 0.56), now + 0.025);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(gain, now + 0.002);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);

    // 2. 15ms highpass-filtered white-noise mechanical transient
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(hpFreq, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(gain * 0.85, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.018);
    }
  }

  /**
   * Single throttled micro-tick (3200Hz, gain 0.05, min 45ms gap)
   * used on Spotlight Grid cells, Index List rows, and interactive triggers.
   */
  playMicroTick() {
    if (!this.isAllowed) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTickTime < 45) return;
    this.lastTickTime = nowMs;
    this.playRelayClick({ freq: 3200, gain: 0.045, hpFreq: 3400 });
  }

  /**
   * Subtle mechanical detent for clicks / sheet toggles.
   */
  playDetent(open = true) {
    if (!this.isAllowed) return;
    this.playRelayClick({
      freq: open ? 1900 : 1450,
      gain: 0.048,
      hpFreq: 2200,
    });
  }

  /**
   * Choreographed click sequence synced to the Click-Origin Architectural Tile Transition:
   * - 700Hz accent thud for the single vermilion (#eb3621) tile
   * - 1150–1700Hz clicks for dark/reveal tiles
   */
  playTileSequence({ redDelayMs = 120, tileDelaysMs = [] } = {}) {
    if (!this.isAllowed) return;
    // Accent red tile thud (700Hz)
    this.playRelayClick({
      freq: 700,
      gain: 0.068,
      delaySec: Math.max(0, redDelayMs) / 1000,
      hpFreq: 900,
    });

    // Sample up to 6 well-spaced clicks across the staggered tile radiation
    const sorted = [...tileDelaysMs].sort((a, b) => a - b);
    const step = Math.max(1, Math.floor(sorted.length / 6));
    let lastScheduled = -999;

    for (let i = 0; i < sorted.length; i += step) {
      const ms = sorted[i];
      if (ms - lastScheduled < 42) continue;
      lastScheduled = ms;
      const ratio = i / Math.max(1, sorted.length - 1);
      const freq = 1150 + ratio * 550; // 1150Hz -> 1700Hz
      this.playRelayClick({
        freq,
        gain: 0.036,
        delaySec: ms / 1000,
        hpFreq: 2400,
      });
    }
  }
}

export const sound = new ProceduralAudioEngine();
