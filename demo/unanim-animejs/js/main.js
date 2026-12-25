/**
 * KINETIK / 04 — Main Anime.js v4 Orchestration
 *
 * Implements every interactive mechanism cataloged in docs/unanim-studio-breakdown.md:
 * 1. Boot Intro Choreography (`is-booting` -> `is-intro` -> `is-intro-reveal` -> `is-booted`)
 * 2. Live Utility Clock (`Intl.DateTimeFormat`) + Scroll-Fold Availability Pill + 3D Scroll-Reactive Emblem
 * 3. Scroll-Scrubbed Hero Media & Shade Veil (Native CSS SDA + Anime.js fallback)
 * 4. Hidden-Until-Hovered Spotlight Grid + Distance-Staggered `+` Crosshairs (`Math.hypot`, `min(d,6)*70ms`)
 * 5. Dual-Mode Project Index (Matrix Grid <-> Expanding Index List via 280ms 6px blur-dissolve)
 * 6. Receding-Page Light-Mode Case-Study Sheet (`<dialog>`, dynamic scroll `transform-origin`,
 *    `img.decode()` 600ms timeout cap, click-side entry, History/popstate sync, live `001 / N` counter)
 * 7. Interactive Capability Switcher with Oversized Split Display Type & 4px Blur Crossfade
 * 8. Snap-Scroll Narrative Reel with `steps(1)` Tile-Flicker Swaps + `1.06 -> 1.00` Settle Zoom
 * 9. Infinite 3-Depth Parallax Spatial Archive + FLIP Lightbox (via `./archive.js`)
 * 10. Floating Bottom-Center Pill Nav + Unified Inquiry Sheet (Upward `clip-path` Morph, 640ms/420ms)
 * 11. Click-Origin Architectural Tile Page Transitions (via `./transitions.js`)
 * 12. Footer Hover-Reveal Matrix (`footer-cells`, 1000ms hover fade) + Procedural Web Audio (`./audio.js`)
 */

import {
  animate,
  createTimeline,
  cubicBezier,
  remove,
  set,
  stagger,
  steps,
} from 'https://cdn.jsdelivr.net/npm/animejs@4/+esm';

import {
  CAPABILITIES,
  FOOTER_CELLS,
  GRID_CELLS,
  PROJECTS,
  REEL_CHAPTERS,
  STUDIO_META,
} from './data.js';
import { generatePlate } from './visuals.js';
import { sound } from './audio.js';
import { transitions } from './transitions.js';
import { SpatialArchive } from './archive.js';

// ── Capability & Preference Media Queries ──
const FINE_POINTER_MQ = window.matchMedia('(hover: hover) and (pointer: fine)');
const REDUCED_MOTION_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');

// ── Tokenized Asymmetric Easing Curves & Durations ──
const EASE_QUINT = cubicBezier(0.23, 1, 0.32, 1);
const EASE_EXPO = cubicBezier(0.16, 1, 0.3, 1);
const EASE_MORPH = cubicBezier(0.32, 0.72, 0, 1);

const DUR = {
  press: 120,
  hover: 200,
  close: 200,
  open: 300,
  reveal: 600,
  morphOpen: 640,
  morphClose: 420,
};

// ── Global Runtime State ──
const state = {
  route: 'index', // 'index' | 'reel' | 'archive'
  workMode: 'grid', // 'grid' | 'list'
  activeDockPanel: null, // null | 'menu' | 'inquiry'
  dockAnimating: false,
  activeProjectId: null,
  activeCapabilityIdx: 0,
  reelIndex: 0,
  reelLocked: false,
  scrollVelocity: 0,
};

// ── Cached DOM References ──
const els = {
  html: document.documentElement,
  bootCurtain: document.getElementById('boot-curtain'),
  tileCanvas: document.getElementById('tile-transition-canvas'),
  studioClock: document.getElementById('studio-clock'),
  sfxToggle: document.getElementById('sfx-toggle'),
  availabilityPill: document.getElementById('availability-pill'),
  emblemCanvas: document.getElementById('emblem-3d-canvas'),
  stagePage: document.getElementById('stage-page'),

  // Views
  viewIndex: document.getElementById('view-index'),
  viewReel: document.getElementById('view-reel'),
  viewArchive: document.getElementById('view-archive'),

  // Hero
  heroSection: document.getElementById('hero-section'),
  heroPlateImg: document.getElementById('hero-plate-img'),
  heroShadeVeil: document.getElementById('hero-shade-veil'),

  // Work Index (Spotlight Grid + Expanding List)
  workStage: document.getElementById('work-stage'),
  spotlightGridWrap: document.getElementById('spotlight-grid-wrap'),
  spotlightGrid: document.getElementById('spotlight-grid'),
  gridCrosshairs: document.getElementById('grid-crosshairs'),
  indexListWrap: document.getElementById('index-list-wrap'),
  indexList: document.getElementById('index-list'),

  // Capabilities
  capGiantWord: document.getElementById('cap-giant-word'),
  capTabs: document.getElementById('cap-tabs'),
  capDetail: document.getElementById('cap-detail'),
  capDetailIndex: document.getElementById('cap-detail-index'),
  capDetailTitle: document.getElementById('cap-detail-title'),
  capDetailDesc: document.getElementById('cap-detail-desc'),
  capDetailSpecs: document.getElementById('cap-detail-specs'),
  capVisualImg: document.getElementById('cap-visual-img'),

  // Footer
  footerCells: document.getElementById('footer-cells'),

  // Reel
  reelStage: document.getElementById('reel-stage'),
  reelBgImg: document.getElementById('reel-bg-img'),
  reelShutterGrid: document.getElementById('reel-shutter-grid'),
  reelChapterCode: document.getElementById('reel-chapter-code'),
  reelCounter: document.getElementById('reel-counter'),
  reelHeading: document.getElementById('reel-heading'),
  reelBody: document.getElementById('reel-body'),
  reelMetric: document.getElementById('reel-metric'),
  reelDots: document.getElementById('reel-dots'),
  reelPrev: document.getElementById('reel-prev'),
  reelNext: document.getElementById('reel-next'),

  // Bottom Morphing Dock
  bottomDock: document.getElementById('bottom-dock'),
  dockScrim: document.getElementById('dock-scrim'),
  dockCurrentRoute: document.getElementById('dock-current-route'),
  menuToggleBtn: document.getElementById('menu-toggle-btn'),
  menuPanel: document.getElementById('menu-panel'),
  inquiryPanel: document.getElementById('inquiry-panel'),
  inquiryForm: document.getElementById('inquiry-form'),
  inquiryStatus: document.getElementById('inquiry-status'),

  // Case Study Dialog
  caseDialog: document.getElementById('case-study-dialog'),
  caseSheet: document.getElementById('case-sheet'),
  caseScroll: document.getElementById('case-scroll'),
  caseCrumbCurrent: document.getElementById('case-crumb-current'),
  caseFigureCounter: document.getElementById('case-figure-counter'),
  caseCloseBtn: document.getElementById('case-close-btn'),
  caseClient: document.getElementById('case-client'),
  caseDiscipline: document.getElementById('case-discipline'),
  caseYear: document.getElementById('case-year'),
  caseTitle: document.getElementById('case-title'),
  caseSummary: document.getElementById('case-summary'),
  caseMetrics: document.getElementById('case-metrics'),
  caseCoverImg: document.getElementById('case-cover-img'),
  caseCoverCaption: document.getElementById('case-cover-caption'),
  caseNarrative: document.getElementById('case-narrative'),
  casePlates: document.getElementById('case-plates'),
  caseNextBtn: document.getElementById('case-next-btn'),
  caseNextTitle: document.getElementById('case-next-title'),

  // Archive
  archiveStage: document.getElementById('archive-stage'),
  archiveCoords: document.getElementById('archive-coords'),
  archivePauseBtn: document.getElementById('archive-pause-btn'),
  archiveResetBtn: document.getElementById('archive-reset-btn'),
  archiveLightbox: document.getElementById('archive-lightbox'),
};

