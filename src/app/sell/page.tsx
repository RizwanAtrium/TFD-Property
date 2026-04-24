import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { SplitText } from "@/components/SplitText";
import { StatsBand } from "@/components/StatsBand";
import { ValuationForm } from "@/components/ValuationForm";
import { testimonials } from "@/data/site";

export default function SellPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_430px] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Seller advisory</p>
            <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Sell your property</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
              Launch with discretion, precise pricing, editorial assets, and qualified buyer pathways.
            </p>
          </div>
          <div data-animate-card>
            <ValuationForm />
          </div>
        </div>
      </section>
      <StatsBand />
      <AnimatedSection animations={["pinned", "timeline", "split", "stagger", "background"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Process</p>
          <SplitText className="mt-4 max-w-3xl font-serif text-5xl text-white">
            A premium sale without public market noise
          </SplitText>
          <div className="relative mt-10 grid gap-4 pl-5 md:grid-cols-4 md:pl-0">
            <div data-timeline-line className="absolute bottom-4 left-0 top-4 w-px bg-[#C9A84C]" />
            {["Valuation", "Positioning", "Private launch", "Negotiation"].map((step, index) => (
              <div key={step} className="border border-white/10 bg-white/[0.035] p-6" data-gsap-reveal data-timeline-step data-pin-step>
                <span className="text-sm text-[#C9A84C]">0{index + 1}</span>
                <h3 className="mt-5 font-serif text-3xl text-white">{step}</h3>
                <p className="mt-3 text-sm leading-6 text-[#AAB3C2]">
                  Pricing, buyer targeting, and conversion assets are built around the asset&apos;s strongest story.
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-[#071120]" animations={["stagger", "carousel", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="border border-white/10 bg-white/[0.035] p-6">
              <p className="text-lg leading-8 text-white">&quot;{item.quote}&quot;</p>
              <p className="mt-6 text-[#C9A84C]">{item.name}</p>
              <p className="text-sm text-[#AAB3C2]">{item.role}</p>
            </blockquote>
          ))}
        </div>
      </AnimatedSection>
      <CTASection title="Prepare your property for qualified demand." text="TFD can build a private seller strategy, valuation range, and buyer sequence." />
    </>
  );
}
