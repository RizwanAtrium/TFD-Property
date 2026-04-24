"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Calendar, ShieldCheck } from "lucide-react";
import { heroImage } from "@/data/site";
import { getGsap } from "@/lib/gsap";
import { ImageWithSkeleton } from "./ImageWithSkeleton";
import { SearchBar } from "./SearchBar";
import { SplitText } from "./SplitText";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const hero = ref.current;
      if (!hero) {
        return;
      }

      const heroBg = hero.querySelector<HTMLElement>("[data-hero-bg]");
      const overlay = hero.querySelector<HTMLElement>("[data-hero-overlay]");
      const words = Array.from(hero.querySelectorAll<HTMLElement>("[data-split-word]"));
      const revealItems = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-reveal]"));
      if (!heroBg || !overlay || words.length === 0 || revealItems.length === 0) {
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(heroBg, { scale: 1.12 }, { scale: 1, duration: 2.2 })
        .fromTo(overlay, { opacity: 0.95 }, { opacity: 0.62, duration: 1.2 }, 0)
        .fromTo(words, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.035 }, 0.25)
        .fromTo(revealItems, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.08 }, 0.5);

      gsap.to(heroBg, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <div data-hero-bg className="absolute inset-0">
        <ImageWithSkeleton src={heroImage} alt="Luxury waterfront residence" priority aspect="h-full" sizes="100vw" className="h-full" />
      </div>
      <div data-hero-overlay className="absolute inset-0 bg-gradient-to-r from-[#06101f] via-[#06101f]/72 to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-10 pt-36 lg:px-8">
        <div className="max-w-5xl">
          <p data-hero-reveal className="mb-5 inline-flex items-center gap-2 border border-[#C9A84C]/40 bg-[#C9A84C]/10 px-3 py-2 text-sm uppercase tracking-[0.22em] text-[#FFFF]">
            <ShieldCheck size={16} />
            Private global property advisory
          </p>
          <SplitText as="h1" className="font-serif text-6xl leading-[0.95] text-white md:text-8xl lg:text-9xl">
            Find Your Dream Home
          </SplitText>
          <p data-hero-reveal className="mt-7 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Cinematic property discovery for high-net-worth buyers, overseas investors, luxury developers, and commercial capital.
          </p>
          <div data-hero-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/listings" className="btn-gold">
              <ArrowUpRight size={18} />
              Explore Properties
            </Link>
            <Link href="/contact" className="btn-ghost">
              <Calendar size={18} />
              Book Private Consultation
            </Link>
          </div>
        </div>
        <div data-hero-reveal className="mt-12 max-w-5xl">
          <SearchBar />
        </div>
      </div>
    </section>
  );
}
