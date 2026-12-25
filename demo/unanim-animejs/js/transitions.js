/**
 * Click-Origin Architectural Tile Transition Engine (Anime.js v4 + View Transitions API + Canvas)
 *
 * Implements section 3 of docs/unanim-studio-breakdown.md:
 * - Captures last pointerdown `{ x, y }` (falls back to viewport center for keyboard / boot).
 * - Divides viewport into a 4-column architectural tile grid on desktop (2×2 on mobile).
 * - Radiates tiles outward using `distance * 0.55 + random * 0.45`.
 * - Exactly ONE random tile flashes surgical vermilion (`#eb3621`) before revealing.
 * - Uses `document.startViewTransition` (keeping bottom pill bolted via `view-transition-name: menu-bar`),
 *   with clean fallback when `startViewTransition` is unsupported.
 * - Skips cleanly under `prefers-reduced-motion: reduce`.
 */

import { animate, createSeededRandom } from 'https://cdn.jsdelivr.net/npm/animejs@4/+esm';
import { sound } from './audio.js';

const REDUCED_MOTION_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const ACCENT_HEX = '#eb3621';
const DARK_HEX = '#060607';
const HAIRLINE_STROKE = 'rgba(255, 255, 255, 0.12)';

class TileTransitionController {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.lastPointer = null;
    this.isTransitioning = false;
    this.seedCounter = 1337;

