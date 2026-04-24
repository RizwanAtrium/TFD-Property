"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { navItems, offices, serviceIntegrations } from "@/data/site";
import { Building2, Database, Home, LineChart, MessageSquare, Scan, Workflow } from "lucide-react";
import { getGsap } from "@/lib/gsap";

const icons = {
  Building2,
  Database,
  Home,
  LineChart,
  MessageSquare,
  Scan,
  Workflow,
};

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const footer = ref.current;
      if (!footer) {
        return;
      }

      const revealItems = Array.from(footer.querySelectorAll<HTMLElement>("[data-footer-reveal]"));
      if (revealItems.length === 0) {
        return;
      }

      gsap.fromTo(
        revealItems,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 86%",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="border-t border-white/10 bg-[#071120]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr_.9fr] lg:px-8">
        <div data-footer-reveal>
          <p className="font-serif text-3xl text-white">TFD Properties</p>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#AAB3C2]">
            Private property discovery for luxury buyers, developers, REITs, and brokers across the US, UK, GCC, and Germany.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {serviceIntegrations.map((item) => {
              const Icon = icons[item.icon];
              return (
                <span key={item.label} className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70">
                  <Icon size={14} className="text-[#C9A84C]" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>
        <div data-footer-reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Navigate</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/65 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div data-footer-reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Offices</p>
          <div className="mt-6 grid gap-4">
            {offices.map((office) => (
              <div key={office.city} className="border-b border-white/10 pb-4">
                <p className="text-white">{office.city}</p>
                <p className="mt-1 text-sm text-[#AAB3C2]">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">
        TFD Properties mock platform. CRM, SMS, market data, and property feeds are integration placeholders.
      </div>
    </footer>
  );
}
