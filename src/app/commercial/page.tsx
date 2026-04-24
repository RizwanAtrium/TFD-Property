import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { ImageWithSkeleton } from "@/components/ImageWithSkeleton";
import { LeadForm } from "@/components/LeadForm";
import { MarketChart } from "@/components/MarketChart";
import { SplitText } from "@/components/SplitText";
import { commercialProperties } from "@/data/site";

export default function CommercialPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Commercial advisory</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Commercial properties</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Office, retail, and warehouse assets with sqft-based pricing, zoning context, and investor-grade positioning.
          </p>
        </div>
      </section>
      <AnimatedSection animations={["tilt", "stagger", "imageMask", "parallax"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-3 lg:px-8">
          {commercialProperties.map((item) => (
            <article key={item.id} data-animate-card data-tilt-card className="group transform-gpu border border-white/10 bg-white/[0.035] p-4">
              <div data-parallax>
                <ImageWithSkeleton src={item.image} alt={item.title} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <div className="pt-5">
                <p className="text-sm uppercase tracking-[0.22em] text-[#C9A84C]">{item.category}</p>
                <h2 className="mt-3 font-serif text-3xl text-white">{item.title}</h2>
                <div className="mt-5 grid gap-2 text-sm text-white/65">
                  <span>{item.sqft}</span>
                  <span>{item.price}</span>
                  <span>{item.zoning}</span>
                </div>
                <button className="btn-ghost mt-5 w-full justify-center">
                  <ArrowUpRight size={17} />
                  Request memorandum
                </button>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-[#071120]" animations={["split", "stagger", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_420px] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Yield snapshots</p>
            <SplitText className="mt-4 max-w-3xl font-serif text-5xl text-white">
              Capital markets view by region
            </SplitText>
            <div className="mt-8">
              <MarketChart variant="bar" />
            </div>
          </div>
          <LeadForm source="commercial" title="Commercial inquiry" submitLabel="Request analysis" />
        </div>
      </AnimatedSection>
      <CTASection title="Underwrite your next commercial move." text="Share target yield, lot size, and holding period for a focused acquisition map." />
    </>
  );
}