    window.addEventListener(
      'pointerdown',
      (e) => {
        this.lastPointer = { x: e.clientX, y: e.clientY, time: performance.now() };
      },
      { passive: true, capture: true },
    );
  }

  init(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl ? canvasEl.getContext('2d') : null;
  }

  getOrigin(explicitOrigin) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (explicitOrigin && Number.isFinite(explicitOrigin.x) && Number.isFinite(explicitOrigin.y)) {
      return explicitOrigin;
    }
    if (this.lastPointer && performance.now() - this.lastPointer.time < 1200) {
      return { x: this.lastPointer.x, y: this.lastPointer.y };
    }
    return { x: vw / 2, y: vh / 2 };
  }

  sizeCanvas() {
    if (!this.canvas || !this.ctx) return { vw: window.innerWidth, vh: window.innerHeight };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    this.canvas.width = Math.round(vw * dpr);
    this.canvas.height = Math.round(vh * dpr);
    this.canvas.style.width = `${vw}px`;
    this.canvas.style.height = `${vh}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { vw, vh };
  }

  buildTiles(origin) {
    const { vw, vh } = this.sizeCanvas();
    const isMobile = vw < 768;
    const cols = isMobile ? 2 : 4;
    const rows = isMobile ? 2 : Math.max(3, Math.round((vh / vw) * cols));
    const tw = vw / cols;
    const th = vh / rows;
    const maxDist = Math.hypot(
      Math.max(origin.x, vw - origin.x),
      Math.max(origin.y, vh - origin.y),
    ) || 1;

    const rand = createSeededRandom(this.seedCounter++);
    const tiles = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * tw;
        const cy = (r + 0.5) * th;
        const distNorm = Math.hypot(cx - origin.x, cy - origin.y) / maxDist;
        const jitter = rand();
        // Exact formula from unanim-studio-breakdown.md: distance * 0.55 + random * 0.45
        const order = distNorm * 0.55 + jitter * 0.45;
        tiles.push({
          x: Math.floor(c * tw),
          y: Math.floor(r * th),
          w: Math.ceil(tw) + 1,
          h: Math.ceil(th) + 1,
          order,
          isAccent: false,
        });
      }
    }

    // Exactly ONE random tile flashes surgical #eb3621
    const accentIdx = Math.min(
      tiles.length - 1,
      Math.max(0, Math.floor(rand() * tiles.length)),
    );
    if (tiles[accentIdx]) {
      tiles[accentIdx].isAccent = true;
    }

    return { tiles, vw, vh };
  }

  /**
   * Boot Intro tile reveal: starts fully covered in `#060607`, radiates tiles open from center
   * with 1 surgical `#eb3621` tile flash.
   */
  async playBootReveal() {
    if (!this.canvas || !this.ctx || REDUCED_MOTION_MQ.matches) {
      if (this.canvas) this.canvas.hidden = true;
      return;
    }

    const origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const { tiles, vw, vh } = this.buildTiles(origin);
    this.canvas.hidden = false;

    const totalMs = 760;
    const accentTile = tiles.find((t) => t.isAccent);
    sound.playTileSequence({
      redDelayMs: accentTile ? accentTile.order * 380 : 120,
      tileDelaysMs: tiles.map((t) => t.order * 440),
    });

    const state = { t: 0 };
    await new Promise((resolve) => {
      animate(state, {
        t: [0, 1],
        duration: totalMs,
        ease: 'linear',
        onUpdate: () => {
          const ctx = this.ctx;
          ctx.clearRect(0, 0, vw, vh);

          for (const tile of tiles) {
            const start = tile.order * 0.52;
            const redEnd = start + 0.22;
            const end = start + (tile.isAccent ? 0.34 : 0.18);

            if (state.t < start) {
              ctx.fillStyle = DARK_HEX;
              ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
              ctx.strokeStyle = HAIRLINE_STROKE;
              ctx.strokeRect(tile.x + 0.5, tile.y + 0.5, tile.w - 1, tile.h - 1);
            } else if (tile.isAccent && state.t < redEnd) {
              ctx.fillStyle = ACCENT_HEX;
              ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
            } else if (state.t < end) {
              ctx.fillStyle = DARK_HEX;
              ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
            }
          }
        },
        onComplete: () => {
          this.ctx.clearRect(0, 0, vw, vh);
          this.canvas.hidden = true;
          resolve();
        },
      });
    });
  }

  /**
   * Click-origin two-phase architectural tile route transition integrated with
   * `document.startViewTransition` (with clean canvas fallback & reduced-motion bypass).
   */
  async runRouteTransition(updateDomFn, { origin: explicitOrigin } = {}) {
    if (this.isTransitioning) return;

    if (REDUCED_MOTION_MQ.matches || !this.canvas || !this.ctx) {
      await updateDomFn();
      return;
    }

    this.isTransitioning = true;
    const origin = this.getOrigin(explicitOrigin);
    const { tiles, vw, vh } = this.buildTiles(origin);
    this.canvas.hidden = false;

    const accentTile = tiles.find((t) => t.isAccent);
    sound.playTileSequence({
      redDelayMs: 260 + (accentTile ? accentTile.order * 220 : 120),
      tileDelaysMs: tiles.map((t) => t.order * 240),
    });

    try {
      // Phase 1: Radiate cover tiles outward from click origin (0 -> 1)
      const coverState = { t: 0 };
      await new Promise((resolve) => {
        animate(coverState, {
          t: [0, 1],
          duration: 300,
          ease: 'linear',
          onUpdate: () => {
            const ctx = this.ctx;
            ctx.clearRect(0, 0, vw, vh);
            for (const tile of tiles) {
              const threshold = tile.order * 0.65;
              if (coverState.t >= threshold) {
                const isRedFlash = tile.isAccent && coverState.t < threshold + 0.26;
                ctx.fillStyle = isRedFlash ? ACCENT_HEX : DARK_HEX;
                ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
                ctx.strokeStyle = HAIRLINE_STROKE;
                ctx.strokeRect(tile.x + 0.5, tile.y + 0.5, tile.w - 1, tile.h - 1);
              }
            }
          },
          onComplete: () => {
            // Ensure full solid cover before DOM swap
            this.ctx.fillStyle = DARK_HEX;
            this.ctx.fillRect(0, 0, vw, vh);
            resolve();
          },
        });
      });

      // Midpoint DOM swap via native View Transitions API when available
      // (keeps bottom pill bolted via `view-transition-name: menu-bar`)
      if (typeof document.startViewTransition === 'function') {
        document.documentElement.dataset.vtMode = 'tile-swap';
        const vt = document.startViewTransition(async () => {
          await updateDomFn();
        });
        try {
          await vt.finished;
        } catch {
          // Ignore aborted transition errors
        } finally {
          delete document.documentElement.dataset.vtMode;
        }
      } else {
        await updateDomFn();
      }

      // Phase 2: Peel tiles open radiating outward from the same click origin
      // with the single surgical vermilion tile flashing cleanly before reveal
      const revealState = { t: 0 };
      await new Promise((resolve) => {
        animate(revealState, {
          t: [0, 1],
          duration: 460,
          ease: 'linear',
          onUpdate: () => {
            const ctx = this.ctx;
            ctx.clearRect(0, 0, vw, vh);
            for (const tile of tiles) {
              const start = tile.order * 0.52;
              const redEnd = start + 0.24;
              const end = start + (tile.isAccent ? 0.34 : 0.16);

              if (revealState.t < start) {
                ctx.fillStyle = DARK_HEX;
                ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
                ctx.strokeStyle = HAIRLINE_STROKE;
                ctx.strokeRect(tile.x + 0.5, tile.y + 0.5, tile.w - 1, tile.h - 1);
              } else if (tile.isAccent && revealState.t < redEnd) {
                ctx.fillStyle = ACCENT_HEX;
                ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
              } else if (revealState.t < end) {
                ctx.fillStyle = DARK_HEX;
                ctx.fillRect(tile.x, tile.y, tile.w, tile.h);
              }
            }
          },
          onComplete: () => {
            this.ctx.clearRect(0, 0, vw, vh);
            this.canvas.hidden = true;
            resolve();
          },
        });
      });
    } finally {
      this.isTransitioning = false;
    }
  }
}

export const transitions = new TileTransitionController();
