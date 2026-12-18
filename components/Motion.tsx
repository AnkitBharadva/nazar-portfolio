"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

/**
 * Editorial Motion (Dec 18, 2026) — the site's motion layer.
 *
 * Lenis gives the page a subtle glide; GSAP + ScrollTrigger handle
 * reveals, rule draws, count-ups and SplitText headings; magnetic
 * buttons and cursor-following nazar pupils are the micro-interactions.
 *
 * Rules this file lives by:
 * - Nothing is hidden in CSS. Initial states are set by GSAP only, so
 *   with JS off (or if anything here fails) the page is fully visible.
 * - prefers-reduced-motion turns the whole layer off — native scroll,
 *   no reveals, no magnetism.
 * - The admin (/nazar) and the resume PDF page (/resume, an iframe)
 *   never get smooth scroll or animation.
 * - Transforms are cleared after reveals so CSS hover states own the
 *   element again.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/nazar") || pathname.startsWith("/resume")) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    // --- Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger
    // and the scroll position never disagree. Very light damping: a
    // glide, not a swim.
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Same-page anchors glide through Lenis (landing below the sticky
    // masthead); everything else keeps its native behaviour.
    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"], a[href^="/#"]',
      );
      if (!anchor) return;
      const hash = anchor.getAttribute("href")?.split("#")[1];
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.15 });
      history.replaceState(null, "", `#${hash}`);
    };
    document.addEventListener("click", onAnchorClick);

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      // --- SplitText headings: words rise out of a mask. "load" plays
      // immediately (the hero tagline); "scroll" waits for the heading
      // to enter. The original text stays in the DOM for readers and
      // search; SplitText only wraps it.
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", mask: "words" });
        splits.push(split);
        const mode = el.dataset.split;
        gsap.from(split.words, {
          yPercent: 115,
          duration: 0.85,
          stagger: 0.045,
          ease: "power3.out",
          delay: mode === "load" ? 0.25 : 0,
          scrollTrigger:
            mode === "load"
              ? undefined
              : { trigger: el, start: "top 88%", once: true },
        });
      });

      // --- Reveals: rise + fade, once, with an optional per-element
      // delay (data-delay, ms) so grids cascade.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: Number(el.dataset.delay ?? 0) / 1000,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      // --- Hairline rules draw themselves left to right.
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
            transformOrigin: "left center",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });

      // --- Count-ups: only the verified numbers already printed on
      // the page, counted to exactly the value shown. Prefix, suffix,
      // decimals and thousands separators are preserved.
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const text = el.textContent?.trim() ?? "";
        const match = text.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
        if (!match) return;
        const [, prefix, raw, suffix] = match;
        const target = Number(raw.replace(/,/g, ""));
        const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent =
              prefix +
              state.value.toLocaleString("en-IN", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              }) +
              suffix;
          },
          onComplete: () => {
            el.textContent = text;
          },
        });
      });
    });

    // --- Micro-interactions, fine pointers only.
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    if (finePointer) {
      // Magnetic buttons: pull a few px toward the cursor, elastic back.
      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
        const move = (event: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          xTo(gsap.utils.clamp(-6, 6, (event.clientX - (rect.left + rect.width / 2)) * 0.22));
          yTo(gsap.utils.clamp(-4, 4, (event.clientY - (rect.top + rect.height / 2)) * 0.22));
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });

      // Nazar pupils follow the cursor — only the prominent eyes
      // (masthead, hero battu, footer), never the sealed-card veils.
      const pupils = gsap.utils.toArray<SVGGElement>(
        "[data-eye-follow] .eye-pupil",
      );
      if (pupils.length > 0) {
        const setters = pupils.map((pupil) => ({
          pupil,
          xTo: gsap.quickTo(pupil, "x", { duration: 0.45, ease: "power3.out" }),
          yTo: gsap.quickTo(pupil, "y", { duration: 0.45, ease: "power3.out" }),
        }));
        const move = (event: MouseEvent) => {
          setters.forEach(({ pupil, xTo, yTo }) => {
            const rect = pupil.getBoundingClientRect();
            const dx = event.clientX - (rect.left + rect.width / 2);
            const dy = event.clientY - (rect.top + rect.height / 2);
            const dist = Math.hypot(dx, dy) || 1;
            const reach = Math.min(3.2, dist / 90);
            xTo((dx / dist) * reach);
            yTo((dy / dist) * reach);
          });
        };
        window.addEventListener("mousemove", move, { passive: true });
        cleanups.push(() => window.removeEventListener("mousemove", move));
      }
    }

    // Fonts and images settle after mount; re-measure trigger points.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refresh);
      document.removeEventListener("click", onAnchorClick);
      cleanups.forEach((fn) => fn());
      splits.forEach((split) => split.revert());
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
