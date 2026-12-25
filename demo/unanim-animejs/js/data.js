/**
 * Original demo content for the Anime.js v4 architectural interaction showcase.
 * Zero copied branding or copy — structured strictly around precision engineering
 * & kinetic architecture systems.
 */

export const STUDIO_META = {
  mark: 'KINETIK / 04',
  tagline: 'Kinetic Architecture & Precision Systems',
  city: 'ZURICH',
  timezone: 'Europe/Zurich',
  availabilityPrimary: 'Q2 Commissions',
  availabilitySecondary: '2 slots open · Apr–Jun',
  socials: [
    { full: 'GitHub', short: 'GH', href: '#index' },
    { full: 'Are.na', short: 'AR', href: '#archive' },
    { full: 'Read.cv', short: 'CV', href: '#reel' },
  ],
};

/**
 * 4-column asymmetric matrix layout.
 * Notice deliberate empty spacer cells (`type: 'spacer'`) creating Swiss checkerboard pacing.
 * Each project spans two adjacent cells on desktop: a media cell + an adjacent spec cell.
 */
export const PROJECTS = [
  {
    id: 'kestrel-telemetry',
    index: '01',
    year: '2026',
    title: 'Kestrel Telemetry Grid',
    client: 'Helvetia Orbital',
    discipline: 'Spatial UI · WebGL',
    gridPlacement: { mediaCol: 0, mediaRow: 0, specCol: 1, specRow: 0 },
    palette: 'obsidian',
    visualKind: 'radar-matrix',
    summary:
      'Sub-millisecond ground-station telemetry matrix translating 48 orbital downlink streams into a monochrome instrument wall with zero visual ornament.',
    metrics: [
      { label: 'Frame Budget', value: '4.2 ms' },
      { label: 'Streams / Wall', value: '48 Live' },
      { label: 'Alert Triage', value: '−71%' },
    ],
    narrative: [
      'Conventional mission dashboards drown operators in rainbow charts and glowing borders. We stripped the surface back to calibrated ink steps—100%, 60%, 25%—so a single 6px vermilion reticle becomes impossible to miss across a 12-meter wall.',
      'Every grid junction renders only when a channel is inspected. Moving across sectors extinguishes unrelated noise and reveals the underlying spatial coordinate skeleton in real time.',
    ],
    plates: [
      { caption: 'FIG 01 — Primary Orbital Downlink Wall · Rest vs. Focused Matrix', kind: 'radar-matrix' },
      { caption: 'FIG 02 — Distance-Attenuated Crosshair Coordinate Field', kind: 'coordinate-field' },
      { caption: 'FIG 03 — High-Contrast Incident Sheet Polarity Inversion', kind: 'monolith-light' },
      { caption: 'FIG 04 — Acoustic Relay Telemetry Timing Curve (35ms)', kind: 'wave-optics' },
    ],
  },
  {
    id: 'monolith-acoustics',
    index: '02',
    year: '2026',
    title: 'Monolith Acoustic Index',
    client: 'Klangwerk Basel',
    discipline: 'Interactive Archive · Audio',
    gridPlacement: { mediaCol: 2, mediaRow: 0, specCol: 3, specRow: 0 },
    palette: 'silver',
    visualKind: 'wave-optics',
    summary:
      'Spatial sound-field catalog and procedural Web Audio audition bench for architectural concrete resonance chambers.',
    metrics: [
      { label: 'Impulse Samples', value: '1,420' },
      { label: 'Audio Assets', value: '0 KB' },
      { label: 'Input Latency', value: '< 12 ms' },
    ],
    narrative: [
      'Architects auditioning room reverberation need physical immediacy, not media-player chrome. Interactions synthesize subtle mechanical relay clicks directly via Web Audio oscillators—zero network fetches, zero sample decode hitch.',
      'Navigating between reverberation specimens preserves reading continuity by receding the dark studio floor along the exact viewport scroll axis before sliding in a paper-bright acoustic dossier.',
    ],
    plates: [
      { caption: 'FIG 01 — Harmonic Standing-Wave Interference Study', kind: 'wave-optics' },
      { caption: 'FIG 02 — Chamber Cross-Section Proportion Grid', kind: 'concrete-slices' },
      { caption: 'FIG 03 — Procedural Relay Envelope (Chirp + HP Noise)', kind: 'oscilloscope' },
      { caption: 'FIG 04 — Daylight Architectural Specification Sheet', kind: 'monolith-light' },
    ],
  },
  {
    id: 'meridian-optics',
    index: '03',
    year: '2025',
    title: 'Meridian Optical Bench',
    client: 'Vektor Instruments',
    discipline: 'Hardware Companion · Motion',
    gridPlacement: { mediaCol: 1, mediaRow: 1, specCol: 2, specRow: 1 },
    palette: 'graphite',
    visualKind: 'lens-refraction',
    summary:
      'Precision optical calibration interface modeled after mechanical rangefinders—combining stepped shutter masks with optical blur-lift focus pulls.',
    metrics: [
      { label: 'Calibration Error', value: '0.004°' },
      { label: 'UI Font Weights', value: '2 Only' },
      { label: 'Transition Lock', value: '60 fps' },
    ],
    narrative: [
      'Bouncy spring transitions betray precision optical hardware. Every transition on Meridian obeys optical physics: elements settle through a 4px focal blur-lift while route switches wipe via click-origin shutter tiles.',
      'The single-font 400/500 typographic discipline eliminates decorative hierarchy so aperture numbers, focal lengths, and live vernier offsets read cleanly from arm’s length.',
    ],
    plates: [
      { caption: 'FIG 01 — Concentric Aperture Diffraction Plate', kind: 'lens-refraction' },
      { caption: 'FIG 02 — Stepped Shutter Mask Sequence (steps(1))', kind: 'shutter-tiles' },
      { caption: 'FIG 03 — Focal-Plane Depth Scrub Calibration', kind: 'coordinate-field' },
      { caption: 'FIG 04 — Optical Sheet Verification Ledger', kind: 'monolith-light' },
    ],
  },
  {
    id: 'strata-concrete',
    index: '04',
    year: '2025',
    title: 'Strata Brutalist Atlas',
    client: 'Archiv Nord',
    discipline: 'Editorial System · Spatial Canvas',
    gridPlacement: { mediaCol: 0, mediaRow: 2, specCol: 1, specRow: 2 },
    palette: 'charcoal',
    visualKind: 'concrete-slices',
    summary:
      'Infinite three-plane archival map indexing 640 post-war European concrete structures with deterministic Mulberry32 layout and FLIP inspection.',
    metrics: [
      { label: 'Indexed Plates', value: '640' },
      { label: 'Depth Planes', value: '3 (0.3–1×)' },
      { label: 'Layout Seed', value: '0x7A4F' },
    ],
    narrative: [
      'Scrolling through hundreds of architectural photographs in pagination grids flattens spatial memory. Strata distributes plates across three parallax speed planes that wrap seamlessly in both X and Y with inertia throw physics.',
      'Clicking any drifting plate extracts it smoothly from its live viewport coordinate directly into center focus via FLIP animation, returning it cleanly to its exact moving slot upon dismissal.',
    ],
    plates: [
      { caption: 'FIG 01 — Cantilever Shadow Study · Zürich West', kind: 'concrete-slices' },
      { caption: 'FIG 02 — Three-Plane Parallax Depth Distribution', kind: 'coordinate-field' },
      { caption: 'FIG 03 — Monolithic Elevation Wireframe', kind: 'shutter-tiles' },
      { caption: 'FIG 04 — Archival Print-Indent Monograph Layout', kind: 'monolith-light' },
    ],
  },
  {
    id: 'verge-chronometer',
    index: '05',
    year: '2025',
    title: 'Verge Chronometer OS',
    client: 'Atelier Breguet Lab',
    discipline: 'Micro-Interaction · Timekeeping',
    gridPlacement: { mediaCol: 2, mediaRow: 2, specCol: 3, specRow: 2 },
    palette: 'obsidian',
    visualKind: 'oscilloscope',
    summary:
      'Mechanical horology simulator pairing asymmetric deceleration curves (640ms open / 420ms close) with tactile bottom-docked morphing chrome.',
    metrics: [
      { label: 'Open Cadence', value: '640 ms' },
      { label: 'Close Cadence', value: '420 ms' },
      { label: 'Motion Prefs', value: '100% Gated' },
    ],
    narrative: [
      'A mechanical escapement never accelerates clumsily into rest; it snaps decisively and settles without bounce. Every drawer, menu pill, and inquiry sheet shares one upward clip-path morphing law.',
      'Exits consistently run 35% faster than entrances, making dismissal feel instant while preserving spatial origin awareness.',
    ],
    plates: [
      { caption: 'FIG 01 — Escapement Cadence Phase Diagram', kind: 'oscilloscope' },
      { caption: 'FIG 02 — Upward Clip-Path Inset Silhouette Envelope', kind: 'shutter-tiles' },
      { caption: 'FIG 03 — Fine-Pointer Tactile State Matrix', kind: 'radar-matrix' },
      { caption: 'FIG 04 — Reduced-Motion Accessibility Parity Spec', kind: 'monolith-light' },
    ],
  },
  {
    id: 'tectonic-grid',
    index: '06',
    year: '2024',
    title: 'Tectonic Print Engine',
    client: 'Edition Raster',
    discipline: 'Typography · Swiss Systems',
    gridPlacement: { mediaCol: 1, mediaRow: 3, specCol: 2, specRow: 3 },
    palette: 'silver',
    visualKind: 'shutter-tiles',
    summary:
      'Viewport-proportional fluid typesetting engine uniting classic Swiss first-line paragraph indents with sub-pixel responsive grid rails.',
    metrics: [
      { label: 'Grid Columns', value: '4 Strict' },
      { label: 'Scale Law', value: '--vw-rem' },
      { label: 'Contrast Ratio', value: '18.4 : 1' },
    ],
    narrative: [
      'Fluid typography often collapses to microscopic labels on laptops or explodes on ultrawide monitors. Tectonic locks display proportions to viewport geometry while clamping body and micro UI tokens to explicit pixel floors.',
      'Large editorial lead paragraphs indent their first line beside an eyebrow marker, delivering print-book authority without fragmenting the composition into extra columns.',
    ],
    plates: [
      { caption: 'FIG 01 — Modular Tile Subdivision Blueprint', kind: 'shutter-tiles' },
      { caption: 'FIG 02 — Optical Baseline & Tracking Specimen', kind: 'monolith-light' },
      { caption: 'FIG 03 — Dual-Mode Grid/List Dissolve Matrix', kind: 'coordinate-field' },
      { caption: 'FIG 04 — High-Density Ink Compression Study', kind: 'concrete-slices' },
    ],
  },
];

