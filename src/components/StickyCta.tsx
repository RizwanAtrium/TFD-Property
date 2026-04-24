"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { getGsap } from "@/lib/gsap";

type StickyCtaProps = {
  label: string;
  href?: string;
  secondaryLabel?: string;
};

export function StickyCta({ label, href = "/contact", secondaryLabel = "Private advisor" }: StickyCtaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const bar = ref.current;
      if (!bar) {
        return;
      }

      gsap.fromTo(
        bar,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: document.body,
            start: "top -420",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 border border-[#C9A84C]/40 bg-[#071120]/90 p-3 opacity-0 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-sm text-white/75">
          <MessageSquare size={17} className="text-[#C9A84C]" />
          {secondaryLabel}
        </span>
        <Link href={href} className="btn-gold min-h-10 px-3 py-2">
          {label}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
