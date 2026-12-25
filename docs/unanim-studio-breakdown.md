# `unanim.studio` — Mechanism Breakdown & Distinctiveness Checklist

> Reference teardown of `https://unanim.studio/en` focused purely on **architectural mechanisms, motion grammar, and interaction craft** (zero copied copy, branding, or visual content). Use this as a modular menu of mechanisms to remix into a personal engineering portfolio.

---

## Why It Feels Distinct (The Core Thesis)

Most portfolios feel generic because they rely on **surface decoration** (rounded cards, drop shadows, gradient blobs, generic fade-up scroll animations). `unanim.studio` feels unmistakably intentional because it operates like a **precision physical instrument**:

1. **Structural tension over decoration** — Hairline gridlines, crosshairs, and negative space are hidden until interaction reveals the underlying architectural skeleton.
2. **One unified morphing grammar** — Menus, drawers, overlays, and transitions all share physical laws (clip-path expansion from origin, click-origin radiation, Z-depth recession) rather than ad-hoc effects.
3. **Extreme visual restraint + one surgical shock** — Almost strictly monochrome (`#000` / `#fff` + alpha hairlines), reserving a single hyper-saturated accent (`#eb3621`) for 1-second flashes or 6px status markers.
4. **Multi-sensory micro-tactility** — Silent visuals are paired with ultra-subtle, zero-asset procedural mechanical clicks (desktop pointer only) and crisp state inversions.
5. **Dual-world contrast** — The browsing stage is a dark architectural theater; reading a case study switches cleanly into a crisp light editorial sheet while the dark stage physically recedes behind it.

---

## Distinctiveness Checklist

Use this checklist to audit what actually separates this site's feeling from standard sites.

### 1. Spatial Architecture & Grid Mechanics
- [ ] **Hidden-Until-Hovered Structural Matrix ("Spotlight Grid")**
  - **Mechanism:** A strict 4-column grid where hairline borders (`1px solid rgba(255,255,255,0.24)`) and intersection crosshairs (`+`) sit at `opacity: 0` at rest.
  - **On hover (`.is-focused`):** All *non-hovered* media cells drop to `opacity: 0` (leaving pure negative space), while every hairline border and crosshair fades **in**, exposing the mathematical skeleton of the grid.
  - **Active cell inversion:** The hovered item's text cell hard-inverts (`bg: #fff`, `color: #000` over 120ms) and slides up a micro action cue (`View →`).
  - **Why it feels distinct:** Instead of brightening/lifting a hovered card (the default web cliché), it *subtracts* noise from siblings and reveals structure.
- [ ] **Distance-Staggered Intersection Crosshairs (`+`)**
  - **Mechanism:** At every grid intersection, a hairline `+` marker computes its Euclidean distance (`Math.hypot(dx, dy)`) from the currently hovered cell and reveals with `transition-delay: min(distance, 6) * 70ms`.
  - **Why it feels distinct:** The grid feels *spatially aware* of where your pointer is—an architectural ripple rather than a flat hover state.
- [ ] **Dual-Mode Project Index (Matrix Grid ↔ Expanding Index Rows)**
  - **Mechanism:** A live toggle swaps between the 4-column Spotlight Grid and a compact typographic list using a short **blur-dissolve** (`opacity: 0; filter: blur(6px)` over 280ms).
  - **In List Mode:** Hovering a row smoothly expands row height, reveals an inline preview frame on the left, slides the title right with `cubic-bezier(0.16, 1, 0.3, 1)` (600ms), and snaps a tiny square indicator to the brand accent color.
  - **On Mobile:** Tap toggles `.is-open` to smoothly expand the row inline without needing hover.
- [ ] **Deliberate Empty Spacer Cells & Asymmetric Checkerboard Rhythm**
  - **Mechanism:** Not every grid cell is filled; intentional black/empty cells create editorial pacing and let adjacent captions sit in empty neighbor slots (used in both Project Index and Team grid).