let spatialArchive = null;
let caseStudyOpen = false;
let caseStudyClosing = false;
let lastCaseSide = 'right';

// ==========================================================================
// 1. LIVE UTILITY CLOCK (`Intl.DateTimeFormat`) & SFX TOGGLE
// ==========================================================================
function initUtilityChrome() {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: STUDIO_META.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const updateClock = () => {
    if (els.studioClock) {
      els.studioClock.textContent = formatter.format(new Date());
    }
  };
  updateClock();
  setInterval(updateClock, 1000);

  if (els.sfxToggle) {
    const labelEl = els.sfxToggle.querySelector('[data-sfx-label]');
    els.sfxToggle.addEventListener('click', () => {
      const muted = sound.toggleMute();
      els.sfxToggle.setAttribute('aria-pressed', String(!muted));
      if (labelEl) labelEl.textContent = muted ? 'SFX OFF' : 'SFX ON';
    });
  }
}

// ==========================================================================
// 2. SCROLL-FOLD AVAILABILITY PILL + SCROLL-SCRUB HERO + LAZY 3D EMBLEM
// ==========================================================================
function initScrollOrchestration() {
  let lastScrollY = window.scrollY;
  let lastScrollTime = performance.now();
  let ticking = false;

  const supportsCssSda = CSS.supports(
    '(animation-timeline: view()) and (animation-range: exit 0% exit 100%)',
  );

  const onScrollFrame = () => {
    ticking = false;
    const y = window.scrollY;
    const now = performance.now();
    const dt = Math.max(8, now - lastScrollTime);
    const dy = y - lastScrollY;

    // Smooth scroll velocity fed into the 3D wireframe emblem
    state.scrollVelocity = Math.max(-40, Math.min(40, (dy / dt) * 16));
    lastScrollY = y;
    lastScrollTime = now;

    // Fold sticky top-right Availability Pill once past the fold on Index view
    if (els.availabilityPill) {
      const foldThreshold = Math.min(window.innerHeight * 0.48, 380);
      const shouldFold = state.route === 'index' && y > foldThreshold;
      els.availabilityPill.classList.toggle('is-folded', shouldFold);
    }

    // Fallback hero depth scrub & shade veil when CSS Scroll-Driven Animations aren't supported
    if (!supportsCssSda && !REDUCED_MOTION_MQ.matches && state.route === 'index' && els.heroSection) {
      const vh = els.heroSection.offsetHeight || window.innerHeight;
      const p = Math.max(0, Math.min(1, y / vh));
      if (els.heroPlateImg) {
        const yPct = -7 + p * 8; // -7% -> +1%
        els.heroPlateImg.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
      }
      if (els.heroShadeVeil) {
        els.heroShadeVeil.style.opacity = (0.12 + p * 0.73).toFixed(3);
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true },
  );

  // Lazy-initialize subtle scroll-reactive 3D wireframe octahedron emblem over SVG fallback
  const initLazy3DEmblem = () => {
    const canvas = els.emblemCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const vertices = [
      [0, 1, 0],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0],
      [0, 0, -1],
      [0, -1, 0],
    ];
    const edges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    let rotY = 0.4;
    let rotX = 0.35;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Decay velocity smoothly toward ambient idle rotation
      state.scrollVelocity *= 0.92;
      if (!REDUCED_MOTION_MQ.matches) {
        rotY += 0.014 + state.scrollVelocity * 0.012;
        rotX += 0.006 + Math.abs(state.scrollVelocity) * 0.004;
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = vertices.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const persp = 2.6 / (2.6 - z2 * 0.65);
        return [w / 2 + x1 * 20 * persp, h / 2 - y2 * 20 * persp, z2];
      });

      ctx.lineWidth = 1.6;
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = 0.35 + ((pa[2] + pb[2]) * 0.5 + 1) * 0.32;
        ctx.strokeStyle = `rgba(245, 245, 244, ${Math.min(0.95, Math.max(0.22, depthAlpha))})`;
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
      }

      // Surgical vermilion apex datum dot
      const apex = projected[0];
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(apex[0] - 2.2, apex[1] - 2.2, 4.4, 4.4);

      if (!REDUCED_MOTION_MQ.matches) {
        requestAnimationFrame(draw);
      }
    };

    draw();
    canvas.parentElement?.classList.add('is-webgl-ready');
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(initLazy3DEmblem, { timeout: 900 });
  } else {
    setTimeout(initLazy3DEmblem, 300);
  }
}

