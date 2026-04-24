"use client";

import { useEffect, useRef } from "react";
import { trustMetrics } from "@/data/site";
import { getGsap } from "@/lib/gsap";

function parseMetric(value: string) {
  const numeric = Number(value.replace(/[^0-9.]/g, ""));
  const prefix = value.startsWith("$") ? "$" : "";
  const suffix = value.replace(/[$0-9.]/g, "");
  const decimals = value.includes(".") ? (value.split(".")[1]?.replace(/[^0-9]/g, "").length ?? 0) : 0;

  return { decimals, numeric, prefix, suffix };
}

export function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const section = ref.current;
      if (!section) {
        return;
      }

      Array.from(section.querySelectorAll<HTMLElement>("[data-counter]")).forEach((target) => {
        const end = Number(target.dataset.value ?? 0);
        const decimals = Number(target.dataset.decimals ?? 0);
        const prefix = target.dataset.prefix ?? "";
        const suffix = target.dataset.suffix ?? "";
        const counter = { value: 0 };

        gsap.to(counter, {
          value: end,
          duration: 1.4,
          ease: "power3.out",
          onUpdate: () => {
            target.textContent = `${prefix}${counter.value.toFixed(decimals)}${suffix}`;
          },
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid border-y border-white/10 bg-[#071120] md:grid-cols-4">
      {trustMetrics.map((metric) => {
        const parsed = parseMetric(metric.value);

        return (
        <div key={metric.label} className="border-white/10 px-5 py-8 md:border-r">
          <p
            data-counter
            data-value={parsed.numeric}
            data-prefix={parsed.prefix}
            data-suffix={parsed.suffix}
            data-decimals={parsed.decimals}
            className="font-serif text-4xl text-white"
          >
            {metric.value}
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#AAB3C2]">{metric.label}</p>
        </div>
        );
      })}
    </div>
  );
}
