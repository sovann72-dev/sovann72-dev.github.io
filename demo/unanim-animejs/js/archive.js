/**
 * Infinite 3-Depth Parallax Spatial Canvas (Archive) + FLIP Lightbox
 *
 * Implements section 4 of docs/unanim-studio-breakdown.md:
 * - Deterministic Mulberry32 PRNG distributes specimens across 3 speed planes (0.3x, 0.6x, 1.0x).
 * - Seamless modulo wrapping in both X and Y via Anime.js `wrap()`.
 * - Drag with throw inertia (`velocity * 180`), wheel/trackpad 2D panning, and keyboard arrow panning.
 * - Frame-rate-independent lerp: `1 - Math.pow(0.91, dt / 16.667)`.
 * - WCAG 2.2.2 visible Pause/Resume toggle for ambient drift.
 * - FLIP Lightbox via native Web Animations API / Anime.js `waapi` animating directly from live viewport rect
 *   to centered focus and cleanly back to its exact live canvas slot on close.
 */

import { wrap, cubicBezier, animate } from 'https://cdn.jsdelivr.net/npm/animejs@4/+esm';
import { ARCHIVE_SPECIMENS } from './data.js';
import { generatePlate } from './visuals.js';
import { sound } from './audio.js';

const REDUCED_MOTION_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const EASE_FLIP = cubicBezier(0.16, 1, 0.3, 1);
const PLANE_SPEEDS = [0.3, 0.6, 1.0];
const PLANE_SCALES = [0.76, 0.88, 1.0];
const PLANE_OPACITIES = [0.58, 0.82, 1.0];

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class SpatialArchive {
  constructor({ stageEl, hudEl, pauseBtn, resetBtn, lightboxDialog }) {
    this.stageEl = stageEl;
    this.hudEl = hudEl;
    this.pauseBtn = pauseBtn;
    this.resetBtn = resetBtn;
    this.dialog = lightboxDialog;

    this.active = false;
    this.rafId = 0;
    this.lastFrame = 0;

    // Virtual world tile dimensions (large enough to prevent visible repetition)
    this.tileW = 2400;
    this.tileH = 1720;

    // Camera coordinates (target vs smoothed current)
    this.camX = 0;
    this.camY = 0;
    this.targetX = 0;
    this.targetY = 0;

    // Ambient gentle drift (WCAG-pausable; disabled under reduced motion)
    this.driftPaused = REDUCED_MOTION_MQ.matches;

    // Drag & throw velocity tracking
    this.isDragging = false;
    this.dragMoved = false;
    this.pointerStart = { x: 0, y: 0 };
    this.lastPointer = { x: 0, y: 0, t: 0 };
    this.velX = 0;
    this.velY = 0;

    this.nodes = [];
    this.openItem = null;
    this.isClosingLightbox = false;

    this.buildItems();
    this.bindEvents();
    this.syncPauseButton();
  }

  buildItems() {
    if (!this.stageEl) return;
    const rand = mulberry32(0x7a4f19c3);
    const frag = document.createDocumentFragment();

    // Stratified jittered grid so specimens never stack awkwardly on top of each other
    const cols = 6;
    const rows = 3;
    const cellW = this.tileW / cols;
    const cellH = this.tileH / rows;

    ARCHIVE_SPECIMENS.forEach((spec, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const baseX = (col + 0.16 + rand() * 0.62) * cellW;
      const baseY = (row + 0.14 + rand() * 0.62) * cellH;
      const baseWidth = spec.plane === 2 ? 270 : spec.plane === 1 ? 235 : 205;
      const plateSrc = generatePlate(spec.kind, { width: 720, height: 540, variant: idx + 11 });

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `archive-card archive-plane-${spec.plane}`;
      btn.style.width = `${baseWidth}px`;
      btn.style.zIndex = String(10 + spec.plane * 10);
      btn.dataset.id = spec.id;
      btn.setAttribute('aria-label', `Inspect ${spec.code}: ${spec.title} (${spec.year})`);

      btn.innerHTML = `
        <span class="archive-card-frame" style="aspect-ratio: ${spec.aspect};">
          <img src="${plateSrc}" alt="${spec.title} architectural study plate" draggable="false" />
        </span>
        <span class="archive-card-meta">
          <span class="archive-card-code">${spec.code} · ${PLANE_SPEEDS[spec.plane].toFixed(1)}×</span>
          <span class="archive-card-title">${spec.title}</span>
        </span>
      `;

      btn.addEventListener('pointerenter', () => sound.playMicroTick());
      btn.addEventListener('click', (e) => {
        if (this.dragMoved) {
          e.preventDefault();
          return;
        }
        this.openLightbox(node);
      });

      const node = {
        spec,
        el: btn,
        imgEl: btn.querySelector('img'),
        src: plateSrc,
        baseX,
        baseY,
        speed: PLANE_SPEEDS[spec.plane],
        scale: PLANE_SCALES[spec.plane],
        opacity: PLANE_OPACITIES[spec.plane],
      };

      this.nodes.push(node);
      frag.appendChild(btn);
    });

    this.stageEl.appendChild(frag);
  }

  bindEvents() {
    if (!this.stageEl) return;

    this.stageEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      this.isDragging = true;
      this.dragMoved = false;
      this.velX = 0;
      this.velY = 0;
      this.pointerStart = { x: e.clientX, y: e.clientY };
      this.lastPointer = { x: e.clientX, y: e.clientY, t: performance.now() };
      this.stageEl.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging || !this.active) return;
      const now = performance.now();
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      const dt = Math.max(4, now - this.lastPointer.t);

      if (Math.hypot(e.clientX - this.pointerStart.x, e.clientY - this.pointerStart.y) > 6) {
        this.dragMoved = true;
      }

      this.targetX += dx;
      this.targetY += dy;
      this.velX = dx / dt;
      this.velY = dy / dt;
      this.lastPointer = { x: e.clientX, y: e.clientY, t: now };
    });

    const endDrag = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.stageEl.classList.remove('is-dragging');
      // Throw inertia (`velocity * 180`) from breakdown spec
      if (!REDUCED_MOTION_MQ.matches) {
        this.targetX += this.velX * 180;
        this.targetY += this.velY * 180;
      }
      // Reset dragMoved right after click dispatch window
      setTimeout(() => {
        this.dragMoved = false;
      }, 40);
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // 2D Wheel / Trackpad Panning
    this.stageEl.addEventListener(
      'wheel',
      (e) => {
        if (!this.active || (this.dialog && this.dialog.open)) return;
        e.preventDefault();
        this.targetX -= e.deltaX * 1.1;
        this.targetY -= e.deltaY * 1.1;
      },
      { passive: false },
    );

    // Keyboard panning when focused on stage
    this.stageEl.addEventListener('keydown', (e) => {
      if (!this.active) return;
      const step = 160;
      if (e.key === 'ArrowLeft') { this.targetX += step; e.preventDefault(); }
      else if (e.key === 'ArrowRight') { this.targetX -= step; e.preventDefault(); }
      else if (e.key === 'ArrowUp') { this.targetY += step; e.preventDefault(); }
      else if (e.key === 'ArrowDown') { this.targetY -= step; e.preventDefault(); }
    });

    if (this.pauseBtn) {
      this.pauseBtn.addEventListener('click', () => {
        this.driftPaused = !this.driftPaused;
        this.syncPauseButton();
        sound.playDetent(!this.driftPaused);
      });
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        this.targetX = 0;
        this.targetY = 0;
        sound.playDetent(true);
      });
    }

    if (this.dialog) {
      const closeBtn = this.dialog.querySelector('[data-lightbox-close]');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => this.closeLightbox());
      }

      // Intercept Esc cancel to run reverse FLIP cleanly back to canvas slot
      this.dialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        this.closeLightbox();
      });

      // Light-dismiss backdrop fallback when `closedby` isn't supported (pointerdown + pointerup outside inner box)
      const panel = this.dialog.querySelector('.lightbox-inner');
      let pressedOutside = false;
      const isOutside = (e) => {
        if (!panel) return false;
        const r = panel.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      this.dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      this.dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          this.closeLightbox();
        }
      });
    }
  }

  syncPauseButton() {
    if (!this.pauseBtn) return;
    // Per WCAG guidance: changing label text between Pause/Resume — do NOT pair with aria-pressed
    this.pauseBtn.textContent = this.driftPaused ? 'Resume Drift' : 'Pause Drift';
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.lastFrame = performance.now();
    this.layoutFrame(0);
    const loop = (now) => {
      if (!this.active) return;
      const dt = Math.min(64, Math.max(1, now - this.lastFrame));
      this.lastFrame = now;
      this.layoutFrame(dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.active = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  layoutFrame(dt) {
    if (!this.stageEl) return;

    // Gentle ambient drift when active & unpaused
    if (!this.isDragging && !this.driftPaused && !REDUCED_MOTION_MQ.matches && !(this.dialog && this.dialog.open)) {
      this.targetX -= dt * 0.022;
      this.targetY -= dt * 0.011;
    }

    // Frame-rate-independent lerp: 1 - 0.91 ** (dt / 16.667)
    const lerpFactor = REDUCED_MOTION_MQ.matches ? 1 : 1 - Math.pow(0.91, dt / 16.667);
    this.camX += (this.targetX - this.camX) * lerpFactor;
    this.camY += (this.targetY - this.camY) * lerpFactor;

    const vw = this.stageEl.clientWidth || window.innerWidth;
    const vh = this.stageEl.clientHeight || window.innerHeight;
    const padX = 320;
    const padY = 260;

    for (const node of this.nodes) {
      const rawX = node.baseX + this.camX * node.speed;
      const rawY = node.baseY + this.camY * node.speed;
      const wrappedX = wrap(rawX, -padX, this.tileW - padX);
      const wrappedY = wrap(rawY, -padY, this.tileH - padY);

      // Center virtual canvas nicely around viewport
      const screenX = wrappedX - (this.tileW - vw) * 0.25;
      const screenY = wrappedY - (this.tileH - vh) * 0.25;

      node.el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${node.scale})`;
      node.el.style.opacity = this.openItem === node ? '0' : String(node.opacity);
    }

    if (this.hudEl) {
      const speedMag = Math.hypot(this.targetX - this.camX, this.targetY - this.camY);
      this.hudEl.textContent = `X ${Math.round(-this.camX).toString().padStart(5, ' ')}  ·  Y ${Math.round(-this.camY).toString().padStart(5, ' ')}  ·  INERTIA ${speedMag.toFixed(1).padStart(5, ' ')}`;
    }
  }

  openLightbox(node) {
    if (!this.dialog || this.dialog.open) return;
    sound.playDetent(true);

    const firstRect = node.imgEl.getBoundingClientRect();
    this.openItem = node;
    node.el.style.opacity = '0';

    const img = this.dialog.querySelector('[data-lightbox-img]');
    const title = this.dialog.querySelector('[data-lightbox-title]');
    const meta = this.dialog.querySelector('[data-lightbox-meta]');
    const chrome = this.dialog.querySelectorAll('[data-lightbox-chrome]');

    img.src = node.src;
    img.alt = `${node.spec.title} architectural study plate`;
    title.textContent = node.spec.title;
    meta.textContent = `${node.spec.code} · PLANE ${node.spec.plane + 1} (${node.speed.toFixed(1)}×) · ${node.spec.year}`;

    this.dialog.showModal();

    if (REDUCED_MOTION_MQ.matches) return;

    // FLIP calculation: animate directly from live canvas rect to centered dialog frame
    const lastRect = img.getBoundingClientRect();
    const dx = firstRect.left + firstRect.width / 2 - (lastRect.left + lastRect.width / 2);
    const dy = firstRect.top + firstRect.height / 2 - (lastRect.top + lastRect.height / 2);
    const sx = Math.max(0.1, firstRect.width / Math.max(1, lastRect.width));
    const sy = Math.max(0.1, firstRect.height / Math.max(1, lastRect.height));

    img.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})` },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
      ],
      {
        duration: 540,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      },
    );

    animate(chrome, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 360,
      delay: 140,
      ease: EASE_FLIP,
    });
  }

  async closeLightbox() {
    if (!this.dialog || !this.dialog.open || this.isClosingLightbox) return;
    this.isClosingLightbox = true;
    sound.playDetent(false);

    const node = this.openItem;
    const img = this.dialog.querySelector('[data-lightbox-img]');
    const chrome = this.dialog.querySelectorAll('[data-lightbox-chrome]');

    if (!REDUCED_MOTION_MQ.matches && node && img) {
      animate(chrome, {
        opacity: [1, 0],
        duration: 180,
        ease: 'outQuad',
      });

      const currentRect = img.getBoundingClientRect();
      const targetRect = node.imgEl.getBoundingClientRect();
      const dx = targetRect.left + targetRect.width / 2 - (currentRect.left + currentRect.width / 2);
      const dy = targetRect.top + targetRect.height / 2 - (currentRect.top + currentRect.height / 2);
      const sx = Math.max(0.1, targetRect.width / Math.max(1, currentRect.width));
      const sy = Math.max(0.1, targetRect.height / Math.max(1, currentRect.height));

      const anim = img.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})` },
        ],
        {
          duration: 380,
          easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
          fill: 'both',
        },
      );

      try {
        await anim.finished;
      } catch {
        // ignore cancel
      }
      anim.cancel();
    }

    this.dialog.close();
    if (node) {
      node.el.style.opacity = String(node.opacity);
    }
    this.openItem = null;
    this.isClosingLightbox = false;
  }
}
