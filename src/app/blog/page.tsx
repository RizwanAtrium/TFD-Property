import { Search } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { ImageWithSkeleton } from "@/components/ImageWithSkeleton";
import { SplitText } from "@/components/SplitText";
import { blogs } from "@/data/site";

export default function BlogPage() {
  const featured = blogs[0];

  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Journal</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Blog and news</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Real estate tips, buying guides, and market updates for cross-border luxury decisions.
          </p>
          <label className="mt-8 flex max-w-xl items-center gap-3 border border-white/10 bg-white/[0.04] px-4 py-3">
            <Search size={18} className="text-[#C9A84C]" />
            <input placeholder="Search market guides" className="w-full bg-transparent text-white outline-none placeholder:text-white/40" />
          </label>
        </div>
      </section>
      <AnimatedSection animations={["stagger", "imageMask", "split", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <article data-animate-card className="border border-white/10 bg-white/[0.035] p-4">
            <ImageWithSkeleton src={featured.image} alt={featured.title} aspect="aspect-[16/9]" priority sizes="(min-width: 1024px) 60vw, 100vw" />
            <div className="pt-6">
              <p className="text-sm uppercase tracking-[0.22em] text-[#C9A84C]">Featured article</p>
              <SplitText className="mt-3 font-serif text-4xl text-white">{featured.title}</SplitText>
              <p className="mt-4 text-[#AAB3C2]">{featured.excerpt}</p>
            </div>
          </article>
          <div className="grid gap-4">
            {blogs.slice(1).map((post) => (
              <article key={post.id} data-animate-card className="grid gap-4 border border-white/10 bg-white/[0.035] p-4 sm:grid-cols-[160px_1fr]">
                <ImageWithSkeleton src={post.image} alt={post.title} aspect="aspect-square" sizes="160px" />
                <div>
                  <p className="text-sm text-[#C9A84C]">{post.category}</p>
                  <h3 className="mt-2 font-serif text-2xl text-white">{post.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#AAB3C2]">{post.excerpt}</p>
                  <p className="mt-3 text-xs text-white/45">{post.readTime}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>
      <CTASection title="Turn market reading into a property brief." text="Share the guide you are reading and we will build a shortlist around that thesis." />
    </>
  );
}
