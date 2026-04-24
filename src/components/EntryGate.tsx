"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";

export function EntryGate() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [completedPath, setCompletedPath] = useState<string | null>(null);
  const visible = completedPath !== pathname;

  useEffect(() => {
    if (!visible) {
      return;
    }

    const root = rootRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!root) {
      return;
    }

    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => setCompletedPath(pathname));
      return () => window.cancelAnimationFrame(frame);
    }

    const previousOverflow = document.body.dataset.entryGatePreviousOverflow ?? document.body.style.overflow;
    const previousOverscroll =
      document.documentElement.dataset.entryGatePreviousOverscroll ?? document.documentElement.style.overscrollBehavior;
    let active = true;
    let completed = false;
    let revertContext: (() => void) | undefined;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    document.documentElement.classList.add("entry-gate-running");

    const frame = window.requestAnimationFrame(() => {
      const { gsap } = getGsap();
      const page = document.querySelector<HTMLElement>("[data-entry-content]");
      const compact =
        window.matchMedia("(max-width: 767px)").matches ||
        navigator.hardwareConcurrency <= 4 ||
        Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

      const restore = () => {
        document.body.style.overflow = previousOverflow;
        document.documentElement.style.overscrollBehavior = previousOverscroll;
        delete document.body.dataset.entryGatePreviousOverflow;
        delete document.documentElement.dataset.entryGatePreviousOverscroll;
        document.documentElement.classList.remove("entry-gate-running");
      };

      const ctx = gsap.context(() => {
        if (page) {
          gsap.set(page, { autoAlpha: 0, scale: 1.035, filter: "blur(8px)", transformOrigin: "center top" });
        }

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            completed = true;
            restore();
            if (active) {
              setCompletedPath(pathname);
            }
          },
        });

        timeline
          .fromTo(
            "[data-entry-mark]",
            { autoAlpha: 0, y: 18, scale: 0.94, filter: "blur(10px)" },
            { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.55 },
          )
          .fromTo(
            "[data-entry-brand]",
            { autoAlpha: 0, y: 16, filter: "blur(8px)" },
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.5 },
            0.12,
          )
          .fromTo("[data-entry-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.72, ease: "expo.out" }, 0.38)
          .fromTo("[data-entry-glow]", { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 1, duration: 0.75, ease: "expo.out" }, 0.52)
          .to("[data-entry-copy]", { autoAlpha: 0, y: -16, filter: "blur(8px)", duration: 0.32 }, 1.12)
          .to("[data-entry-panel-left]", { xPercent: -101, duration: 0.78, ease: "expo.inOut" }, 1.24)
          .to("[data-entry-panel-right]", { xPercent: 101, duration: 0.78, ease: "expo.inOut" }, 1.24)
          .to(root, { autoAlpha: 0, duration: 0.28, ease: "power2.out" }, 1.88);

        if (page) {
          timeline.to(page, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.95, ease: "expo.out" }, 1.18);
        }

        if (compact) {
          timeline.timeScale(1.28);
        }
      }, root);

      revertContext = () => {
        if (!completed) {
          ctx.revert();
        }
        restore();
      };
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      revertContext?.();
    };
  }, [pathname, visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      aria-label="TFD Properties entry animation"
      aria-live="polite"
      className="entry-gate-root fixed inset-0 z-[9999] overflow-hidden text-white"
    >
      <div data-entry-panel-left className="absolute inset-y-0 left-0 w-1/2 bg-[#0A1628]" />
      <div data-entry-panel-right className="absolute inset-y-0 right-0 w-1/2 bg-[#0A1628]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.16),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_45%)]" />
      <div data-entry-copy className="relative z-10 grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <div
            data-entry-mark
            className="mx-auto grid size-16 place-items-center border border-[#C9A84C]/70 bg-[#C9A84C]/10 text-sm font-semibold tracking-[0.2em] text-[#C9A84C] shadow-[0_0_42px_rgba(201,168,76,0.18)]"
          >
            TFD
          </div>
          <p data-entry-brand className="mt-5 font-serif text-4xl text-white md:text-5xl">
            TFD Properties
          </p>
          <div className="relative mx-auto mt-6 h-px w-64 overflow-hidden bg-white/10">
            <div data-entry-line className="h-full origin-left bg-[#C9A84C]" />
            <div data-entry-glow className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white to-transparent opacity-70 blur-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
