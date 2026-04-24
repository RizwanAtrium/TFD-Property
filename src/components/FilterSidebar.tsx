"use client";

import { SlidersHorizontal } from "lucide-react";

type FilterSidebarProps = {
  budget: number;
  setBudget: (value: number) => void;
  type: string;
  setType: (value: string) => void;
  market: string;
  setMarket: (value: string) => void;
};

export function FilterSidebar({ budget, setBudget, type, setType, market, setMarket }: FilterSidebarProps) {
  return (
    <aside className="border border-white/10 bg-white/[0.035] p-5 backdrop-blur">
      <div className="flex items-center gap-3">
        <SlidersHorizontal size={18} className="text-[#C9A84C]" />
        <h2 className="font-serif text-2xl text-white">Filters</h2>
      </div>
      <div className="mt-7 grid gap-6">
        <label className="grid gap-3">
          <span className="text-sm text-white/70">Market</span>
          <select value={market} onChange={(event) => setMarket(event.target.value)} className="field-select border border-white/10 bg-[#071120] p-3">
            <option>All</option>
            <option>US</option>
            <option>UK</option>
            <option>GCC</option>
            <option>Germany</option>
          </select>
        </label>
        <label className="grid gap-3">
          <span className="text-sm text-white/70">Property type</span>
          <select value={type} onChange={(event) => setType(event.target.value)} className="field-select border border-white/10 bg-[#071120] p-3">
            <option>All</option>
            <option>Penthouse</option>
            <option>Villa</option>
            <option>Estate</option>
            <option>Townhouse</option>
          </select>
        </label>
        <label className="grid gap-3">
          <span className="flex justify-between text-sm text-white/70">
            <span>Budget ceiling</span>
            <span>${budget}M</span>
          </span>
          <input
            type="range"
            min="5"
            max="30"
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            className="accent-[#C9A84C]"
          />
        </label>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {["3+ beds", "4+ baths", "5,000+ sqft", "Private tour"].map((item) => (
            <label key={item} className="flex items-center gap-2 text-white/65">
              <input type="checkbox" className="accent-[#C9A84C]" />
              {item}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
