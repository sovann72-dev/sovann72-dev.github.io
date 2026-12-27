import { Pause, Play } from "@carbon/icons-react";
import {
  type CSSProperties,
  type RefObject,
  memo,
  useEffect,
  useRef,
  useState,
} from "react";
import { preload } from "react-dom";
import {
  getSkillForGridCell,
  RESUME_SKILL_SPRITE_MARKUP,
  RESUME_SKILLS,
  RESUME_SKILLS_SHEET_COLOR_URL,
  RESUME_SKILLS_SHEET_IDLE_URL,
  type ResumeSkill,
} from "../data/resumeSkills";

interface GridCellSpec {
  col: number;
  row: number;
  duration: string;
  delay: string;
  accent?: boolean;
}

interface GridTraceSpec {
  axis: "x" | "y";
  track: number;
  duration: string;
  delay: string;
  accent?: boolean;
  reverse?: boolean;
}

interface GridNodeSpec {
  col: number;
  row: number;
  delay: string;
}

interface GridDimensions {
  cols: number;
  rows: number;
}

interface PainterSlot {
  root: HTMLDivElement;
  clip: HTMLSpanElement;
  inner: HTMLSpanElement;
  icon: HTMLSpanElement;
  vector: SVGUseElement;
  cellKey: string | null;
  clipAnim: Animation | null;
  innerAnim: Animation | null;
  lastUsed: number;
}

// Covers up to ~1584x720px during SSR before ResizeObserver syncs exact viewport dimensions.
const DEFAULT_GRID_DIMS: GridDimensions = { cols: 22, rows: 10 };
const PAINTER_POOL_INDICES = [0, 1, 2, 3, 4, 5] as const;
const PAINTER_HOVER_DELAY_MS = 25;
const PAINTER_ENTER_MS = 140;
const PAINTER_LEAVE_RATE = -0.68; // ~205ms smooth roll-back to gray-ish
const PAINTER_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const CLIP_KEYFRAMES: Keyframe[] = [
  { transform: "translate3d(0, 102%, 0)" },
  { transform: "translate3d(0, 0, 0)" },
];
const INNER_KEYFRAMES: Keyframe[] = [
  { transform: "translate3d(0, -102%, 0)" },
  { transform: "translate3d(0, 0, 0)" },
];

const AMBIENT_CELLS: readonly GridCellSpec[] = [
  { col: 1, row: 1, duration: "5.8s", delay: "-1.2s" },
  { col: 2, row: 2, duration: "7.2s", delay: "-3.6s", accent: true },
  { col: 3, row: 1, duration: "6.6s", delay: "-4.9s" },
  { col: 1, row: 3, duration: "7.8s", delay: "-2.1s" },
  { col: 4, row: 3, duration: "8.6s", delay: "-5.8s" },
  { col: 2, row: 4, duration: "6.2s", delay: "-0.8s" },
  { col: 3, row: 4, duration: "7.5s", delay: "-4.2s", accent: true },
  { col: 5, row: 2, duration: "9.2s", delay: "-2.9s" },
  { col: 0, row: 2, duration: "8.1s", delay: "-6.4s" },
];

const GRID_TRACES: readonly GridTraceSpec[] = [
  { axis: "x", track: 1, duration: "6.4s", delay: "-1.8s" },
  { axis: "x", track: 3, duration: "7.8s", delay: "-4.9s", accent: true },
  { axis: "x", track: 5, duration: "9.2s", delay: "-3.1s", reverse: true },
  { axis: "y", track: 2, duration: "5.6s", delay: "-1.2s", accent: true },
  { axis: "y", track: 4, duration: "7.1s", delay: "-4.4s" },
  { axis: "y", track: 6, duration: "8.4s", delay: "-6.1s", reverse: true },
];

const GRID_NODES: readonly GridNodeSpec[] = [
  { col: 2, row: 2, delay: "-0.5s" },
  { col: 4, row: 3, delay: "-2.8s" },
  { col: 3, row: 5, delay: "-4.4s" },
  { col: 6, row: 1, delay: "-1.9s" },
];

