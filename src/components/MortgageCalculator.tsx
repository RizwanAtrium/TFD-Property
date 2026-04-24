"use client";

import { Calculator } from "lucide-react";
import { useMemo, useState } from "react";
import type { Property } from "@/data/site";
import { formatCurrency } from "@/lib/utils";

export function MortgageCalculator({ properties }: { properties: Property[] }) {
  const [budget, setBudget] = useState(8_000_000);
  const [downPayment, setDownPayment] = useState(25);
  const [rate, setRate] = useState(5.6);

  const monthly = useMemo(() => {
    const principal = budget * (1 - downPayment / 100);
    const monthlyRate = rate / 100 / 12;
    const months = 30 * 12;
    return (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  }, [budget, downPayment, rate]);

  const recommended = properties
    .filter((property) => property.price <= budget * 1.15)
    .slice(0, 3);

  return (
    <div className="grid gap-6 border border-white/10 bg-white/[0.035] p-5 backdrop-blur lg:grid-cols-[1fr_.8fr]">
      <div>
        <div className="flex items-center gap-3">
          <Calculator size={20} className="text-[#C9A84C]" />
          <h3 className="font-serif text-3xl text-white">Affordability slider</h3>
        </div>
        <div className="mt-7 grid gap-6">
          <label className="grid gap-3">
            <span className="flex justify-between text-sm text-white/70">
              <span>Target budget</span>
              <span>{formatCurrency(budget)}</span>
            </span>
            <input type="range" min="2000000" max="30000000" step="250000" value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="accent-[#C9A84C]" />
          </label>
          <label className="grid gap-3">
            <span className="flex justify-between text-sm text-white/70">
              <span>Down payment</span>
              <span>{downPayment}%</span>
            </span>
            <input type="range" min="10" max="60" value={downPayment} onChange={(event) => setDownPayment(Number(event.target.value))} className="accent-[#C9A84C]" />
          </label>
          <label className="grid gap-3">
            <span className="flex justify-between text-sm text-white/70">
              <span>Rate estimate</span>
              <span>{rate.toFixed(1)}%</span>
            </span>
            <input type="range" min="3.5" max="8.5" step="0.1" value={rate} onChange={(event) => setRate(Number(event.target.value))} className="accent-[#C9A84C]" />
          </label>
        </div>
      </div>
      <div className="border border-[#C9A84C]/30 bg-[#071120]/80 p-5">
        <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Estimated monthly</p>
        <p className="mt-3 font-serif text-5xl text-white">{formatCurrency(monthly)}</p>
        <div className="mt-8 grid gap-3">
          {recommended.map((property) => (
            <div key={property.id} className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
              <span className="text-white/75">{property.title}</span>
              <span className="text-[#C9A84C]">{property.priceLabel}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-6 text-white/45">
          Placeholder estimate only. Final lending terms require advisor and bank review.
        </p>
      </div>
    </div>
  );
}