### 2. Navigation & Morphing Chrome
- [ ] **Floating Bottom-Center Pill Navigation (Upward `clip-path` Morph)**
  - **Mechanism:** Primary navigation is anchored at bottom-center (`fixed bottom`), freeing the top viewport for pure editorial composition.
  - **Open/Close:** Rather than a full-screen curtain or pop-in box, the dark glass menu panel **unfolds upward from the exact silhouette of the pill bar** via `clip-path: inset(calc(100% - 3.5rem) 0 0 round 1.25rem 1.25rem 1.8125rem 1.8125rem)` → `inset(0 round ...)` (`640ms cubic-bezier(0.32, 0.72, 0, 1)`).
  - **Internal Choreography:** Menu links rise through `clip-path` masks with `--i * 50ms` stagger; hairline dividers draw across via `scaleX(0 → 1)` over 1.1s; the 3-line icon rotates `90deg` while collapsing into an `X`; the bar label swaps vertically (`Menu` slides up out, `Close` slides up in).
  - **View Transition Persistence:** The bar carries `view-transition-name: menu-bar` with `animation: none` and elevated `z-index`, staying physically bolted in place while the entire page behind it transitions.
- [ ] **Unified Sheet Grammar (Contact / Inquiry Panel Mirrors the Menu)**
  - **Mechanism:** The contact/booking overlay uses the *exact same* upward `clip-path` inset morph, staggered line rise (`--i * 50ms`), and asymmetric open (640ms) vs. close (420ms, 15ms reverse stagger) cadence as the menu.
- [ ] **Top-Right Sticky Availability Pill with Scroll-Fold (`is-folded`)**
  - **Mechanism:** A sticky top-right card displays live availability + CTA + a subtle animated emblem. Once the user scrolls past the fold, it compactly **folds**—secondary availability text fades out with `blur(2px)` while the primary label and arrow tighten into a compact action chip.
- [ ] **Live Utility Metadata in Top Corners**
  - **Mechanism:** Top header stays feather-light (`pointer-events-none` container, only interactive links capture clicks), hosting a real-time local clock (`Intl.DateTimeFormat` for studio city/timezone) and social links that automatically abbreviate to short labels on narrower desktop widths (`<=1439px`).

### 3. Depth, Layering & Page Transitions
- [ ] **Click-Origin Architectural Tile Page Transition (View Transitions API + Canvas)**
  - **Mechanism:** Captures the pointer's last `pointerdown` coordinates `{x, y}` (falling back to viewport center for keyboard nav). Divides the viewport into a 4-column grid of large architectural tiles (2×2 on mobile).
  - **Choreography:** Using `document.startViewTransition`, a lightweight `<canvas>` renders an expanding tile mask (`--pixel-mask` via `mask-image` on desktop; SVG `clip-path: path(...)` on mobile) radiating outward from the click point (`distance * 0.55 + random * 0.45`). Tiles briefly step-flicker through black before revealing the new route, with **exactly 1 random tile flashing the brand accent color**.
  - **Graceful Fallback:** Falls back to a two-phase cover/reveal canvas curtain if `startViewTransition` isn't supported, and skips cleanly under `prefers-reduced-motion: reduce`.
- [ ] **Receding-Page Case-Study Overlay (Spatial Z-Depth + Light/Dark Polarity Flip)**
  - **Mechanism:** Clicking any project doesn't throw away your scroll position. Instead:
    1. The underlying page computes a dynamic `transform-origin` centered on your current scroll position (`50% ${viewportCenter - pageTop}px`) and smoothly scales back (`scale: 0.976` desktop / `0.92` mobile, `800ms cubic-bezier(0.32, 0.72, 0, 1)`).
    2. After pre-decoding the cover visual (`img.decode()` with a 600ms timeout cap so it never flashes blank), a **high-contrast light-mode (`#fff`) editorial sheet** enters from the side informed by click position (`x > vw/2 ? left : right`).
    3. The sheet runs its own independent smooth-scroll wrapper, sticky top bar with breadcrumb + live `001 / N` visual counter (tracked against viewport midpoint), `Escape` to close, and browser History/`popstate` sync.
