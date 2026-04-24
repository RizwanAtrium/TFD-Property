import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { DevelopmentCard } from "@/components/DevelopmentCard";
import { LeadForm } from "@/components/LeadForm";
import { SplitText } from "@/components/SplitText";
import { developments } from "@/data/site";

export default function NewDevelopmentsPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Pre-launch access</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">New developments</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Priority allocations, release countdowns, and phase-by-phase availability for premium project launches.
          </p>
        </div>
      </section>
      <AnimatedSection className="py-14 md:py-16" animations={["horizontal", "stagger", "imageMask", "tilt"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="horizontal-viewport">
            <div data-horizontal-track className="horizontal-track">
              {developments.map((development) => (
                <div key={development.id} className="horizontal-card-wide">
                  <DevelopmentCard development={development} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-[#071120]" animations={["pinned", "timeline", "split", "stagger", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_420px] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Release timeline</p>
            <SplitText className="mt-4 max-w-3xl font-serif text-5xl text-white">
              From private preview to handover
            </SplitText>
            <div className="relative mt-10 grid gap-4 pl-5">
              <div data-timeline-line className="absolute bottom-4 left-0 top-4 w-px bg-[#C9A84C]" />
              {["Founder allocation", "Public launch", "Construction milestone", "Final handover"].map((step, index) => (
                <div key={step} data-timeline-step data-pin-step className="flex gap-4 border border-white/10 bg-white/[0.035] p-5">
                  <span className="grid size-10 shrink-0 place-items-center bg-[#C9A84C] text-[#071120]">{index + 1}</span>
                  <div>
                    <p className="text-white">{step}</p>
                    <p className="mt-1 text-sm text-[#AAB3C2]">Availability, pricing, and payment plans update at each phase.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <LeadForm endpoint="/api/consultation" source="new-developments" title="Register interest" submitLabel="Join priority list" />
        </div>
      </AnimatedSection>
      <CTASection title="Secure the right unit before public release." text="TFD tracks allocations, developer incentives, and exit assumptions for private clients." />
    </>
  );
}