const SKILL_ASSETS = RESUME_SKILLS.filter((skill) => skill.svgKind === "asset");

function getGridColumns(width: number, cellSize: number) {
  return Math.max(2, Math.ceil(width / cellSize));
}

function getVectorColumns(columns: number) {
  return Math.floor(columns / 2);
}

function getSkillSymbolHref(skill: ResumeSkill) {
  return skill.svgKind === "symbol" ? `#${skill.symbolId}` : `#sk-${skill.id}`;
}

const HeroSkillGrid = memo(function HeroSkillGrid({ cols, rows }: GridDimensions) {
  const vectorCols = getVectorColumns(cols);
  const imageMarks = [];
  const vectorMarks = [];

  for (let row = 0; row < rows; row++) {
    for (let col = cols - 1; col >= 0; col--) {
      const skill = getSkillForGridCell(col, row);
      const key = `${col}:${row}`;
      if (col < vectorCols) {
        vectorMarks.push(
          <svg key={key} className="hero-skill-vector" viewBox="0 0 1 1">
            <use href={getSkillSymbolHref(skill)} width="1" height="1" />
          </svg>
        );
      } else {
        imageMarks.push(
          <span
            key={key}
            className="hero-skill-mark"
            style={{ "--sk-x": skill.spriteCol, "--sk-y": skill.spriteRow } as CSSProperties}
          />
        );
      }
    }
  }

  return (
    <div
      className="hero-skill-base-grid"
      style={{
        "--hero-image-cols": cols - vectorCols,
        "--hero-vector-cols": vectorCols,
        "--hero-grid-rows": rows,
      } as CSSProperties}
    >
      <svg
        className="hero-skill-definitions"
        width="0"
        height="0"
        dangerouslySetInnerHTML={{ __html: RESUME_SKILL_SPRITE_MARKUP }}
      />
      <svg className="hero-skill-definitions" width="0" height="0">
        {SKILL_ASSETS.map((skill) => (
          <symbol key={skill.id} id={`sk-${skill.id}`} viewBox="0 0 1 1">
            <image href={skill.src} width="1" height="1" />
          </symbol>
        ))}
      </svg>
      <div className="hero-skill-grid hero-skill-image-grid">{imageMarks}</div>
      <div className="hero-skill-grid hero-skill-vector-grid">{vectorMarks}</div>
    </div>
  );
});