// ==========================================================================
// 3. SPOTLIGHT GRID + DISTANCE-STAGGERED `+` CROSSHAIRS + EXPANDING LIST
// ==========================================================================
function initWorkIndex() {
  const projectMap = new Map(PROJECTS.map((p) => [p.id, p]));
  const mediaImgs = [];
  const crosshairNodes = [];

  // 3a. Build 4x4 asymmetric Spotlight Grid with deliberate negative-space spacers
  const gridFrag = document.createDocumentFragment();
  GRID_CELLS.forEach((cell) => {
    const el = document.createElement('div');
    el.className = `grid-cell cell-${cell.type}`;
    el.dataset.row = String(cell.row);
    el.dataset.col = String(cell.col);
    el.setAttribute('role', 'listitem');

    if (cell.type === 'spacer') {
      el.innerHTML = `<span class="spacer-note">${cell.note}</span>`;
      gridFrag.appendChild(el);
      return;
    }

    const project = projectMap.get(cell.projectId);
    if (!project) return;
    el.dataset.projectId = project.id;

    if (cell.type === 'media') {
      const src = generatePlate(project.visualKind, { width: 880, height: 700, variant: Number(project.index) });
      el.innerHTML = `
        <button type="button" class="cell-media-btn" aria-label="Open case study: ${project.title}">
          <img class="cell-media-img" src="${src}" alt="${project.title} architectural system plate" />
        </button>
      `;
      const img = el.querySelector('.cell-media-img');
      mediaImgs.push({ img, projectId: project.id });
    } else if (cell.type === 'spec') {
      el.innerHTML = `
        <button type="button" class="cell-spec-btn" aria-label="Read dossier for ${project.title}">
          <span class="spec-top">
            <span class="tabular">${project.index}</span>
            <span class="tabular">${project.year}</span>
          </span>
          <span class="spec-title">${project.title}</span>
          <span class="spec-discipline">${project.discipline}</span>
          <span class="spec-cue-mask" aria-hidden="true">
            <span class="spec-cue">View Dossier <span>→</span></span>
          </span>
        </button>
      `;
    }

    const triggerBtn = el.querySelector('button');
    triggerBtn.addEventListener('click', (e) => {
      openCaseStudy(project.id, e.clientX || window.innerWidth * 0.65);
    });

    const activateCell = () => {
      if (!FINE_POINTER_MQ.matches) return;
      focusSpotlightProject(project.id, cell.col + 0.5, cell.row + 0.5);
    };

    el.addEventListener('pointerenter', activateCell);
    gridFrag.appendChild(el);
  });

  els.spotlightGrid.appendChild(gridFrag);

  // 3b. Build 5x5 grid intersection crosshairs (`+`)
  const crossFrag = document.createDocumentFragment();
  for (let r = 0; r <= 4; r++) {
    for (let c = 0; c <= 4; c++) {
      const marker = document.createElement('span');
      marker.className = 'grid-crosshair';
      marker.style.left = `${(c / 4) * 100}%`;
      marker.style.top = `${(r / 4) * 100}%`;
      crosshairNodes.push({ el: marker, col: c, row: r });
      crossFrag.appendChild(marker);
    }
  }
  els.gridCrosshairs.appendChild(crossFrag);

  let currentFocusedProject = null;

  function focusSpotlightProject(projectId, originCol, originRow) {
    if (currentFocusedProject === projectId) return;
    currentFocusedProject = projectId;
    sound.playMicroTick();

    els.spotlightGrid.classList.add('is-focused');

    // Hard-invert active spec cell & highlight active pair
    els.spotlightGrid.querySelectorAll('.grid-cell[data-project-id]').forEach((cellEl) => {
      cellEl.classList.toggle('is-active-project', cellEl.dataset.projectId === projectId);
    });

    // Spotlight subtraction: drop ALL non-hovered media plates to opacity 0 via Anime.js
    const inactiveImgs = [];
    const activeImgs = [];
    for (const item of mediaImgs) {
      if (item.projectId === projectId) activeImgs.push(item.img);
      else inactiveImgs.push(item.img);
    }

    remove(inactiveImgs);
    remove(activeImgs);

    if (REDUCED_MOTION_MQ.matches) {
      set(inactiveImgs, { opacity: 0.12 });
      set(activeImgs, { opacity: 1 });
      crosshairNodes.forEach(({ el }) => set(el, { opacity: 0.85, scale: 1 }));
      return;
    }

    animate(inactiveImgs, {
      opacity: 0,
      duration: 240,
      ease: EASE_QUINT,
    });

    animate(activeImgs, {
      opacity: 1,
      duration: 180,
      ease: EASE_QUINT,
    });

    // Euclidean distance-staggered intersection crosshairs (`min(distance, 6) * 70ms`)
    crosshairNodes.forEach(({ el, col, row }) => {
      const dist = Math.hypot(col - originCol, row - originRow);
      const delayMs = Math.round(Math.min(dist, 6) * 70);
      remove(el);
      animate(el, {
        opacity: 0.9,
        scale: [0.55, 1],
        duration: 260,
        delay: delayMs,
        ease: EASE_EXPO,
      });
    });
  }

  function resetSpotlightGrid() {
    if (!currentFocusedProject) return;
    currentFocusedProject = null;
    els.spotlightGrid.classList.remove('is-focused');
    els.spotlightGrid
      .querySelectorAll('.grid-cell.is-active-project')
      .forEach((cellEl) => cellEl.classList.remove('is-active-project'));

    const allImgs = mediaImgs.map((m) => m.img);
    const allCrosshairs = crosshairNodes.map((n) => n.el);
    remove(allImgs);
    remove(allCrosshairs);

    if (REDUCED_MOTION_MQ.matches) {
      set(allImgs, { opacity: 1 });
      set(allCrosshairs, { opacity: 0 });
      return;
    }

    animate(allImgs, {
      opacity: 1,
      duration: 320,
      ease: EASE_QUINT,
    });

    animate(allCrosshairs, {
      opacity: 0,
      scale: 0.75,
      duration: 200,
      ease: EASE_QUINT,
    });
  }

  els.spotlightGrid.addEventListener('pointerleave', resetSpotlightGrid);

  // 3c. Build Expanding Index List Mode
  const listFrag = document.createDocumentFragment();
  const rowControllers = [];

  PROJECTS.forEach((project) => {
    const src = generatePlate(project.visualKind, { width: 480, height: 320, variant: Number(project.index) });
    const li = document.createElement('li');
    li.className = 'index-row';
    li.dataset.projectId = project.id;

    li.innerHTML = `
      <button type="button" class="index-row-trigger" aria-expanded="false">
        <span class="row-idx-wrap">
          <span class="row-marker" aria-hidden="true"></span>
          <span class="tabular">${project.index}</span>
        </span>

        <span class="row-title-cell">
          <span class="row-preview-slot" aria-hidden="true">
            <img src="${src}" alt="" />
          </span>
          <span class="row-title-wrap">
            <span class="row-title">${project.title}</span>
            <span class="row-subline">${project.summary}</span>
            <span class="row-mobile-open">Tap again to open dossier →</span>
          </span>
        </span>

        <span class="row-discipline">${project.discipline}</span>
        <span class="row-year-cell tabular">
          <span>${project.year}</span>
          <span aria-hidden="true">→</span>
        </span>
      </button>
    `;

    const trigger = li.querySelector('.index-row-trigger');
    const previewSlot = li.querySelector('.row-preview-slot');
    const titleWrap = li.querySelector('.row-title-wrap');
    const subline = li.querySelector('.row-subline');

    let isOpen = false;

    const setRowOpen = (nextOpen) => {
      if (isOpen === nextOpen) return;
      isOpen = nextOpen;
      li.classList.toggle('is-open', isOpen);
      trigger.setAttribute('aria-expanded', String(isOpen));

      remove([previewSlot, titleWrap, subline]);

      const previewW = window.innerWidth < 768 ? 84 : 148;
      const previewH = window.innerWidth < 768 ? 64 : 96;

      if (REDUCED_MOTION_MQ.matches) {
        set(previewSlot, {
          width: isOpen ? `${previewW}px` : '0px',
          height: isOpen ? `${previewH}px` : '0px',
          marginRight: isOpen ? '18px' : '0px',
          opacity: isOpen ? 1 : 0,
          borderColor: isOpen ? 'rgba(255,255,255,0.24)' : 'transparent',
        });
        set(titleWrap, { translateX: isOpen ? 8 : 0 });
        set(subline, { maxHeight: isOpen ? '64px' : '0px', opacity: isOpen ? 1 : 0 });
        return;
      }

      if (isOpen) {
        sound.playMicroTick();
        // Smooth 600ms cubic-bezier(0.16, 1, 0.3, 1) expansion per breakdown spec
        animate(previewSlot, {
          width: `${previewW}px`,
          height: `${previewH}px`,
          marginRight: '18px',
          opacity: 1,
          borderColor: 'rgba(255,255,255,0.24)',
          duration: 600,
          ease: EASE_EXPO,
        });
        animate(titleWrap, {
          translateX: 10,
          duration: 600,
          ease: EASE_EXPO,
        });
        animate(subline, {
          maxHeight: '64px',
          opacity: 1,
          duration: 520,
          ease: EASE_EXPO,
        });
      } else {
        animate(previewSlot, {
          width: '0px',
          height: '0px',
          marginRight: '0px',
          opacity: 0,
          borderColor: 'transparent',
          duration: 360,
          ease: EASE_QUINT,
        });
        animate(titleWrap, {
          translateX: 0,
          duration: 360,
          ease: EASE_QUINT,
        });
        animate(subline, {
          maxHeight: '0px',
          opacity: 0,
          duration: 280,
          ease: EASE_QUINT,
        });
      }
    };

    const controller = { li, setRowOpen, getOpen: () => isOpen };
    rowControllers.push(controller);

    li.addEventListener('pointerenter', () => {
      if (!FINE_POINTER_MQ.matches) return;
      setRowOpen(true);
    });

    li.addEventListener('pointerleave', () => {
      if (!FINE_POINTER_MQ.matches) return;
      setRowOpen(false);
    });

    trigger.addEventListener('click', (e) => {
      // On coarse/touch devices: first tap expands inline (.is-open), second tap opens dossier
      if (!FINE_POINTER_MQ.matches && !isOpen) {
        rowControllers.forEach((c) => {
          if (c !== controller) c.setRowOpen(false);
        });
        setRowOpen(true);
        return;
      }
      openCaseStudy(project.id, e.clientX || window.innerWidth * 0.65);
    });

    listFrag.appendChild(li);
  });

  els.indexList.appendChild(listFrag);

  // 3d. Dual-Mode Toggle (Matrix Grid <-> Expanding Index Rows) with 280ms 6px blur-dissolve
  const modeBtns = document.querySelectorAll('.mode-btn[data-mode]');
  let switchingMode = false;

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mode;
      if (nextMode === state.workMode || switchingMode) return;
      switchingMode = true;
      state.workMode = nextMode;
      sound.playDetent(true);

      modeBtns.forEach((b) => {
        const active = b.dataset.mode === nextMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      resetSpotlightGrid();
      rowControllers.forEach((c) => c.setRowOpen(false));

      const swapDom = () => {
        els.spotlightGridWrap.hidden = nextMode !== 'grid';
        els.indexListWrap.hidden = nextMode !== 'list';
      };

      if (REDUCED_MOTION_MQ.matches) {
        swapDom();
        switchingMode = false;
        return;
      }

      // Exact 280ms `opacity: 0; filter: blur(6px)` dissolve via Anime.js timeline
      const tl = createTimeline({
        onComplete: () => {
          els.workStage.style.filter = '';
          switchingMode = false;
        },
      });

      tl.add(els.workStage, {
        opacity: [1, 0],
        filter: ['blur(0px)', 'blur(6px)'],
        duration: 280,
        ease: EASE_QUINT,
        onComplete: swapDom,
      }).add(els.workStage, {
        opacity: [0, 1],
        filter: ['blur(6px)', 'blur(0px)'],
        duration: 340,
        ease: EASE_EXPO,
      });
    });
  });
}

