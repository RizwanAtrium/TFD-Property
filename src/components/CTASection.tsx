"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Calendar } from "lucide-react";
import { getGsap } from "@/lib/gsap";

type CTASectionProps = {
  title: string;
  text: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CTASection({
  title,
  text,
  primaryHref = "/contact",
  primaryLabel = "Book private consultation",
  secondaryHref = "/listings",
  secondaryLabel = "Explore properties",
}: CTASectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const section = ref.current;
      if (!section) {
        return;
      }

      const revealItems = Array.from(section.querySelectorAll<HTMLElement>("[data-cta-reveal]"));
      const glow = section.querySelector<HTMLElement>("[data-cta-glow]");
      if (revealItems.length === 0 || !glow) {
        return;
      }

      gsap.fromTo(
        revealItems,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        },
      );
      gsap.fromTo(
        glow,
        { opacity: 0.15, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-white/10 bg-[#0A1628] px-5 py-20 lg:px-8">
      <div data-cta-glow className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(201,168,76,.2),transparent_32%),radial-gradient(circle_at_80%_50%,rgba(255,255,255,.08),transparent_28%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div data-cta-reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Private advisory</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl text-white md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#AAB3C2]">{text}</p>
        </div>
        <div data-cta-reveal className="flex flex-col gap-3 sm:flex-row">
          <Link href={primaryHref} className="btn-gold">
            <Calendar size={18} />
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn-ghost">
            <ArrowUpRight size={18} />
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