/**
 * Explicit 4×4 matrix map (16 cells) showing deliberate empty spacer cells:
 * Row 0: [P1 media, P1 spec, P2 media, P2 spec]
 * Row 1: [SPACER,   P3 media, P3 spec, SPACER]
 * Row 2: [P4 media, P4 spec, P5 media, P5 spec]
 * Row 3: [SPACER,   P6 media, P6 spec, SPACER]
 */
export const GRID_CELLS = [
  { row: 0, col: 0, type: 'media', projectId: 'kestrel-telemetry' },
  { row: 0, col: 1, type: 'spec', projectId: 'kestrel-telemetry' },
  { row: 0, col: 2, type: 'media', projectId: 'monolith-acoustics' },
  { row: 0, col: 3, type: 'spec', projectId: 'monolith-acoustics' },

  { row: 1, col: 0, type: 'spacer', note: '01 / NEGATIVE SPACE' },
  { row: 1, col: 1, type: 'media', projectId: 'meridian-optics' },
  { row: 1, col: 2, type: 'spec', projectId: 'meridian-optics' },
  { row: 1, col: 3, type: 'spacer', note: 'GRID RATIO 4:3' },

  { row: 2, col: 0, type: 'media', projectId: 'strata-concrete' },
  { row: 2, col: 1, type: 'spec', projectId: 'strata-concrete' },
  { row: 2, col: 2, type: 'media', projectId: 'verge-chronometer' },
  { row: 2, col: 3, type: 'spec', projectId: 'verge-chronometer' },

  { row: 3, col: 0, type: 'spacer', note: 'COORDINATE SKELETON' },
  { row: 3, col: 1, type: 'media', projectId: 'tectonic-grid' },
  { row: 3, col: 2, type: 'spec', projectId: 'tectonic-grid' },
  { row: 3, col: 3, type: 'spacer', note: 'END INDEX · 06' },
];

