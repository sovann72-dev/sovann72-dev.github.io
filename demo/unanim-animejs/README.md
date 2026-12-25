# KINETIK / 04 — Anime.js v4 Demo of `docs/unanim-studio-breakdown.md`

Standalone zero-build HTML/CSS/JS demo implementing every architectural interaction, motion curve, and tactile mechanism documented in [`docs/unanim-studio-breakdown.md`](../../docs/unanim-studio-breakdown.md) using **Anime.js v4** (ES module CDN).

## Run Locally

Serve the repository root (or this directory) with any static HTTP server so ES modules load cleanly:

```sh
python3 -m http.server 8080 --directory demo/unanim-animejs
```

Then open `http://localhost:8080`.

## Implemented Mechanisms

| Breakdown Section | Mechanism | Implementation |
| :--- | :--- | :--- |
| **1. Spatial Architecture** | Hidden-Until-Hovered Spotlight Grid + Distance-Staggered `+` Crosshairs | `js/main.js` (`initWorkIndex`) + `styles.css` — 4-col checkerboard with deliberate spacers, sibling media drop to `opacity: 0`, 120ms `#fff/#000` cell inversion, `Math.hypot` crosshairs delayed `min(d, 6) * 70ms` |
| **1. Spatial Architecture** | Dual-Mode Project Index (Matrix ↔ Expanding List) | `js/main.js` — 280ms `6px` blur-dissolve swap; list rows expand preview frame & slide title (`cubicBezier(0.16, 1, 0.3, 1)`, 600ms) with `#eb3621` marker |
| **2. Morphing Chrome** | Floating Bottom Pill Nav + Unified Inquiry Sheet | `js/main.js` (`openDockPanel` / `closeDockPanel`) — shared upward `clip-path: inset(...)` morph (`640ms` open / `420ms` close), 50ms / 15ms reverse stagger, 1.1s `scaleX` hairlines, 90deg hamburger→X, `view-transition-name: menu-bar` |
| **2. Morphing Chrome** | Sticky Scroll-Fold Availability Pill + Live Utility Chrome | `js/main.js` — `Intl.DateTimeFormat` Zurich clock, `<=1439px` route label abbreviation, `.is-folded` blur fold, lazy 3D wireframe emblem coupled to scroll velocity |
| **3. Depth & Transitions** | Click-Origin Architectural Tile Transition + Boot Intro | `js/transitions.js` — captures `pointerdown` `{x, y}`, 4-col / 2×2 tile mask radiating via `distance * 0.55 + random * 0.45`, exact 1 `#eb3621` flash tile, `document.startViewTransition` + canvas fallback |
| **3. Depth & Transitions** | Receding-Page Light Case-Study Sheet | `js/main.js` (`openCaseStudy`) — native `<dialog>`, dynamic scroll-center `transform-origin`, `scale: 0.976` / `0.92` over `800ms`, `img.decode()` 600ms timeout cap, click-side entry, live `001 / N` figure counter, History/`popstate` sync |
| **4. Set-Pieces** | Infinite 3-Depth Parallax Spatial Archive + FLIP Lightbox | `js/archive.js` — Mulberry32 PRNG, `0.3× / 0.6× / 1.0×` planes wrapped via Anime.js `wrap()`, drag throw inertia (`velocity * 180`), 2D wheel pan, `1 - 0.91**(dt/16.667)` lerp, WAAPI FLIP lightbox |
| **4. Set-Pieces** | Snap-Scroll Narrative Reel, Scroll-Scrubbed Hero, Split-Type Capabilities & Footer Matrix | `js/main.js` — `steps(1)` shutter flicker + `1.06 → 1.00` zoom, `114%` hero media scrub & shade veil, `4px` blur capability switcher, `1000ms` footer reveal strip |
| **5. Procedural Sound** | Zero-Asset Web Audio Mechanical Relay Clicks | `js/audio.js` — 35–40ms downward square-wave chirp + 15ms highpass noise transient, 3200Hz 45ms-throttled hover ticks & choreographed tile transition clicks, gated to fine pointer & no reduced motion |
| **6. Craft & A11y** | 2-Weight Switzer (400/500), `.t-indent`, Reduced Motion & Fine-Pointer Gating | `styles.css` — monochrome palette + surgical `#eb3621`, double-sweep underline, `overscroll-behavior: contain` modals, skip link, WCAG drift pause button |