- [ ] **Boot Intro Choreography (`is-booted` → `is-intro` → `is-intro-reveal`)**
  - **Mechanism:** Prevents unstyled flashes by holding `#000` until fonts and initial view settle (capped at 1200ms), then resolves the screen using the same architectural tile reveal before sliding the bottom navigation pill gently into place.

### 4. Signature Interactive Set-Pieces
- [ ] **Infinite 3-Depth Parallax Spatial Canvas (Archive)**
  - **Mechanism:** Seeded deterministic PRNG (Mulberry32) distributes media across 3 parallax speed planes (`0.3x`, `0.6x`, `1.0x`) that wrap seamlessly modulo tile dimensions in both X and Y.
  - **Physics:** Supports drag with throw inertia (`velocity * 180`), wheel/trackpad 2D panning, and frame-rate-independent lerp (`1 - 0.91**(dt / 16.667)`).
  - **FLIP Lightbox:** Clicking any floating item animates directly from its live viewport rect to centered focus via native Web Animations API (`el.animate`), and animates back to its exact canvas slot on close.
- [ ] **Snap-Scroll Narrative Reel with Tile-Flicker Background Swaps**
  - **Mechanism:** Intercepts wheel, touch swipe, and keyboard (`Arrow`, `PageUp/Down`, `Space`, `Home/End`) to snap cleanly between full-viewport chapters while swapping full-bleed visuals using stepped (`steps(1, end)`) tile flickers + `1.06 → 1.00` settle zoom.
- [ ] **Scroll-Scrubbed Hero Depth & Shade Veil**
  - **Mechanism:** Full `100svh` hero with slightly oversized media (`114%` height) scrubbed subtly on scroll (`yPercent: -7% → +1%`) while a dark veil ramps `opacity: 0 → 0.8` as content slides over it.
- [ ] **Interactive Service/Capability Switcher with Oversized Split Display Type**
  - **Mechanism:** Giant viewport-scaled display word anchors the section; hovering/focusing/clicking a capability swaps its description and visual preview via a `4px` blur crossfade.
- [ ] **Footer Hover-Reveal Matrix (`footer-cells`)**
  - **Mechanism:** A 4-column strip in the footer where cells reveal hidden visuals with a slow 1s fade on pointer hover and float a micro-caption directly above the cell edge.
- [ ] **Scroll-Reactive Subtle 3D Emblem (Lazy-Loaded WebGL with SVG Fallback)**
  - **Mechanism:** A small 3D mark inside the booking pill lazy-loads Three.js asynchronously, fades smoothly over a static SVG placeholder once ready, and couples rotation subtly to smooth-scroll velocity.

### 5. Tactile Micro-Interactions & Procedural Sound
- [ ] **Zero-Asset Procedural Web Audio Micro-Clicks**
  - **Mechanism:** No audio files to fetch. Uses `AudioContext` (lazily unlocked on first `pointerdown`/`keydown`/`touchstart`) to synthesize crisp 35–40ms mechanical relay clicks: a fast downward square-wave pitch chirp (`f → f * 0.56` over 25ms) layered with a 15ms highpass-filtered white-noise transient.
  - **Usage:**
    - Single throttled micro-tick (`3200Hz`, gain `0.05`, min 45ms gap) on grid cell / row hover transitions.
    - Choreographed click sequence (`700Hz` accent thud for the red tile, `1150–1700Hz` clicks for dark/reveal tiles) synced to the tile transition timeline.
  - **Guardrails:** Strictly gated to `(hover: hover) and (pointer: fine)` AND `!prefers-reduced-motion: reduce`.
- [ ] **Double-Sweep Underline (`hover-underline-swap`)**
  - **Mechanism:** Unlike standard hover underlines that appear from nothing, links stay visibly underlined; on hover, the underline exits right (`transform-origin: 100%; scaleX(1 → 0)`) and immediately re-draws from left (`transform-origin: 0; scaleX(0 → 1)`) in 500ms.