// ==========================================================================
// 4. RECEDING-PAGE LIGHT-MODE CASE STUDY SHEET (Spatial Z-Depth + Polarity Flip)
// ==========================================================================
function decodeWithTimeout(imgEl, timeoutMs = 600) {
  if (!imgEl || typeof imgEl.decode !== 'function') return Promise.resolve();
  return Promise.race([
    imgEl.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

async function openCaseStudy(projectId, clickX = window.innerWidth * 0.65, { pushHistory = true } = {}) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project || !els.caseDialog || caseStudyClosing) return;

  // If bottom dock is open, close it silently first
  if (state.activeDockPanel) {
    closeDockPanel(true);
  }

  sound.playDetent(true);
  state.activeProjectId = project.id;

  // Populate crisp light editorial sheet content
  els.caseCrumbCurrent.textContent = `${project.index} — ${project.title}`;
  els.caseClient.textContent = project.client;
  els.caseDiscipline.textContent = project.discipline;
  els.caseYear.textContent = project.year;
  els.caseTitle.textContent = project.title;
  els.caseSummary.textContent = project.summary;

  els.caseMetrics.innerHTML = project.metrics
    .map(
      (m) => `
      <div class="case-metric-item">
        <dt>${m.label}</dt>
        <dd class="tabular">${m.value}</dd>
      </div>
    `,
    )
    .join('');

  const coverPlate = project.plates[0];
  const coverSrc = generatePlate(coverPlate.kind, { width: 1100, height: 825, variant: Number(project.index) * 3 });
  els.caseCoverImg.src = coverSrc;
  els.caseCoverImg.alt = coverPlate.caption;
  els.caseCoverCaption.textContent = coverPlate.caption;

  els.caseNarrative.innerHTML = project.narrative.map((para) => `<p>${para}</p>`).join('');

  els.casePlates.innerHTML = project.plates
    .slice(1)
    .map((plate, i) => {
      const figNum = i + 2;
      const src = generatePlate(plate.kind, {
        width: 1100,
        height: 825,
        variant: Number(project.index) * 10 + figNum,
      });
      return `
        <figure class="case-plate-figure" data-figure-index="${figNum}">
          <div class="case-plate-frame">
            <img src="${src}" alt="${plate.caption}" loading="lazy" />
          </div>
          <figcaption class="case-caption">${plate.caption}</figcaption>
        </figure>
      `;
    })
    .join('');

  const curIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(curIdx + 1) % PROJECTS.length];
  els.caseNextTitle.textContent = `${nextProject.index} — ${nextProject.title} →`;
  els.caseNextBtn.dataset.nextId = nextProject.id;

  const totalFigs = project.plates.length;
  els.caseFigureCounter.textContent = `001 / ${String(totalFigs).padStart(3, '0')}`;
  els.caseScroll.scrollTop = 0;

  // Pre-decode cover visual with 600ms timeout cap so sheet never flashes blank
  await decodeWithTimeout(els.caseCoverImg, 600);

  // Side informed by click position (`x > vw/2 ? left : right` per breakdown)
  lastCaseSide = clickX > window.innerWidth / 2 ? 'left' : 'right';
  els.caseDialog.dataset.side = lastCaseSide;

  if (pushHistory) {
    try {
      history.pushState({ caseStudyId: project.id, route: state.route }, '', `#case/${project.id}`);
    } catch {
      // Ignore history errors on file:// origins
    }
  }

  if (!els.caseDialog.open) {
    els.caseDialog.showModal();
  }
  caseStudyOpen = true;

  // Compute dynamic `transform-origin` centered on current scroll position
  const pageRect = els.stagePage.getBoundingClientRect();
  const originY = window.innerHeight / 2 - pageRect.top;
  els.stagePage.style.transformOrigin = `50% ${originY.toFixed(1)}px`;

  if (REDUCED_MOTION_MQ.matches) {
    set(els.stagePage, { opacity: 0.45 });
    set(els.caseSheet, { translateX: '0%', opacity: 1 });
    return;
  }

  const targetScale = window.innerWidth < 768 ? 0.92 : 0.976;
  const fromX = lastCaseSide === 'left' ? '-100%' : '100%';

  remove([els.stagePage, els.caseSheet]);

  // Recede dark browsing stage smoothly (800ms cubic-bezier(0.32, 0.72, 0, 1))
  animate(els.stagePage, {
    scale: targetScale,
    opacity: 0.48,
    duration: 800,
    ease: EASE_MORPH,
  });

  // Slide high-contrast light editorial sheet into place
  animate(els.caseSheet, {
    translateX: [fromX, '0%'],
    opacity: [0.85, 1],
    duration: 640,
    ease: EASE_MORPH,
  });
}

