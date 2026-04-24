"use client";

import { Home, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { formatCurrency } from "@/lib/utils";

export function ValuationForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const form = ref.current;
      if (!form) {
        return;
      }

      gsap.fromTo(
        form,
        { autoAlpha: 0, y: 30, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: form,
            start: "top 82%",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  async function submit(formData: FormData) {
    setLoading(true);
    const sqft = Number(formData.get("sqft") || 0);
    const market = String(formData.get("market") || "GCC");
    const multiplier = market === "GCC" ? 1450 : market === "UK" ? 1850 : market === "US" ? 1650 : 1150;
    const response = await fetch("/api/valuation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    });
    await response.json();
    setEstimate(Math.max(1_250_000, sqft * multiplier));
    setLoading(false);
  }

  return (
    <form ref={ref} action={submit} className="border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
      <div className="flex items-center gap-3">
        <Home size={20} className="text-[#C9A84C]" />
        <h2 className="font-serif text-3xl text-white">Instant valuation</h2>
      </div>
      <div className="mt-6 grid gap-3">
        <input required name="address" placeholder="Property address" className="form-input" />
        <select name="market" className="form-input">
          <option>GCC</option>
          <option>UK</option>
          <option>US</option>
          <option>Germany</option>
        </select>
        <input required name="sqft" type="number" min="500" placeholder="Interior sqft" className="form-input" />
        <input name="email" type="email" placeholder="Email for full valuation" className="form-input" />
      </div>
      <button type="submit" disabled={loading} className="btn-gold mt-5 w-full justify-center disabled:opacity-60">
        <Sparkles size={17} />
        {loading ? "Calculating..." : "Estimate value"}
      </button>
      {estimate ? (
        <div className="mt-5 border border-[#C9A84C]/30 bg-[#071120] p-4">
          <p className="text-sm text-white/60">Indicative range</p>
          <p className="mt-2 font-serif text-4xl text-white">{formatCurrency(estimate)}</p>
          <p className="mt-2 text-xs text-white/45">Mock valuation logic. Advisor review required.</p>
        </div>
      ) : null}
    </form>
  );
}
