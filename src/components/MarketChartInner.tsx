"use client";

import { useEffect, useRef } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { marketSeries } from "@/data/site";
import { getGsap } from "@/lib/gsap";

export function MarketChartInner({ variant = "area" }: { variant?: "area" | "bar" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const chart = ref.current;
      if (!chart) {
        return;
      }

      const paths = Array.from(chart.querySelectorAll<SVGPathElement>("path.recharts-area-area, path.recharts-area-curve"));
      const bars = Array.from(chart.querySelectorAll<SVGPathElement>(".recharts-bar-rectangle path"));

      if (paths.length > 0) {
        gsap.fromTo(
          paths,
          { opacity: 0, scaleY: 0.2, transformOrigin: "bottom" },
          {
            opacity: 1,
            scaleY: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chart,
              start: "top 78%",
            },
          },
        );
      }

      if (bars.length > 0) {
        gsap.fromTo(
          bars,
          { scaleY: 0, transformOrigin: "bottom" },
          {
            scaleY: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chart,
              start: "top 78%",
            },
          },
        );
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="h-[340px] overflow-x-auto border border-white/10 bg-white/[0.035] p-4 backdrop-blur">
      <div className="min-w-[680px]">
        {variant === "area" ? (
          <AreaChart width={680} height={300} data={marketSeries}>
            <defs>
              <linearGradient id="goldArea" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#C9A84C" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#AAB3C2" tickLine={false} axisLine={false} />
            <YAxis stroke="#AAB3C2" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: "#071120", border: "1px solid rgba(255,255,255,.12)", color: "#fff" }} />
            <Area type="monotone" dataKey="value" stroke="#C9A84C" fill="url(#goldArea)" strokeWidth={2} />
          </AreaChart>
        ) : (
          <BarChart width={680} height={300} data={marketSeries}>
            <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#AAB3C2" tickLine={false} axisLine={false} />
            <YAxis stroke="#AAB3C2" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: "#071120", border: "1px solid rgba(255,255,255,.12)", color: "#fff" }} />
            <Bar dataKey="yield" fill="#C9A84C" radius={[2, 2, 0, 0]} />
          </BarChart>
        )}
      </div>
    </div>
  );
}