async function closeCaseStudy({ syncHistory = true } = {}) {
  if (!caseStudyOpen || caseStudyClosing || !els.caseDialog) return;
  caseStudyClosing = true;
  sound.playDetent(false);

  if (syncHistory && location.hash.startsWith('#case/')) {
    try {
      history.replaceState({ route: state.route }, '', `#${state.route}`);
    } catch {
      // ignore
    }
  }

  if (!REDUCED_MOTION_MQ.matches) {
    const exitX = lastCaseSide === 'left' ? '-100%' : '100%';
    remove([els.stagePage, els.caseSheet]);

    // Asymmetric faster exit (420ms) while dark theater returns smoothly to scale 1
    await Promise.all([
      new Promise((resolve) => {
        animate(els.caseSheet, {
          translateX: exitX,
          opacity: 0.6,
          duration: 420,
          ease: EASE_MORPH,
          onComplete: resolve,
        });
      }),
      new Promise((resolve) => {
        animate(els.stagePage, {
          scale: 1,
          opacity: 1,
          duration: 520,
          ease: EASE_MORPH,
          onComplete: resolve,
        });
      }),
    ]);
  } else {
    set(els.stagePage, { scale: 1, opacity: 1 });
  }

  if (els.caseDialog.open) {
    els.caseDialog.close();
  }
  els.stagePage.style.transform = '';
  els.stagePage.style.transformOrigin = '';
  caseStudyOpen = false;
  caseStudyClosing = false;
  state.activeProjectId = null;
}

function initCaseStudySheet() {
  if (!els.caseDialog) return;

  els.caseCloseBtn.addEventListener('click', () => closeCaseStudy());

  // Intercept native Escape cancel so closing runs the reverse receding animation
  els.caseDialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeCaseStudy();
  });

  // Light-dismiss backdrop handler (supports Safari where `closedby="any"` isn't shipped yet)
  let pressedOutside = false;
  const isOutsideSheet = (e) => {
    const r = els.caseSheet.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  els.caseDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutsideSheet(e);
  });
  els.caseDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutsideSheet(e)) {
      closeCaseStudy();
    }
  });

  // Live `001 / N` visual figure counter tracked against viewport midpoint
  els.caseScroll.addEventListener(
    'scroll',
    () => {
      const figures = els.caseScroll.querySelectorAll('[data-figure-index]');
      if (!figures.length) return;
      const midY = els.caseScroll.getBoundingClientRect().top + els.caseScroll.clientHeight * 0.5;
      let activeIdx = 1;
      figures.forEach((fig) => {
        const rect = fig.getBoundingClientRect();
        if (rect.top <= midY) {
          activeIdx = Number(fig.dataset.figureIndex) || activeIdx;
        }
      });
      els.caseFigureCounter.textContent = `${String(activeIdx).padStart(3, '0')} / ${String(figures.length).padStart(3, '0')}`;
    },
    { passive: true },
  );

  // Next project button inside sheet
  els.caseNextBtn.addEventListener('click', (e) => {
    const nextId = els.caseNextBtn.dataset.nextId;
    if (nextId) {
      openCaseStudy(nextId, e.clientX || window.innerWidth * 0.5);
    }
  });

  // History popstate sync (browser Back closes sheet)
  window.addEventListener('popstate', () => {
    if (location.hash.startsWith('#case/')) {
      const id = location.hash.slice('#case/'.length);
      if (id && id !== state.activeProjectId) {
        openCaseStudy(id, window.innerWidth * 0.65, { pushHistory: false });
      }
    } else if (caseStudyOpen) {
      closeCaseStudy({ syncHistory: false });
    }
  });
}