export const CAPABILITIES = [
  {
    id: 'architecture',
    index: '01',
    displayWord: 'STRUCTURE',
    title: 'Spatial Architecture & Grid Systems',
    description:
      'Hidden-until-inspected hairline skeletons, Euclidean crosshair propagation, and deliberate checkerboard negative space that subtract noise instead of decorating surfaces.',
    specs: ['4-Column Swiss Matrix', 'Euclidean Crosshair Stagger', 'Dual-Mode Blur Dissolve'],
    visualKind: 'coordinate-field',
  },
  {
    id: 'choreography',
    index: '02',
    displayWord: 'KINETICS',
    title: 'Unified Clip-Path & Depth Grammar',
    description:
      'Menus, inquiry sheets, and overlays share one physical law—unfolding upward from their exact pill silhouette with asymmetric deceleration and receding Z-depth stages.',
    specs: ['640ms Open / 420ms Close', 'Dynamic Scroll Transform Origin', 'View Transition Persistence'],
    visualKind: 'shutter-tiles',
  },
  {
    id: 'optics',
    index: '03',
    displayWord: 'OPTICS',
    title: 'Shutter Transitions & Focus Pulls',
    description:
      'Click-origin tile masks radiate from your pointer with a single surgical vermilion flash, paired with 4px optical blur-lift entrances and stepped narrative reel swaps.',
    specs: ['Click-Origin Tile Radiation', '1 Surgical #EB3621 Flash', '4px Optical Blur-Lift'],
    visualKind: 'lens-refraction',
  },
  {
    id: 'tactility',
    index: '04',
    displayWord: 'TACTILE',
    title: 'Procedural Acoustics & Discipline',
    description:
      'Zero-asset Web Audio relay clicks synthesized live on fine pointers, strictly gated behind capability queries and reduced-motion parity paths.',
    specs: ['35ms Chirp + HP Noise', 'Fine-Pointer Capability Gate', '2-Weight Type Discipline'],
    visualKind: 'oscilloscope',
  },
];