- [ ] **Blur-Lift Reveals (`reveal-fade` + `reveal-rise`)**
  - **Mechanism:** Subtle entrance combining `opacity: 0`, `filter: blur(4px)`, and a tiny `0.25em` rise—feels optical (camera focus settling) rather than bouncy.

### 6. Typography, Scale & Engineering Discipline
- [ ] **2-Weight Single-Font Discipline**
  - Uses only Regular (400) and Medium (500) of one neutral grotesque (`Saans`), creating hierarchy purely through scale, negative tracking (`-0.02em` to `-0.04em`), opacity steps (`100%`, `60%`, `50%`, `25%`), and alignment.
- [ ] **Editorial First-Line Paragraph Indent (`.t-indent`)**
  - Large statement paragraphs indent their first line (`text-indent: 6.5rem`+) to sit gracefully beside an eyebrow label—giving print-book authority without extra columns.
- [ ] **Viewport-Proportional Fluid Scale (`--vw-rem`)**
  - Keeps grid proportions and display typography locked to viewport geometry with `max(..., Npx)` floors so small UI text never collapses below legibility.
- [ ] **Tokenized Timing & Asymmetric Easing System**
  - Dedicated semantic durations (`press: 120ms`, `hover: 200ms`, `close: 200ms`, `open: 300ms`, `reveal: 600ms`, `footer-fade: 1000ms`) paired with crisp deceleration curves (`cubic-bezier(0.23, 1, 0.32, 1)` and `cubic-bezier(0.16, 1, 0.3, 1)`). Exits are consistently faster than entrances.
- [ ] **Strict Capability & Accessibility Gating**
  - Every hover-only flourish (spotlight dimming, sound ticks, hover underlines, image zoom) is wrapped in `@media (hover: hover) and (pointer: fine)`.
  - Every major animation (tile transition, receding scale, clip-path morphs, Lenis snap, blur-lifts) has an explicit `@media (prefers-reduced-motion: reduce)` degradation path.
  - Smooth scroll (Lenis) is disabled on coarse/touch pointers so native mobile inertia is never hijacked.

---

## High-Level Mechanism Translation Ideas (Studio → Engineer Portfolio)

*Reference notes for blending these mechanisms into an original software engineering portfolio (to be refined during design alignment):*

| `unanim.studio` Mechanism | Why It Works | Engineer Portfolio Adaptation Idea |
| :--- | :--- | :--- |
| **Spotlight Grid + Distance Crosshairs** | Rewards inspection; feels engineered & architectural | Selected Work / Systems Matrix where hovering a project dims siblings, exposes the Swiss hairline grid + `+` markers, and inverts the spec cell |
| **Grid ↔ Expanding List Mode** | Lets visual skimmers & dense readers choose their view | Work index with instant Grid/List switch; List mode expands inline architecture preview + role/stack/impact |
| **Receding-Page Case Study Sheet** | Preserves browsing context + crisp reading contrast | Clicking any project recedes the main page and opens a focused technical case-study sheet (with URL sync, `Esc`, live section/figure counter) |
| **Bottom Pill Nav + Scroll-Fold Status Card** | Clean top canvas + tactile morphing chrome | Compact morphing nav/command pill + sticky top-right local time & availability/current-focus status that folds on scroll |
| **Click-Origin Tile Transition** | Unforgettable signature between sections/routes | Optional lightweight grid-cell transition using native View Transitions API, scaled down in duration so recruiters are never slowed down |
| **Procedural Web Audio Micro-Ticks** | Makes the interface feel like precision hardware | Optional ultra-quiet, opt-in or mute-togglable mechanical tick on matrix hovers (desktop fine-pointer only) |
| **Editorial First-Line Indent + Hairline Rules** | Instant Swiss print authority without cards/shadows | Native fit for engineering bio, principles, and project leads |
| **Infinite Spatial Archive** | Memorable playground for visual artifacts | Optional `/lab` or `/experiments` canvas for UI prototypes, benchmarks, or visual engineering artifacts |