// ==========================================================================
// 5. INTERACTIVE CAPABILITY SWITCHER WITH OVERSIZED SPLIT DISPLAY TYPE
// ==========================================================================
function initCapabilities() {
  const frag = document.createDocumentFragment();
  CAPABILITIES.forEach((cap, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cap-tab';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.innerHTML = `
      <span class="cap-tab-idx tabular">${cap.index}</span>
      <span class="cap-tab-name">${cap.title}</span>
      <span class="cap-tab-dot" aria-hidden="true"></span>
    `;

    const activate = () => selectCapability(idx);
    btn.addEventListener('click', activate);
    btn.addEventListener('focus', activate);
    btn.addEventListener('pointerenter', () => {
      if (FINE_POINTER_MQ.matches) activate();
    });

    frag.appendChild(btn);
  });
  els.capTabs.appendChild(frag);

  renderCapabilityImmediate(0);
}

function renderCapabilityImmediate(idx) {
  const cap = CAPABILITIES[idx];
  els.capGiantWord.textContent = cap.displayWord;
  els.capDetailIndex.textContent = `${cap.index} / 0${CAPABILITIES.length}`;
  els.capDetailTitle.textContent = cap.title;
  els.capDetailDesc.textContent = cap.description;
  els.capDetailSpecs.innerHTML = cap.specs.map((s) => `<li>${s}</li>`).join('');
  els.capVisualImg.src = generatePlate(cap.visualKind, { width: 880, height: 660, variant: idx + 21 });
  els.capVisualImg.alt = `${cap.title} architectural specimen`;
}

function selectCapability(idx) {
  if (idx === state.activeCapabilityIdx) return;
  state.activeCapabilityIdx = idx;
  sound.playMicroTick();

  const tabs = els.capTabs.querySelectorAll('.cap-tab');
  tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === idx)));

  if (REDUCED_MOTION_MQ.matches) {
    renderCapabilityImmediate(idx);
    return;
  }

  remove([els.capGiantWord, els.capDetail]);

  // 4px optical blur crossfade + giant display word vertical settle via Anime.js
  const tl = createTimeline({
    onComplete: () => {
      els.capDetail.style.filter = '';
      els.capGiantWord.style.filter = '';
    },
  });

  tl.add([els.capDetail, els.capGiantWord], {
    opacity: [1, 0],
    filter: ['blur(0px)', 'blur(4px)'],
    duration: 180,
    ease: EASE_QUINT,
    onComplete: () => renderCapabilityImmediate(idx),
  })
    .add(els.capGiantWord, {
      opacity: [0, 1],
      filter: ['blur(4px)', 'blur(0px)'],
      translateY: ['0.14em', '0em'],
      duration: 420,
      ease: EASE_EXPO,
    })
    .add(
      els.capDetail,
      {
        opacity: [0, 1],
        filter: ['blur(4px)', 'blur(0px)'],
        translateY: ['0.25em', '0em'],
        duration: 440,
        ease: EASE_EXPO,
      },
      '-=340',
    );
}

// ==========================================================================
// 6. SNAP-SCROLL NARRATIVE REEL WITH STEPPED (`steps(1)`) TILE-FLICKER SWAPS
// ==========================================================================
function initNarrativeReel() {
  // Build 4x3 stepped shutter tiles
  const shutterFrag = document.createDocumentFragment();
  const shutterTiles = [];
  for (let i = 0; i < 12; i++) {
    const tile = document.createElement('div');
    tile.className = 'reel-shutter-tile';
    shutterTiles.push(tile);
    shutterFrag.appendChild(tile);
  }
  els.reelShutterGrid.appendChild(shutterFrag);

  // Build chapter indicator tabs
  const dotFrag = document.createDocumentFragment();
  REEL_CHAPTERS.forEach((ch, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'reel-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Chapter ${ch.index}: ${ch.title}`);
    dot.setAttribute('aria-selected', String(idx === 0));
    dot.addEventListener('click', () => goToReelChapter(idx));
    dotFrag.appendChild(dot);
  });
  els.reelDots.appendChild(dotFrag);

  const applyChapterContent = (idx) => {
    const ch = REEL_CHAPTERS[idx];
    els.reelChapterCode.textContent = ch.code;
    els.reelCounter.textContent = `${ch.index} / 0${REEL_CHAPTERS.length}`;
    els.reelHeading.textContent = ch.title;
    els.reelBody.textContent = ch.body;
    els.reelMetric.textContent = ch.metric;
    els.reelBgImg.src = generatePlate(ch.visualKind, { width: 1440, height: 900, variant: idx + 40 });

    els.reelDots.querySelectorAll('.reel-dot').forEach((d, i) => {
      d.setAttribute('aria-selected', String(i === idx));
    });
  };

  applyChapterContent(0);

  function goToReelChapter(nextIdx) {
    const clamped = Math.max(0, Math.min(REEL_CHAPTERS.length - 1, nextIdx));
    if (clamped === state.reelIndex || state.reelLocked) return;
    state.reelIndex = clamped;
    sound.playDetent(true);

    if (REDUCED_MOTION_MQ.matches) {
      applyChapterContent(clamped);
      return;
    }

    state.reelLocked = true;

    // Pick exactly 1 random vermilion tile per chapter swap
    const accentTileIdx = Math.floor(Math.random() * shutterTiles.length);
    shutterTiles.forEach((t, i) => t.classList.toggle('is-accent', i === accentTileIdx));

    const contentEl = els.reelStage.querySelector('.reel-content');
    remove([shutterTiles, els.reelBgImg, contentEl]);

    const tl = createTimeline({
      onComplete: () => {
        contentEl.style.filter = '';
        state.reelLocked = false;
      },
    });

    // Stepped (`steps(1)`) shutter tiles cover -> swap visual -> peel away + 1.06->1.00 settle zoom
    tl.add(shutterTiles, {
      opacity: [0, 1],
      duration: 90,
      delay: stagger(18, { from: 'center' }),
      ease: steps(1),
    })
      .add(
        contentEl,
        {
          opacity: [1, 0],
          filter: ['blur(0px)', 'blur(4px)'],
          duration: 160,
          ease: EASE_QUINT,
          onComplete: () => applyChapterContent(clamped),
        },
        0,
      )
      .add(shutterTiles, {
        opacity: [1, 0],
        duration: 110,
        delay: stagger(20, { from: 'random' }),
        ease: steps(1),
      })
      .add(
        els.reelBgImg,
        {
          scale: [1.06, 1.0],
          duration: 820,
          ease: EASE_EXPO,
        },
        '-=240',
      )
      .add(
        contentEl,
        {
          opacity: [0, 1],
          filter: ['blur(4px)', 'blur(0px)'],
          translateY: ['0.3em', '0em'],
          duration: 520,
          ease: EASE_EXPO,
        },
        '-=660',
      );
  }

  els.reelPrev.addEventListener('click', () => goToReelChapter(state.reelIndex - 1));
  els.reelNext.addEventListener('click', () => goToReelChapter(state.reelIndex + 1));

  // Intercept wheel when on Reel route
  let wheelCooldown = 0;
  window.addEventListener(
    'wheel',
    (e) => {
      if (state.route !== 'reel' || state.activeDockPanel || caseStudyOpen) return;
      if (Math.abs(e.deltaY) < 18) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelCooldown < 560) return;
      wheelCooldown = now;
      goToReelChapter(state.reelIndex + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: false },
  );

  // Touch swipe support on Reel stage
  let touchStartY = 0;
  els.reelStage.addEventListener(
    'touchstart',
    (e) => {
      touchStartY = e.touches[0]?.clientY || 0;
    },
    { passive: true },
  );
  els.reelStage.addEventListener(
    'touchend',
    (e) => {
      if (state.route !== 'reel') return;
      const endY = e.changedTouches[0]?.clientY || 0;
      const delta = touchStartY - endY;
      if (Math.abs(delta) > 42) {
        goToReelChapter(state.reelIndex + (delta > 0 ? 1 : -1));
      }
    },
    { passive: true },
  );

  // Keyboard snap navigation (Arrows, PageUp/Down, Space, Home, End)
  window.addEventListener('keydown', (e) => {
    if (state.route !== 'reel' || state.activeDockPanel || caseStudyOpen) return;
    if (['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement?.tagName) && e.key === ' ') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToReelChapter(state.reelIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToReelChapter(state.reelIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToReelChapter(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToReelChapter(REEL_CHAPTERS.length - 1);
    }
  });
}

// ==========================================================================
// 7. FOOTER HOVER-REVEAL MATRIX (`footer-cells`, 1000ms slow hover fade)
// ==========================================================================
function initFooterMatrix() {
  const frag = document.createDocumentFragment();
  FOOTER_CELLS.forEach((cell, idx) => {
    const src = generatePlate(cell.kind, { width: 640, height: 480, variant: idx + 60 });
    const item = document.createElement('div');
    item.className = 'footer-cell';
    item.setAttribute('role', 'listitem');
    item.innerHTML = `
      <span class="footer-cell-caption">${cell.caption}</span>
      <span class="footer-cell-media" aria-hidden="true">
        <img src="${src}" alt="" loading="lazy" />
      </span>
      <span class="footer-cell-label">
        <span class="tabular">${cell.index}</span>
        <span>${cell.label}</span>
      </span>
    `;
    item.addEventListener('pointerenter', () => sound.playMicroTick());
    frag.appendChild(item);
  });
  els.footerCells.appendChild(frag);
}

