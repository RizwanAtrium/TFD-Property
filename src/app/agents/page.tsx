import { AgentCard } from "@/components/AgentCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { SplitText } from "@/components/SplitText";
import { agents } from "@/data/site";

export default function AgentsPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Private client team</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Agent profiles</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Regional experts for prime residential, off-market acquisition, new development, and commercial mandates.
          </p>
        </div>
      </section>
      <AnimatedSection animations={["stagger", "tilt", "split", "background"]}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 max-w-3xl" data-gsap-reveal>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Advisor reviews</p>
            <SplitText className="mt-3 font-serif text-5xl text-white">
              Specialist profiles with proven private client reviews
            </SplitText>
          </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
        </div>
      </AnimatedSection>
      <CTASection title="Match with the right market advisor." text="Tell us where you are buying or selling and we will assign a regional specialist." />
    </>
  );
}
