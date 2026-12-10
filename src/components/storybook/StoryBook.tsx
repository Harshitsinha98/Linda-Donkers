import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { StoryText } from "../../i18n/storybook";
import { Arrow } from "../Arrow";
import type { Side, StoryPage } from "./pages";

/** Two-page spreads from this width; below it the book shows one page at a time. */
const WIDE_QUERY = "(min-width: 900px)";
const TURN_S = 0.9;
const EASE = [0.645, 0.045, 0.355, 1] as const;

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY);
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

/** Blank back of a sheet (phone view), so a turned page looks like paper, not a hole. */
function BlankBack() {
  return <div className="h-full w-full bg-[#f3ead6] [background-image:linear-gradient(to_left,rgba(60,40,10,0.16),transparent_18%)]" />;
}

/**
 * A book with real page turns. Every sheet ("leaf") has a front and a back and turns around the
 * spine with a 3D rotation. On wide screens a leaf carries two pages (right page on the front,
 * the next left page on the back), so you see open spreads. On phones every page is its own leaf
 * and turned pages disappear to the left.
 */
export function StoryBook({ pages, s }: { pages: StoryPage[]; s: StoryText }) {
  const wide = useWide();
  const reduce = useReducedMotion();
  const n = pages.length;

  const leaves = useMemo(
    () =>
      wide
        ? Array.from({ length: Math.ceil(n / 2) }, (_, i) => ({ front: 2 * i, back: 2 * i + 1 < n ? 2 * i + 1 : null }))
        : pages.map((_, i) => ({ front: i, back: null as number | null })),
    [wide, n, pages],
  );
  const L = leaves.length;
  // Wide: every leaf can be turned (the back cover ends up on the left). Phone: the last page stays.
  const max = wide ? L : L - 1;

  const [flipped, setFlipped] = useState(0);
  const [turning, setTurning] = useState<Set<number>>(new Set());
  const from = useRef(0);

  // Keep the same page in view when switching between phone and wide layout.
  const lastPage = useRef(0);
  useEffect(() => {
    setFlipped(wide ? Math.ceil(lastPage.current / 2) : lastPage.current);
    setTurning(new Set());
  }, [wide]);

  const go = useCallback(
    (target: number) => {
      const t = Math.max(0, Math.min(max, target));
      if (t === flipped) return;
      from.current = flipped;
      const moving: number[] = [];
      for (let i = Math.min(flipped, t); i < Math.max(flipped, t); i++) moving.push(i);
      setTurning((prevSet) => new Set([...prevSet, ...moving]));
      lastPage.current = wide ? Math.max(0, 2 * t - 1) : t;
      setFlipped(t);
    },
    [flipped, max, wide],
  );
  const next = useCallback(() => go(flipped + 1), [go, flipped]);
  const prev = useCallback(() => go(flipped - 1), [go, flipped]);

  // Arrow keys turn the pages while the book is on screen (not while typing in a field).
  const bookRef = useRef<HTMLDivElement>(null);
  const onScreen = useRef(false);
  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => (onScreen.current = entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!onScreen.current) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Swipe: a horizontal drag of 40px or more turns a page; a short tap is a click.
  const drag = useRef<{ x: number; y: number; swiped: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, swiped: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      d.swiped = true;
      if (dx < 0) next();
      else prev();
    }
  };
  const swiped = () => {
    const was = drag.current?.swiped ?? false;
    drag.current = null;
    return was;
  };

  const onFaceClick = (e: React.MouseEvent, leaf: number, face: "front" | "back") => {
    if (swiped()) return;
    if ((e.target as HTMLElement).closest("a,button")) return;
    if (face === "back") return prev();
    if (!wide) {
      // Phone: tap the left third to go back, the rest to go forward.
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      if (e.clientX - r.left < r.width / 3 && leaf > 0) return prev();
    }
    next();
  };

  // Page numbers in view, for the indicator and the screen reader.
  const visible = wide
    ? [flipped > 0 ? leaves[flipped - 1].back : null, flipped < L ? leaves[flipped].front : null].filter((x): x is number => x !== null)
    : [flipped];
  const label = (p: number) => (p === 0 ? s.cover : p === n - 1 ? s.backCover : String(p));
  const current = visible.map(label).join("–");

  // Closed book (cover or back cover only): slide it so it sits in the middle.
  const shift = wide ? (flipped === 0 ? "-25%" : flipped === L ? "25%" : "0%") : "0%";

  const chapters = pages.map((p, i) => ({ p, i })).filter(({ p }) => p.chapter);
  const leafOfPage = (p: number) => (wide ? (p % 2 ? (p + 1) / 2 : p / 2) : p);

  const render = (page: number, side: Side) => {
    const p = pages[page];
    return p.render(side, page);
  };

  return (
    <div>
      <div
        ref={bookRef}
        className="relative mx-auto select-none [touch-action:pan-y]"
        style={{
          width: wide ? "min(92vw, 1120px, calc(78vh * 1.44))" : "min(92vw, calc(64vh * 0.72))",
          aspectRatio: wide ? "1.44" : "0.72",
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        role="region"
        aria-roledescription={s.running}
        aria-label={s.running}
      >
        <motion.div
          className={`absolute inset-0 ${wide ? "" : "overflow-hidden"}`}
          animate={{ x: shift }}
          transition={{ duration: reduce ? 0 : TURN_S * 0.8, ease: EASE }}
          style={{ perspective: wide ? 2600 : 1600 }}
        >
          {/* Page stacks under the open book (thickness + shadow). */}
          {wide && flipped > 0 && (
            <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-[6px] bg-[#efe4cc] shadow-[-2px_2px_0_#e6d9bd,-4px_4px_0_#dccdae,-6px_6px_0_#d2c19f,0_40px_70px_-30px_rgba(40,30,10,0.55)]" />
          )}
          {wide && flipped < L && (
            <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-[6px] bg-[#efe4cc] shadow-[2px_2px_0_#e6d9bd,4px_4px_0_#dccdae,6px_6px_0_#d2c19f,0_40px_70px_-30px_rgba(40,30,10,0.55)]" />
          )}
          {!wide && (
            <div className="absolute inset-0 rounded-r-[6px] bg-[#efe4cc] shadow-[3px_3px_0_#e6d9bd,0_30px_50px_-25px_rgba(40,30,10,0.55)]" />
          )}

          {leaves.map((leaf, i) => {
            const isFlipped = i < flipped;
            const isTurning = turning.has(i);
            const z = isTurning ? L + 10 + (isFlipped ? i : L - i) : isFlipped ? i + 1 : L - i + 1;
            // Only the pages near the open spread get their content (photos load lazily).
            const near = Math.abs(i - flipped) <= 2;
            const frontVisible = i === flipped;
            const backVisible = i === flipped - 1;
            const delay = reduce ? 0 : Math.abs(i - from.current) * 0.06 * (turning.size > 1 ? 1 : 0);
            const frontSide: Side = wide ? "right" : "single";
            return (
              <motion.div
                key={`${wide ? "w" : "n"}-${i}`}
                className={`absolute inset-y-0 ${wide ? "left-1/2 w-1/2" : "left-0 w-full"}`}
                style={{ transformStyle: "preserve-3d", transformOrigin: "left center", zIndex: z }}
                initial={false}
                animate={{ rotateY: isFlipped ? -180 : 0 }}
                transition={{ duration: reduce ? 0 : TURN_S, ease: EASE, delay }}
                onAnimationComplete={() =>
                  setTurning((prevSet) => {
                    if (!prevSet.has(i)) return prevSet;
                    const nextSet = new Set(prevSet);
                    nextSet.delete(i);
                    return nextSet;
                  })
                }
              >
                <div
                  className={`absolute inset-0 cursor-pointer overflow-hidden [backface-visibility:hidden] ${wide ? "rounded-r-[6px]" : "rounded-r-[6px]"}`}
                  onClick={(e) => onFaceClick(e, i, "front")}
                  aria-hidden={!frontVisible}
                  inert={!frontVisible}
                >
                  {near ? render(leaf.front, frontSide) : <div className="h-full w-full bg-[#fbf5e8]" />}
                  {/* shading while the page turns */}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_left,rgba(0,0,0,0.25),transparent_60%)]"
                    initial={false}
                    animate={{ opacity: isTurning ? [0, 0.9, 0] : 0 }}
                    transition={{ duration: reduce ? 0 : TURN_S, delay }}
                  />
                  {frontVisible && !pages[leaf.front].cover && leaf.front < n - 1 && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-0 right-0 h-[7%] w-[7%] bg-[linear-gradient(225deg,transparent_50%,#e7dbc0_50%,#d6c7a4)] shadow-[-2px_-2px_4px_rgba(60,40,10,0.15)]"
                    />
                  )}
                </div>
                <div
                  className="absolute inset-0 cursor-pointer overflow-hidden rounded-l-[6px] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                  onClick={(e) => onFaceClick(e, i, "back")}
                  aria-hidden={!backVisible}
                  inert={!backVisible}
                >
                  {leaf.back !== null && near ? render(leaf.back, "left") : leaf.back !== null ? <div className="h-full w-full bg-[#fbf5e8]" /> : <BlankBack />}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.25),transparent_60%)]"
                    initial={false}
                    animate={{ opacity: isTurning ? [0, 0.9, 0] : 0 }}
                    transition={{ duration: reduce ? 0 : TURN_S, delay }}
                  />
                </div>
              </motion.div>
            );
          })}

          {/* spine */}
          {wide && flipped > 0 && flipped < L && (
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-[999] w-[2px] -translate-x-1/2 bg-[rgba(60,40,10,0.25)]" />
          )}
        </motion.div>
      </div>

      {/* controls */}
      <div className="mx-auto mt-8 flex max-w-xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={flipped === 0}
          aria-label={s.prev}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-forest text-forest transition-colors hover:bg-forest hover:text-linen disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Arrow dir="left" className="h-5 w-5" />
        </button>
        <p className="text-center text-sm font-semibold text-forest" aria-live="polite">
          {s.pageOf(current, n - 2)}
        </p>
        <button
          type="button"
          onClick={next}
          disabled={flipped === max}
          aria-label={s.next}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-linen transition-colors hover:bg-saffron disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Arrow className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-forest/60">{s.hint}</p>

      {/* contents: jump to a chapter */}
      <nav aria-label={s.contents} className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-sage">{s.contents}</span>
        {chapters.map(({ p, i }) => {
          const on = visible.includes(i);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => go(leafOfPage(i))}
              aria-current={on ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                on ? "border-saffron bg-saffron text-linen" : "border-forest/20 text-forest hover:border-saffron hover:text-saffron"
              }`}
            >
              {p.chapter!.n}. {p.chapter!.title}
            </button>
          );
        })}
        {flipped > 0 && (
          <button type="button" onClick={() => go(0)} className="rounded-full px-3 py-2 text-sm font-semibold text-forest/70 underline underline-offset-4 hover:text-saffron">
            {s.restart}
          </button>
        )}
      </nav>
    </div>
  );
}