// ==========================================================================
// 8. UNIFIED UPWARD `clip-path` MORPH CONTROLLER (Bottom Pill Menu + Inquiry Sheet)
// ==========================================================================
function animatePillIcon(toOpen) {
  const menuText = els.menuToggleBtn.querySelector('.pill-label-text.is-menu');
  const closeText = els.menuToggleBtn.querySelector('.pill-label-text.is-close');
  const ham = els.menuToggleBtn.querySelector('.pill-hamburger');
  const l1 = els.menuToggleBtn.querySelector('.ham-line-1');
  const l2 = els.menuToggleBtn.querySelector('.ham-line-2');
  const l3 = els.menuToggleBtn.querySelector('.ham-line-3');

  remove([menuText, closeText, ham, l1, l2, l3]);

  const dur = REDUCED_MOTION_MQ.matches ? 1 : toOpen ? 460 : 340;

  // Vertical Menu <-> Close label swap
  animate(menuText, {
    translateY: toOpen ? '-115%' : '0%',
    opacity: toOpen ? 0 : 1,
    duration: dur,
    ease: EASE_EXPO,
  });
  animate(closeText, {
    translateY: toOpen ? '0%' : '115%',
    opacity: toOpen ? 1 : 0,
    duration: dur,
    ease: EASE_EXPO,
  });

  // 3-line icon rotates 90deg while collapsing cleanly into an X
  animate(ham, {
    rotate: toOpen ? 90 : 0,
    duration: dur,
    ease: EASE_MORPH,
  });
  animate(l1, {
    translateY: toOpen ? 5.25 : 0,
    rotate: toOpen ? 45 : 0,
    duration: dur,
    ease: EASE_MORPH,
  });
  animate(l2, {
    scaleX: toOpen ? 0 : 1,
    opacity: toOpen ? 0 : 1,
    duration: Math.round(dur * 0.55),
    ease: EASE_QUINT,
  });
  animate(l3, {
    translateY: toOpen ? -5.25 : 0,
    rotate: toOpen ? -45 : 0,
    duration: dur,
    ease: EASE_MORPH,
  });
}

function getPanelEl(panelName) {
  return panelName === 'inquiry' ? els.inquiryPanel : els.menuPanel;
}

function openDockPanel(panelName) {
  if (state.dockAnimating) return;

  // If the other panel is currently open, close it cleanly first then open requested one
  if (state.activeDockPanel && state.activeDockPanel !== panelName) {
    closeDockPanel(true);
  }
  if (state.activeDockPanel === panelName) return;

  state.activeDockPanel = panelName;
  state.dockAnimating = true;
  sound.playDetent(true);

  const panel = getPanelEl(panelName);
  const items = panel.querySelectorAll('[data-morph-item]');
  const rules = panel.querySelectorAll('[data-morph-rule]');

  panel.classList.add('is-animating', 'is-open');
  panel.setAttribute('aria-hidden', 'false');
  els.dockScrim.hidden = false;

  els.menuToggleBtn.setAttribute('aria-expanded', String(panelName === 'menu'));
  els.availabilityPill.setAttribute('aria-expanded', String(panelName === 'inquiry'));
  animatePillIcon(true);

  // Measure real height so pixel-tokenized clipPath interpolates cleanly at 60fps
  const fullH = panel.offsetHeight || 340;
  const collapsedTop = Math.max(0, fullH - 56);
  const fromClip = `inset(${collapsedTop}px 0px 0px 0px round 20px 20px 29px 29px)`;
  const toClip = 'inset(0px 0px 0px 0px round 20px 20px 29px 29px)';

  remove([panel, items, rules, els.dockScrim]);

  if (REDUCED_MOTION_MQ.matches) {
    set(panel, { clipPath: toClip });
    set(items, { translateY: '0%', opacity: 1 });
    set(rules, { scaleX: 1 });
    set(els.dockScrim, { opacity: 1 });
    panel.classList.remove('is-animating');
    state.dockAnimating = false;
    return;
  }

  // Exact breakdown cadence: 640ms cubic-bezier(0.32, 0.72, 0, 1), 50ms stagger, 1.1s hairline rules
  animate(els.dockScrim, {
    opacity: [0, 1],
    duration: 360,
    ease: EASE_QUINT,
  });

  animate(panel, {
    clipPath: [fromClip, toClip],
    duration: DUR.morphOpen,
    ease: EASE_MORPH,
    onComplete: () => {
      panel.classList.remove('is-animating');
      state.dockAnimating = false;
      if (panelName === 'inquiry') {
        document.getElementById('inq-name')?.focus();
      }
    },
  });

  animate(items, {
    translateY: ['110%', '0%'],
    opacity: [0, 1],
    duration: 540,
    delay: stagger(50, { start: 90 }),
    ease: EASE_EXPO,
  });

  animate(rules, {
    scaleX: [0, 1],
    duration: 1100,
    delay: 80,
    ease: EASE_EXPO,
  });
}

function closeDockPanel(immediate = false) {
  const panelName = state.activeDockPanel;
  if (!panelName) return;

  state.activeDockPanel = null;
  els.menuToggleBtn.setAttribute('aria-expanded', 'false');
  els.availabilityPill.setAttribute('aria-expanded', 'false');
  animatePillIcon(false);

  const panel = getPanelEl(panelName);
  const items = panel.querySelectorAll('[data-morph-item]');
  const rules = panel.querySelectorAll('[data-morph-rule]');

  const fullH = panel.offsetHeight || 340;
  const collapsedTop = Math.max(0, fullH - 56);
  const toClip = `inset(${collapsedTop}px 0px 0px 0px round 20px 20px 29px 29px)`;

  remove([panel, items, rules, els.dockScrim]);

  const finish = () => {
    panel.classList.remove('is-open', 'is-animating');
    panel.setAttribute('aria-hidden', 'true');
    els.dockScrim.hidden = true;
    state.dockAnimating = false;
  };

  if (immediate || REDUCED_MOTION_MQ.matches) {
    set(panel, { clipPath: toClip });
    finish();
    return;
  }

  state.dockAnimating = true;
  sound.playDetent(false);
  panel.classList.add('is-animating');

  // Faster asymmetric close: 420ms morph, 15ms reverse stagger
  animate(items, {
    translateY: ['0%', '65%'],
    opacity: [1, 0],
    duration: 220,
    delay: stagger(15, { from: 'last' }),
    ease: EASE_QUINT,
  });

  animate(rules, {
    scaleX: 0,
    duration: 260,
    ease: EASE_QUINT,
  });

  animate(els.dockScrim, {
    opacity: 0,
    duration: 260,
    ease: EASE_QUINT,
  });

  animate(panel, {
    clipPath: toClip,
    duration: DUR.morphClose,
    ease: EASE_MORPH,
    onComplete: finish,
  });
}

function initMorphDock() {
  els.menuToggleBtn.addEventListener('click', () => {
    if (state.activeDockPanel) closeDockPanel();
    else openDockPanel('menu');
  });

  els.availabilityPill.addEventListener('click', () => {
    if (state.activeDockPanel === 'inquiry') closeDockPanel();
    else openDockPanel('inquiry');
  });

  els.dockScrim.addEventListener('click', () => closeDockPanel());

  document.querySelectorAll('[data-close-dock]').forEach((btn) => {
    btn.addEventListener('click', () => closeDockPanel());
  });

  document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => openDockPanel('inquiry'));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeDockPanel && !caseStudyOpen) {
      closeDockPanel();
      els.menuToggleBtn.focus();
    }
  });

  // Inquiry form submission feedback
  els.inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!els.inquiryForm.checkValidity()) {
      els.inquiryForm.reportValidity();
      els.inquiryStatus.textContent = 'Please complete all required brief fields.';
      return;
    }
    sound.playDetent(true);
    const name = document.getElementById('inq-name').value.trim() || 'there';
    els.inquiryStatus.textContent = `Brief logged for ${name} — response within 24h.`;
    els.inquiryForm.reset();
    setTimeout(() => closeDockPanel(), 1400);
  });
}

