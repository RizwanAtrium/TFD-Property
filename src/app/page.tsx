import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { BuildingHover } from "@/components/BuildingHover";
import { CTASection } from "@/components/CTASection";
import { HomeHero } from "@/components/HomeHero";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyMap } from "@/components/PropertyMap";
import { SplitText } from "@/components/SplitText";
import { StatsBand } from "@/components/StatsBand";
import { marketSeries, properties, testimonials } from "@/data/site";

export default function Home() {
  return (
    <>
      <HomeHero />

      <StatsBand />

      <AnimatedSection animations={["horizontal", "stagger", "split", "imageMask"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div data-gsap-reveal>
              <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Featured residences</p>
              <SplitText className="mt-3 max-w-3xl font-serif text-5xl text-white md:text-6xl">
                Assets selected for privacy liquidity and architectural value
              </SplitText>
            </div>
            <Link href="/listings" className="btn-ghost" data-gsap-reveal>
              <ArrowUpRight size={18} />
              View all listings
            </Link>
          </div>
          <div className="horizontal-viewport">
            <div data-horizontal-track className="horizontal-track">
              {properties.map((property) => (
                <div key={property.id} className="horizontal-card">
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[#071120]" animations={["map", "split", "background", "stagger"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div data-gsap-reveal>
            <PropertyMap properties={properties} />
          </div>
          <div className="grid gap-6">
            <div className="border border-white/10 bg-white/[0.035] p-6" data-gsap-reveal>
              <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Market highlights</p>
              <SplitText className="mt-3 font-serif text-5xl text-white">
                Cross border intelligence before the shortlist
              </SplitText>
              <p className="mt-5 text-[#AAB3C2]">
                TFD combines prime residential signals, off-market mandates, yield snapshots, and relocation context into one private discovery flow.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {marketSeries.map((market) => (
                <div key={market.name} className="border border-white/10 bg-white/[0.03] p-5" data-gsap-reveal>
                  <p className="font-serif text-4xl text-white">+{market.value}%</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#AAB3C2]">{market.name} prime growth</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection animations={["parallax", "split", "stagger", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div data-parallax>
            <BuildingHover />
          </div>
          <div className="grid content-center gap-6">
            <div data-gsap-reveal>
              <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Scroll storytelling</p>
              <SplitText className="mt-3 font-serif text-5xl text-white md:text-6xl">
                Every listing feels like a private viewing
              </SplitText>
              <p className="mt-5 text-lg leading-8 text-[#AAB3C2]">
                Premium motion, responsive image loading, and guided CTAs create a polished path from discovery to inquiry.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {["Off-market access", "Developer allocation", "Commercial capital"].map((item) => (
                <div key={item} className="border border-white/10 bg-white/[0.035] p-5" data-gsap-reveal>
                  <p className="text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[#071120]" animations={["carousel", "stagger", "split"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 max-w-3xl" data-gsap-reveal>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Client proof</p>
            <SplitText className="mt-3 font-serif text-5xl text-white">
              Trusted by buyers who value discretion
            </SplitText>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="border border-white/10 bg-white/[0.035] p-6" data-gsap-reveal data-carousel-item>
                <p className="text-lg leading-8 text-white">&quot;{testimonial.quote}&quot;</p>
                <footer className="mt-6">
                  <p className="text-[#C9A84C]">{testimonial.name}</p>
                  <p className="text-sm text-[#AAB3C2]">{testimonial.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <CTASection
        title="Build a shortlist before the market sees it."
        text="Tell us your target market, hold period, and acquisition style. TFD will prepare a private discovery route."
      />
    </>
  );
}