export const REEL_CHAPTERS = [
  {
    index: '01',
    code: 'CH.01 — THESIS',
    title: 'Structural tension over surface decoration.',
    body: 'Hairline skeletons remain invisible at rest. Interaction strips sibling noise away and illuminates the mathematical grid beneath.',
    metric: 'OPACITY 0 → 1 · 1PX HAIRLINE',
    visualKind: 'coordinate-field',
  },
  {
    index: '02',
    code: 'CH.02 — GRAMMAR',
    title: 'One physical law for every surface.',
    body: 'Navigation pills, inquiry sheets, and case studies share unified clip-path silhouettes, click-origin radiation, and Z-depth recession.',
    metric: 'CUBIC-BEZIER(0.32, 0.72, 0, 1)',
    visualKind: 'shutter-tiles',
  },
  {
    index: '03',
    code: 'CH.03 — RESTRAINT',
    title: 'Strict monochrome. One surgical shock.',
    body: 'Calibrated near-black and crisp white hold 99% of the viewport, reserving vermilion #EB3621 solely for 6px markers and 1-tile flashes.',
    metric: '#060607 / #F5F5F4 / #EB3621',
    visualKind: 'radar-matrix',
  },
  {
    index: '04',
    code: 'CH.04 — ACOUSTICS',
    title: 'Multi-sensory micro-tactility with zero assets.',
    body: 'Synthesized 35ms square-wave downward chirps and highpass noise transients respond to fine pointers without fetching a single audio file.',
    metric: '3200 HZ TICK · 45 MS GATE',
    visualKind: 'oscilloscope',
  },
  {
    index: '05',
    code: 'CH.05 — POLARITY',
    title: 'Dark theater for browsing. Light sheet for reading.',
    body: 'Opening a dossier recedes the dark theater around your current scroll center while sliding in an unhurried, print-crisp editorial sheet.',
    metric: 'SCALE 0.976 · POLARITY FLIP',
    visualKind: 'concrete-slices',
  },
];