// ==========================================================================
// 9. ROUTE SWITCHING WITH CLICK-ORIGIN ARCHITECTURAL TILE TRANSITION
// ==========================================================================
const ROUTE_META = {
  index: {
    pillLabel: '01 · INDEX',
    title: 'KINETIK / 04 — Architectural Motion & Mechanism Demo (Anime.js v4)',
    headingId: 'main-heading',
  },
  reel: {
    pillLabel: '02 · REEL',
    title: 'Narrative Reel | KINETIK / 04',
    headingId: 'reel-heading',
  },
  archive: {
    pillLabel: '03 · ARCHIVE',
    title: 'Spatial Archive | KINETIK / 04',
    headingId: 'archive-heading',
  },
};

async function switchRoute(nextRoute, clickEvent = null) {
  if (!ROUTE_META[nextRoute]) return;
  if (state.activeDockPanel) closeDockPanel(true);
  if (caseStudyOpen) await closeCaseStudy({ syncHistory: false });
  if (nextRoute === state.route) return;

  const origin =
    clickEvent && Number.isFinite(clickEvent.clientX) && clickEvent.clientX > 0
      ? { x: clickEvent.clientX, y: clickEvent.clientY }
      : null;

  await transitions.runRouteTransition(
    () => {
      state.route = nextRoute;

      els.viewIndex.hidden = nextRoute !== 'index';
      els.viewReel.hidden = nextRoute !== 'reel';
      els.viewArchive.hidden = nextRoute !== 'archive';

      if (nextRoute === 'archive') {
        spatialArchive?.start();
      } else {
        spatialArchive?.stop();
      }

      if (nextRoute !== 'index') {
        els.availabilityPill.classList.remove('is-folded');
      }

      window.scrollTo({ top: 0, behavior: 'instant' });

      // Sync active route badges, document title, and URL hash
      const meta = ROUTE_META[nextRoute];
      els.dockCurrentRoute.textContent = meta.pillLabel;
      document.title = meta.title;

      document.querySelectorAll('[data-route]').forEach((node) => {
        if (node.dataset.route === nextRoute) {
          node.setAttribute('aria-current', 'page');
        } else {
          node.removeAttribute('aria-current');
        }
      });

      try {
        history.replaceState({ route: nextRoute }, '', `#${nextRoute}`);
      } catch {
        // ignore
      }
    },
    { origin },
  );

  // Per Modern Web Guidance (same-document-transitions): route programmatic focus after transition
  const targetHeading = document.getElementById(ROUTE_META[nextRoute].headingId);
  targetHeading?.focus({ preventScroll: true });
}

function initRouteTriggers() {
  document.querySelectorAll('[data-route]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      switchRoute(trigger.dataset.route, e);
    });
  });

  document.querySelectorAll('[data-replay-intro]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.activeDockPanel) closeDockPanel(true);
      runBootChoreography();
    });
  });
}

// ==========================================================================
// 10. OPTICAL BLUR-LIFT REVEALS (`reveal-optical`) + BOOT INTRO CHOREOGRAPHY
// ==========================================================================
function initOpticalReveals() {
  const nodes = document.querySelectorAll('.reveal-optical');
  if (!nodes.length || REDUCED_MOTION_MQ.matches) return;

  nodes.forEach((n) => {
    n.dataset.revealReady = 'pending';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        observer.unobserve(target);
        target.dataset.revealReady = 'done';

        animate(target, {
          opacity: [0, 1],
          filter: ['blur(4px)', 'blur(0px)'],
          translateY: ['0.35em', '0em'],
          duration: DUR.reveal,
          ease: EASE_QUINT,
          onComplete: () => {
            target.style.filter = '';
          },
        });
      });
    },
    { threshold: 0.14 },
  );

  nodes.forEach((n) => observer.observe(n));
}

async function runBootChoreography() {
  els.html.classList.remove('is-booted', 'is-intro-reveal');
  els.html.classList.add('is-booting', 'is-intro');

  // Wait for fonts + hero visual decode, strictly capped at 1200ms per breakdown spec
  const readyWait = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    decodeWithTimeout(els.heroPlateImg, 600),
  ]);
  await Promise.race([readyWait, new Promise((r) => setTimeout(r, 1200))]);

  // Brief hold so blackout resolves intentionally into tile choreography
  if (!REDUCED_MOTION_MQ.matches) {
    await new Promise((r) => setTimeout(r, 120));
  }

  els.html.classList.remove('is-booting', 'is-intro');
  els.html.classList.add('is-intro-reveal');

  const titleInners = document.querySelectorAll('.title-line-inner');

  if (!REDUCED_MOTION_MQ.matches) {
    set(titleInners, { translateY: '108%', opacity: 0, filter: 'blur(4px)' });
    set(els.bottomDock, { translateY: 28, opacity: 0 });
  }

  // Run architectural tile boot reveal from center (with 1 random #eb3621 tile flash)
  const tilePromise = transitions.playBootReveal();

  if (!REDUCED_MOTION_MQ.matches) {
    // Slide bottom navigation pill gently into place + blur-lift hero headline
    animate(titleInners, {
      translateY: ['108%', '0%'],
      opacity: [0, 1],
      filter: ['blur(4px)', 'blur(0px)'],
      duration: 720,
      delay: stagger(90, { start: 220 }),
      ease: EASE_EXPO,
      onComplete: () => {
        titleInners.forEach((el) => {
          el.style.filter = '';
        });
      },
    });

    animate(els.bottomDock, {
      translateY: [28, 0],
      opacity: [0, 1],
      duration: 640,
      delay: 360,
      ease: EASE_MORPH,
    });
  }

  await tilePromise;
  els.html.classList.remove('is-intro-reveal');
  els.html.classList.add('is-booted');
}

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
function bootstrap() {
  // Generate primary hero architectural plate immediately so boot decode captures it
  if (els.heroPlateImg) {
    els.heroPlateImg.src = generatePlate('hero-architecture', { width: 1600, height: 1080, variant: 1 });
  }

  transitions.init(els.tileCanvas);
  initUtilityChrome();
  initScrollOrchestration();
  initWorkIndex();
  initCaseStudySheet();
  initCapabilities();
  initNarrativeReel();
  initFooterMatrix();
  initMorphDock();
  initRouteTriggers();
  initOpticalReveals();

  spatialArchive = new SpatialArchive({
    stageEl: els.archiveStage,
    hudEl: els.archiveCoords,
    pauseBtn: els.archivePauseBtn,
    resetBtn: els.archiveResetBtn,
    lightboxDialog: els.archiveLightbox,
  });

  // Honor initial hash if user landed directly on #reel, #archive, or #case/<id>
  const hash = location.hash;
  if (hash === '#reel' || hash === '#archive') {
    const initialRoute = hash.slice(1);
    state.route = initialRoute;
    els.viewIndex.hidden = initialRoute !== 'index';
    els.viewReel.hidden = initialRoute !== 'reel';
    els.viewArchive.hidden = initialRoute !== 'archive';
    els.dockCurrentRoute.textContent = ROUTE_META[initialRoute].pillLabel;
    if (initialRoute === 'archive') spatialArchive.start();
  }

  runBootChoreography().then(() => {
    if (hash.startsWith('#case/')) {
      const id = hash.slice('#case/'.length);
      if (id) openCaseStudy(id, window.innerWidth * 0.65, { pushHistory: false });
    }
  });
}

bootstrap();
