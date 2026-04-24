import { Download } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { ImageWithSkeleton } from "@/components/ImageWithSkeleton";
import { MarketChart } from "@/components/MarketChart";
import { SplitText } from "@/components/SplitText";
import { reports } from "@/data/site";

export default function MarketReportsPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Investor intelligence</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Market reports</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Quarterly pricing, yield, and absorption signals across the US, UK, GCC, and Germany.
          </p>
        </div>
      </section>
      <AnimatedSection className="py-14 md:py-16" animations={["horizontal", "stagger", "imageMask"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="horizontal-viewport">
            <div data-horizontal-track className="horizontal-track">
              {reports.map((report) => (
                <article key={report.id} data-animate-card className="horizontal-card-wide border border-white/10 bg-white/[0.035] p-4">
                  <ImageWithSkeleton src={report.image} alt={report.title} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 33vw, 100vw" />
                  <div className="pt-5">
                    <p className="text-sm uppercase tracking-[0.22em] text-[#C9A84C]">{report.quarter}</p>
                    <h2 className="mt-3 font-serif text-3xl text-white">{report.title}</h2>
                    <p className="mt-3 text-sm text-[#AAB3C2]">{report.market}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-2xl text-white">{report.growth}</span>
                      <button className="btn-gold">
                        <Download size={17} />
                        PDF
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
                </div>
      </AnimatedSection>
      <AnimatedSection className="bg-[#071120]" animations={["split", "stagger", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Area price charts</p>
            <SplitText className="mt-4 font-serif text-5xl text-white">
              Prime residential trend graph
            </SplitText>
            <p className="mt-5 text-[#AAB3C2]">Mocked data prepared for Recharts-driven market dashboards.</p>
          </div>
          <MarketChart />
        </div>
      </AnimatedSection>
      <CTASection title="Get the report behind the shortlist." text="Use TFD research to compare districts, yields, and acquisition timing." />
    </>
  );
}