export function HeroGridBackdrop({
  sectionRef,
  pauseLabel = "Pause background motion",
  playLabel = "Play background motion",
  showSkills = true,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  pauseLabel?: string;
  playLabel?: string;
  showSkills?: boolean;
}) {
  const [userPaused, setUserPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [gridDims, setGridDims] = useState<GridDimensions>(DEFAULT_GRID_DIMS);

  const stageRef = useRef<HTMLDivElement>(null);
  const cellProbeRef = useRef<HTMLDivElement>(null);
  const crosshairXRef = useRef<HTMLDivElement>(null);
  const crosshairYRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const painterRootsRef = useRef<(HTMLDivElement | null)[]>([]);

  const isPaused = userPaused || !isVisible || isDocumentHidden;

  if (showSkills) {
    preload(RESUME_SKILLS_SHEET_COLOR_URL, {
      as: "image",
      fetchPriority: "low",
      media: "(hover: hover) and (pointer: fine) and (forced-colors: none)",
    });
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsDocumentHidden(document.visibilityState === "hidden");
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (!showSkills) return;
    const stage = stageRef.current;
    const probe = cellProbeRef.current;
    if (!stage || !probe) return;

    const syncGridDims = () => {
      const cellPx = probe.getBoundingClientRect().width || 72;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const cols = getGridColumns(rect.width, cellPx);
      const rows = Math.ceil(rect.height / cellPx);
      setGridDims((prev) =>
        prev.cols === cols && prev.rows === rows ? prev : { cols, rows }
      );
    };

    syncGridDims();
    const observer = new ResizeObserver(syncGridDims);
    observer.observe(stage);
    observer.observe(probe);
    return () => observer.disconnect();
  }, [showSkills]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const probe = cellProbeRef.current;
    const crosshairX = crosshairXRef.current;
    const crosshairY = crosshairYRef.current;
    const reticle = reticleRef.current;

    if (!section || !stage || !probe || !crosshairX || !crosshairY || !reticle) {
      return;
    }

    const slots: PainterSlot[] = [];
    if (showSkills) {
      for (const root of painterRootsRef.current) {
        if (!root) continue;
        const clip = root.firstElementChild as HTMLSpanElement | null;
        const inner = clip?.firstElementChild as HTMLSpanElement | null;
        const icon = inner?.firstElementChild as HTMLSpanElement | null;
        const vector = inner?.querySelector("use");
        if (clip && inner && icon && vector) {
          slots.push({
            root,
            clip,
            inner,
            icon,
            vector,
            cellKey: null,
            clipAnim: null,
            innerAnim: null,
            lastUsed: 0,
          });
        }
      }
    }

    const hoverQuery = window.matchMedia("(hover: hover)");
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resetAllSlots = () => {
      for (const slot of slots) {
        slot.clipAnim?.cancel();
        slot.innerAnim?.cancel();
        slot.clipAnim = null;
        slot.innerAnim = null;
        slot.cellKey = null;
        slot.root.dataset.active = "false";
        slot.root.style.transform = "translate3d(-9999px, -9999px, 0)";
        slot.clip.style.transform = "translate3d(0, 102%, 0)";
        slot.inner.style.transform = "translate3d(0, -102%, 0)";
      }
    };

    if (!hoverQuery.matches || !finePointerQuery.matches || (showSkills && slots.length === 0)) {
      stage.dataset.pointer = "idle";
      resetAllSlots();
      return;
    }

    const showCrosshair = !isPaused && !reducedMotionQuery.matches;
    if (!showCrosshair) {
      stage.dataset.pointer = "idle";
      if (!showSkills) {
        return;
      }
    }

    let cellPx = probe.getBoundingClientRect().width || 72;
    let rect = stage.getBoundingClientRect();
    let cols = getGridColumns(rect.width, cellPx);
    let frameId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;
    let pointerOverInteractive = false;
    let hoveredCellKey: string | null = null;
    let hoverTimer: number | undefined;
    let activeSlot: PainterSlot | null = null;
    let useSeq = 0;

    const deactivateSlot = (slot: PainterSlot) => {
      slot.root.dataset.active = "false";
      if (reducedMotionQuery.matches || !slot.clipAnim || !slot.innerAnim) {
        slot.clipAnim?.cancel();
        slot.innerAnim?.cancel();
        slot.clipAnim = null;
        slot.innerAnim = null;
        slot.cellKey = null;
        slot.clip.style.transform = "translate3d(0, 102%, 0)";
        slot.inner.style.transform = "translate3d(0, -102%, 0)";
        return;
      }

      slot.clipAnim.playbackRate = PAINTER_LEAVE_RATE;
      slot.innerAnim.playbackRate = PAINTER_LEAVE_RATE;
      slot.clipAnim.play();
      slot.innerAnim.play();
    };

    const activateCell = (col: number, row: number) => {
      const key = `${col}:${row}`;

      // Reuse an existing slot still animating down on the same cell for seamless reversal
      const existing = slots.find((slot) => slot.cellKey === key);
      if (existing && existing.clipAnim && existing.innerAnim && !reducedMotionQuery.matches) {
        existing.lastUsed = ++useSeq;
        existing.root.dataset.active = "true";
        existing.clipAnim.playbackRate = 1;
        existing.innerAnim.playbackRate = 1;
        existing.clipAnim.play();
        existing.innerAnim.play();
        activeSlot = existing;
        return;
      }

      // Otherwise recycle the least-recently-used slot in the fixed GPU pool
      let target = slots[0];
      for (let i = 1; i < slots.length; i++) {
        if (slots[i].lastUsed < target.lastUsed) {
          target = slots[i];
        }
      }

      const skill = getSkillForGridCell(col, row);
      target.clipAnim?.cancel();
      target.innerAnim?.cancel();
      target.clipAnim = null;
      target.innerAnim = null;

      target.cellKey = key;
      target.lastUsed = ++useSeq;
      target.root.dataset.skill = skill.id;
      target.root.dataset.active = "true";
      target.root.style.transform = `translate3d(${-col * cellPx}px, ${row * cellPx}px, 0)`;
      const isVector = col < getVectorColumns(cols);
      target.root.dataset.vector = String(isVector);
      if (isVector) {
        target.vector.setAttribute("href", getSkillSymbolHref(skill));
      } else {
        target.icon.style.setProperty("--sk-x", String(skill.spriteCol));
        target.icon.style.setProperty("--sk-y", String(skill.spriteRow));
      }

      if (reducedMotionQuery.matches) {
        target.clip.style.transform = "translate3d(0, 0, 0)";
        target.inner.style.transform = "translate3d(0, 0, 0)";
      } else {
        const timing: KeyframeAnimationOptions = {
          duration: PAINTER_ENTER_MS,
          easing: PAINTER_EASING,
          fill: "both",
        };
        target.clipAnim = target.clip.animate(CLIP_KEYFRAMES, timing);
        target.innerAnim = target.inner.animate(INNER_KEYFRAMES, timing);
      }

      activeSlot = target;
    };

    const trackHoveredCell = (col: number | null, row: number | null) => {
      if (!showSkills) return;
      const key = col === null || row === null ? null : `${col}:${row}`;
      if (key === hoveredCellKey) return;

      hoveredCellKey = key;
      window.clearTimeout(hoverTimer);
      if (col === null || row === null) {
        if (activeSlot) deactivateSlot(activeSlot);
        activeSlot = null;
        return;
      }

      // Keep the current logo revealed while the pointer settles in the next cell.
      if (activeSlot?.cellKey === key) return;
      hoverTimer = window.setTimeout(() => {
        if (activeSlot) deactivateSlot(activeSlot);
        activateCell(col, row);
      }, PAINTER_HOVER_DELAY_MS);
    };

    const measure = () => {
      const nextCellPx = probe.getBoundingClientRect().width || 72;
      const nextRect = stage.getBoundingClientRect();
      if (nextCellPx !== cellPx || nextRect.width !== rect.width || nextRect.height !== rect.height) {
        activeSlot = null;
        trackHoveredCell(null, null);
        resetAllSlots();
      }
      cellPx = nextCellPx;
      rect = nextRect;
      cols = getGridColumns(rect.width, cellPx);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    resizeObserver.observe(probe);

    const flush = () => {
      frameId = null;

      if (pointerOverInteractive) {
        trackHoveredCell(null, null);
        stage.dataset.pointer = "idle";
        return;
      }

      const localX = pendingX - rect.left;
      const localY = pendingY - rect.top;

      if (localX < 0 || localY < 0 || localX >= rect.width || localY >= rect.height) {
        trackHoveredCell(null, null);
        stage.dataset.pointer = "idle";
        return;
      }

      const colFromRight = Math.ceil((rect.width - localX) / cellPx) - 1;
      const rowFromTop = Math.floor(localY / cellPx);
      trackHoveredCell(colFromRight, rowFromTop);

      if (!showCrosshair) {
        stage.dataset.pointer = "idle";
        return;
      }

      crosshairX.style.transform = `translate3d(0, ${localY}px, 0)`;
      crosshairY.style.transform = `translate3d(${localX}px, 0, 0)`;
      reticle.style.transform = `translate3d(${localX - 3}px, ${localY - 3}px, 0)`;

      if (stage.dataset.pointer !== "active") {
        stage.dataset.pointer = "active";
      }
    };

    const onPointerEnter = () => {
      measure();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerOverInteractive =
        event.target instanceof Element &&
        event.target.closest("a, button") !== null;
      pendingX = event.clientX;
      pendingY = event.clientY;
      frameId ??= window.requestAnimationFrame(flush);
    };

    const onPointerLeave = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      trackHoveredCell(null, null);
      stage.dataset.pointer = "idle";
    };

    const onScroll = () => {
      measure();
    };

    section.addEventListener("pointerenter", onPointerEnter, { passive: true });
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      resizeObserver.disconnect();
      section.removeEventListener("pointerenter", onPointerEnter);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.clearTimeout(hoverTimer);
      activeSlot = null;
      trackHoveredCell(null, null);
      resetAllSlots();
      stage.dataset.pointer = "idle";
    };
  }, [isPaused, sectionRef, showSkills]);

  return (
    <>
      <div
        ref={stageRef}
        className="hero-grid-stage"
        data-motion={isPaused ? "paused" : "running"}
        data-pointer="idle"
        aria-hidden="true"
        style={
          showSkills
            ? ({
                "--hero-skill-idle-sheet": `url(${RESUME_SKILLS_SHEET_IDLE_URL})`,
                "--hero-skill-color-sheet": `url(${RESUME_SKILLS_SHEET_COLOR_URL})`,
              } as CSSProperties)
            : undefined
        }
      >
        <div ref={cellProbeRef} className="hero-grid-probe" />
        <div className="hero-grid-mesh" />

        <div className="hero-grid-layer">
          {AMBIENT_CELLS.map((cell, index) => (
            <span
              key={`cell-${index}`}
              className={`hero-grid-cell${cell.accent ? " hero-grid-cell--accent" : ""}`}
              style={
                {
                  "--cell-col": cell.col,
                  "--cell-row": cell.row,
                  "--cell-duration": cell.duration,
                  "--cell-delay": cell.delay,
                } as CSSProperties
              }
            />
          ))}

          {showSkills && <HeroSkillGrid cols={gridDims.cols} rows={gridDims.rows} />}

          {GRID_NODES.map((node, index) => (
            <span
              key={`node-${index}`}
              className="hero-grid-node"
              style={
                {
                  "--node-col": node.col,
                  "--node-row": node.row,
                  "--node-delay": node.delay,
                } as CSSProperties
              }
            />
          ))}

          {GRID_TRACES.map((trace, index) => (
            <span
              key={`trace-${index}`}
              className={`hero-grid-trace hero-grid-trace--${trace.axis}${
                trace.accent ? " hero-grid-trace--accent" : ""
              }${trace.reverse ? " hero-grid-trace--reverse" : ""}`}
              style={
                {
                  "--trace-track": trace.track,
                  "--trace-duration": trace.duration,
                  "--trace-delay": trace.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {showSkills && (
          <div className="hero-skill-painters">
            {PAINTER_POOL_INDICES.map((slotIndex) => (
              <div
                key={slotIndex}
                ref={(node) => {
                  painterRootsRef.current[slotIndex] = node;
                }}
                className="hero-skill-painter"
                data-active="false"
              >
                <span className="hero-skill-painter-clip">
                  <span className="hero-skill-painter-inner">
                    <span className="hero-skill-mark" />
                    <svg className="hero-skill-vector" viewBox="0 0 1 1">
                      <use width="1" height="1" />
                    </svg>
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="hero-grid-layer">
          <div ref={crosshairXRef} className="hero-grid-crosshair hero-grid-crosshair--x" />
          <div ref={crosshairYRef} className="hero-grid-crosshair hero-grid-crosshair--y" />
          <div ref={reticleRef} className="hero-grid-reticle" />
        </div>

        <div className="hero-grid-veil" />
      </div>

      <div className="hero-grid-control-wrap">
        <button
          type="button"
          onClick={() => setUserPaused((paused) => !paused)}
          aria-label={userPaused ? playLabel : pauseLabel}
          title={userPaused ? playLabel : pauseLabel}
          className="hero-grid-toggle motion-reduce:hidden"
        >
          {userPaused ? (
            <Play size={16} aria-hidden="true" />
          ) : (
            <Pause size={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
