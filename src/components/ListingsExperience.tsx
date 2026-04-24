"use client";

import { Activity, Grid2X2, Map } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Property } from "@/data/site";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { FilterSidebar } from "./FilterSidebar";
import { PropertyCard } from "./PropertyCard";
import { PropertyMap } from "./PropertyMap";

export function ListingsExperience({ properties }: { properties: Property[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"grid" | "map">("grid");
  const [budget, setBudget] = useState(30);
  const [type, setType] = useState("All");
  const [market, setMarket] = useState("All");

  const filtered = useMemo(
    () =>
      properties.filter((property) => {
        const matchesBudget = property.price <= budget * 1_000_000 || budget === 30;
        const matchesType = type === "All" || property.type === type;
        const matchesMarket = market === "All" || property.market === market;
        return matchesBudget && matchesType && matchesMarket;
      }),
    [budget, market, properties, type],
  );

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

      const filter = section.querySelector<HTMLElement>("[data-sticky-filter]");
      const toolbar = section.querySelector<HTMLElement>("[data-listings-toolbar]");
      if (!filter || !toolbar) {
        return;
      }

      gsap.fromTo(
        filter,
        { autoAlpha: 0, x: -28 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
          },
        },
      );
      gsap.fromTo(
        toolbar,
        { autoAlpha: 0, y: -18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-[300px_1fr] lg:px-8">
      <div data-sticky-filter className="lg:sticky lg:top-24 lg:self-start">
        <FilterSidebar budget={budget} setBudget={setBudget} type={type} setType={setType} market={market} setMarket={setMarket} />
      </div>
      <div>
        <div data-listings-toolbar className="mb-6 flex flex-col gap-4 border border-white/10 bg-white/[0.035] p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-[#C9A84C]">{filtered.length} private matches</p>
            <h2 className="font-serif text-3xl text-white">Curated global inventory</h2>
          </div>
          <div className="flex border border-white/10 bg-[#071120] p-1">
            <button onClick={() => setView("grid")} className={cn("inline-flex items-center gap-2 px-4 py-3 text-sm text-white/70", view === "grid" && "bg-[#C9A84C] text-[#071120]")}>
              <Grid2X2 size={16} />
              Grid
            </button>
            <button onClick={() => setView("map")} className={cn("inline-flex items-center gap-2 px-4 py-3 text-sm text-white/70", view === "map" && "bg-[#C9A84C] text-[#071120]")}>
              <Map size={16} />
              Map
            </button>
          </div>
        </div>
        {view === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <PropertyMap properties={filtered} className="min-h-[680px]" title="Live property map" />
        )}
        <div className="mt-8 flex items-center gap-3 border border-white/10 bg-white/[0.03] p-5 text-sm text-white/65">
          <Activity size={18} className="text-[#C9A84C]" />
          More listings load as your advisory team qualifies budget, timing, and preferred ownership structure.
        </div>
      </div>
    </div>
  );
}
