"use client";

import dynamic from "next/dynamic";

const MarketChartInner = dynamic(
  () => import("./MarketChartInner").then((mod) => mod.MarketChartInner),
  {
    ssr: false,
    loading: () => <div className="h-[340px] border border-white/10 bg-white/[0.035] p-4 shimmer" />,
  },
);

export function MarketChart({ variant = "area" }: { variant?: "area" | "bar" }) {
  return <MarketChartInner variant={variant} />;
}
