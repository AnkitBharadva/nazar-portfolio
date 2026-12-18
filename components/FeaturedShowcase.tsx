"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { Project } from "@/lib/types";

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * The featured showcase: one project on the stage at a time. The section
 * is several viewports tall with a sticky stage; as the visitor scrolls,
 * the panels travel left to right — the current project exits left, the
 * next enters from the right — until all four have shown, then the page
 * scrolls on into the collection as normal.
 *
 * Motion is a GSAP timeline scrubbed by ScrollTrigger (Dec 18, 2026
 * rebuild): panels travel left to right, ghost numerals and panel
 * content parallax against the travel, titles rise word by word as
 * their panel lands, and metric rows cascade in. The stage still pins
 * with CSS sticky — Lenis scrolls natively, so sticky and
 * ScrollTrigger agree — and React state only tracks which panel is
 * active, for pointer events and aria.
 *
 * Under prefers-reduced-motion there is no pinning or sliding: the same
 * panels render as a plain vertical stack. That stack is also what
 * renders before hydration, so nothing ever depends on the effect.
 */
export default function FeaturedShowcase({
  projects,
  indexOf,
  admin,
  onEditProject,
  onRemoveProject,
}: {
  projects: Project[];
  indexOf: Map<string, number>;
  admin: boolean;
  onEditProject: (project: Project) => void;
  onRemoveProject: (project: Project) => void;
}) {
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const activeRef = useRef(0);

  const n = projects.length;

  // Reduced motion is read through useSyncExternalStore (the same
  // pattern as lib/unlocked.ts): the server snapshot assumes reduced,
  // so the static stack is what SSRs and hydrates, and the showcase
  // only takes over on the client when motion is allowed.
  const reducedMotion = useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const showcase = !reducedMotion && n >= 2;

  useEffect(() => {
    if (!showcase) return;
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const panels = panelRefs.current.filter(
      (el): el is HTMLElement => el !== null,
    );
    if (panels.length !== n) return;

    // The final stretch of travel is dwell: the last panel rests fully
    // on stage before the page scrolls on into the collection.
    const DWELL = 0.45;
    const total = n - 1 + DWELL;
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      // Starting positions: first panel on stage, the rest waiting
      // offstage right. Ghost numerals keep their -50% vertical
      // centring inside GSAP so x-parallax never drops it.
      panels.forEach((panel, i) => {
        gsap.set(panel, {
          xPercent: i === 0 ? 0 : 100,
          visibility: i === 0 ? "visible" : "hidden",
        });
        const ghost = panel.querySelector(".ghost-numeral");
        if (ghost) gsap.set(ghost, { yPercent: -50 });
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrap,
          // Progress is measured from the moment the stage pins at its
          // sticky offset below the masthead, over exactly the wrap's
          // travel — or the last panel is still sliding when the stage
          // lets go.
          start: () =>
            `top top+=${parseFloat(getComputedStyle(stage).top) || 0}`,
          end: () => `+=${wrap.offsetHeight - stage.offsetHeight}`,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const s = Math.min(n - 1, self.progress * total);
            panels.forEach((panel, i) => {
              panel.style.visibility =
                Math.abs(s - i) < 1.02 ? "visible" : "hidden";
            });
            const current = Math.round(s);
            if (counterRef.current) {
              counterRef.current.textContent = String(current + 1).padStart(
                2,
                "0",
              );
            }
            if (hintRef.current) {
              hintRef.current.style.opacity = s < 0.05 ? "1" : "0";
            }
            if (current !== activeRef.current) {
              activeRef.current = current;
              setActive(current);
            }
          },
        },
      });

      panels.forEach((panel, i) => {
        const ghost = panel.querySelector(".ghost-numeral");
        const inner = panel.querySelector(".panel-inner");
        const title = panel.querySelector(".panel-title");
        const rows = panel.querySelectorAll(".metric-row");
        // The window this panel spends crossing the stage: it enters
        // during transition i-1 and leaves during transition i. The
        // first panel starts on stage; the last rests through dwell.
        const enterAt = Math.max(0, i - 1);
        const leaveAt = Math.min(i, n - 2);
        const spanStart = i === 0 ? 0 : enterAt;
        const spanEnd = i === n - 1 ? total : leaveAt + 1;

        if (i > 0) {
          tl.fromTo(
            panel,
            { xPercent: 100 },
            { xPercent: 0, duration: 1 },
            enterAt,
          );
        }
        if (i < n - 1) {
          tl.to(panel, { xPercent: -100, duration: 1 }, leaveAt);
        }

        // Parallax: the ghost numeral drifts against the travel, the
        // content lags slightly behind its panel — depth without
        // leaving the editorial grid.
        if (ghost) {
          tl.fromTo(
            ghost,
            { xPercent: 22 },
            { xPercent: -22, duration: spanEnd - spanStart },
            spanStart,
          );
        }
        if (inner) {
          tl.fromTo(
            inner,
            { xPercent: 3.5 },
            { xPercent: -3.5, duration: spanEnd - spanStart },
            spanStart,
          );
        }

        // Title words rise as the panel lands; metric rows cascade
        // after them. The first panel is already on stage, so its
        // title plays over the opening scroll instead of on load.
        if (title) {
          // No word mask here: the title's 1.02 line-height is too
          // tight and a mask would clip descenders. Words fade-rise.
          const split = SplitText.create(title, { type: "words" });
          splits.push(split);
          if (i === 0) {
            // Already on stage when the section arrives — play once
            // as it enters, never leave the first title waiting on
            // scroll progress.
            gsap.from(split.words, {
              y: 28,
              opacity: 0,
              duration: 0.7,
              stagger: 0.04,
              ease: "power3.out",
              scrollTrigger: { trigger: wrap, start: "top 78%", once: true },
            });
          } else {
            tl.from(
              split.words,
              {
                y: 28,
                opacity: 0,
                duration: 0.45,
                stagger: 0.035,
                ease: "power2.out",
              },
              enterAt + 0.18,
            );
          }
        }
        if (rows.length > 0 && i > 0) {
          tl.from(
            rows,
            {
              opacity: 0,
              x: 18,
              duration: 0.4,
              stagger: 0.07,
              ease: "power2.out",
            },
            enterAt + 0.42,
          );
        }
      });

      // Progress hairline completes exactly as the last panel lands,
      // before the dwell.
      if (fillRef.current) {
        tl.fromTo(
          fillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: n - 1 },
          0,
        );
      }
      // Hold the timeline open through the dwell.
      tl.to({}, { duration: DWELL }, n - 1);
    }, wrap);

    return () => {
      splits.forEach((split) => split.revert());
      ctx.revert();
    };
  }, [showcase, n]);

  const panel = (p: Project, i: number) => (
    <>
      {/* Ghost numeral — the panel's place in the showcase. */}
      <span
        aria-hidden
        className="ghost-numeral pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 select-none font-display text-[9rem] font-semibold leading-none text-hairline/50 sm:block lg:text-[12rem]"
      >
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="panel-inner relative">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          <span>
            Featured {i + 1} of {n} — Project Nº {(indexOf.get(p.id) ?? 0) + 1}
          </span>
          <span>
            {p.language ?? "—"} · {formatDate(p.updated)}
          </span>
        </div>

        {/* The title size is tied to the viewport height (svh) so the
            whole panel — title, text, metrics, links — always fits the
            stage without anything needing to scroll inside it. */}
        <h3 className="panel-title mt-5 max-w-4xl font-display text-[clamp(2.1rem,5.2svh+1rem,3.75rem)] font-semibold leading-[1.02]">
          {p.displayTitle}
        </h3>
        <p className="mt-3 max-w-2xl text-base text-ink-soft sm:text-lg">
          {p.tagline}
        </p>
        <p className="mt-4 line-clamp-4 max-w-2xl leading-relaxed text-ink-soft">
          {p.description}
        </p>

        {p.metrics.length > 0 && (
          <dl className="mt-5 max-w-2xl border-t border-hairline">
            {/* Three rows max on the stage — the full metric set lives
                on the case study. Keeps every panel the same height. */}
            {p.metrics.slice(0, 3).map((m) => (
              <div
                key={m.label}
                className="metric-row flex items-baseline justify-between gap-3 border-b border-hairline py-1.5"
              >
                <dt className="min-w-0 text-xs text-muted">{m.label}</dt>
                <dd className="text-right font-mono text-sm font-semibold">
                  {m.value}{" "}
                  <span className="font-sans text-[10px] font-normal text-muted">
                    ({m.source})
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {p.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li
                key={s}
                className="border border-hairline px-2 py-0.5 font-mono text-[11px] text-ink-soft"
              >
                {s}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href={`/projects/${p.id}`}
            className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Read the case study
          </Link>
          {p.liveDemo && (
            <a
              href={p.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-accent underline underline-offset-2"
            >
              Live demo
            </a>
          )}
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-accent underline underline-offset-2"
          >
            GitHub repo
          </a>
          {admin && (
            <span className="flex gap-2">
              <button
                type="button"
                onClick={() => onEditProject(p)}
                className="border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft hover:border-ink"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onRemoveProject(p)}
                className="border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft hover:border-ink"
              >
                Remove
              </button>
            </span>
          )}
        </div>
      </div>
    </>
  );

  // Static stack — reduced motion, a single project, or pre-hydration.
  if (!showcase) {
    return (
      <div className="mt-6 grid grid-cols-1 gap-5">
        {projects.map((p, i) => (
          <article
            key={p.id}
            className="relative overflow-hidden border border-hairline bg-paper px-6 py-8 sm:px-10"
          >
            {panel(p, i)}
          </article>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="relative"
      style={{ height: `calc(${n} * 100svh + 40svh)` }}
    >
      {/* The stage pins below the sticky masthead (two rows on phones,
          one from sm up — the same heights the anchor scroll-margin
          uses), so the panels never slide underneath it. */}
      <div
        ref={stageRef}
        className="sticky top-28 flex h-[calc(100svh-7rem)] flex-col justify-center overflow-hidden sm:top-[4.5rem] sm:h-[calc(100svh-4.5rem)]"
      >
        <div className="relative h-full max-h-[820px] w-full">
          {projects.map((p, i) => (
            <article
              key={p.id}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              aria-hidden={active !== i}
              style={{
                transform: `translate3d(${i === 0 ? 0 : 100}%, 0, 0)`,
                visibility: i === 0 ? "visible" : "hidden",
                pointerEvents: active === i ? "auto" : "none",
              }}
              className="absolute inset-0 flex flex-col justify-center overflow-hidden border border-hairline bg-paper px-6 py-8 sm:px-10"
            >
              {panel(p, i)}
            </article>
          ))}
        </div>

        {/* Progress — counter, hairline track, and the scroll hint. */}
        <div className="mt-5 flex items-center gap-4">
          <p className="font-mono text-xs text-ink-soft" aria-live="polite">
            <span ref={counterRef}>01</span> / {String(n).padStart(2, "0")}
          </p>
          <div className="h-px flex-1 bg-hairline">
            <div
              ref={fillRef}
              className="h-full origin-left bg-accent"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p
            ref={hintRef}
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-opacity duration-300"
          >
            Keep scrolling ↓
          </p>
        </div>
      </div>
    </div>
  );
}