export const ARCHIVE_SPECIMENS = [
  { id: 'arc-01', code: 'ARC-01', title: 'Orbital Sector 09', year: '2026', plane: 0, kind: 'radar-matrix', aspect: '4/3' },
  { id: 'arc-02', code: 'ARC-02', title: 'Concrete Lightwell', year: '2026', plane: 1, kind: 'concrete-slices', aspect: '3/4' },
  { id: 'arc-03', code: 'ARC-03', title: 'Aperture Ring Study', year: '2026', plane: 2, kind: 'lens-refraction', aspect: '1/1' },
  { id: 'arc-04', code: 'ARC-04', title: 'Harmonic Node 14', year: '2025', plane: 1, kind: 'wave-optics', aspect: '4/3' },
  { id: 'arc-05', code: 'ARC-05', title: 'Shutter Tile Grid', year: '2025', plane: 0, kind: 'shutter-tiles', aspect: '16/10' },
  { id: 'arc-06', code: 'ARC-06', title: 'Relay Envelope 35ms', year: '2025', plane: 2, kind: 'oscilloscope', aspect: '4/3' },
  { id: 'arc-07', code: 'ARC-07', title: 'Swiss Rail Calibration', year: '2025', plane: 0, kind: 'coordinate-field', aspect: '3/4' },
  { id: 'arc-08', code: 'ARC-08', title: 'Monolith Elevation B', year: '2025', plane: 2, kind: 'monolith-light', aspect: '4/3' },
  { id: 'arc-09', code: 'ARC-09', title: 'Acoustic Diffuser IV', year: '2025', plane: 1, kind: 'wave-optics', aspect: '1/1' },
  { id: 'arc-10', code: 'ARC-10', title: 'Diffraction Axis 02', year: '2024', plane: 0, kind: 'lens-refraction', aspect: '4/3' },
  { id: 'arc-11', code: 'ARC-11', title: 'Telemetry Pulse 48', year: '2024', plane: 2, kind: 'radar-matrix', aspect: '16/10' },
  { id: 'arc-12', code: 'ARC-12', title: 'Cantilever Shadow VII', year: '2024', plane: 1, kind: 'concrete-slices', aspect: '4/3' },
  { id: 'arc-13', code: 'ARC-13', title: 'Crosshair Vector Field', year: '2024', plane: 2, kind: 'coordinate-field', aspect: '1/1' },
  { id: 'arc-14', code: 'ARC-14', title: 'Escapement Phase 03', year: '2024', plane: 0, kind: 'oscilloscope', aspect: '4/3' },
  { id: 'arc-15', code: 'ARC-15', title: 'Raster Matrix 4x4', year: '2024', plane: 1, kind: 'shutter-tiles', aspect: '3/4' },
  { id: 'arc-16', code: 'ARC-16', title: 'Editorial Paper Study', year: '2024', plane: 0, kind: 'monolith-light', aspect: '4/3' },
  { id: 'arc-17', code: 'ARC-17', title: 'Focal Plane Sweep', year: '2024', plane: 2, kind: 'lens-refraction', aspect: '4/3' },
  { id: 'arc-18', code: 'ARC-18', title: 'Chamber Resonance 08', year: '2024', plane: 1, kind: 'wave-optics', aspect: '16/10' },
];

export const FOOTER_CELLS = [
  { index: '01', caption: 'ZÜRICH · 47.3769° N', label: 'Studio Floor', kind: 'concrete-slices' },
  { index: '02', caption: 'OPTICAL BENCH · 04', label: 'Motion Lab', kind: 'lens-refraction' },
  { index: '03', caption: 'WEB AUDIO · 3200 HZ', label: 'Acoustic Synth', kind: 'oscilloscope' },
  { index: '04', caption: 'SWISS GRID · 4 COL', label: 'Type Archive', kind: 'coordinate-field' },
];
