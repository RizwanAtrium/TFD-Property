"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bath, BedDouble, Ruler } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Property } from "@/data/site";
import { getGsap } from "@/lib/gsap";
import { ImageWithSkeleton } from "./ImageWithSkeleton";

export function PropertyCard({ property }: { property: Property }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const card = ref.current;
      if (!card) {
        return;
      }

      gsap.fromTo(
        card,
        { autoAlpha: 0, y: 44, scale: 0.965, rotateX: 6 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <motion.article
      ref={ref}
      data-tilt-card
      whileHover={{ rotateX: 2, rotateY: -3, y: -8 }}
      className="group transform-gpu border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/10 backdrop-blur"
    >
      <Link href={`/property/${property.id}`} className="block">
        <ImageWithSkeleton
          src={property.hero}
          alt={property.title}
          aspect="aspect-[4/5]"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
        <div className="relative p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-[#C9A84C]">{property.market}</p>
              <h3 className="mt-2 font-serif text-2xl text-white">{property.title}</h3>
              <p className="mt-2 text-sm text-[#AAB3C2]">{property.location}</p>
            </div>
            <span className="text-xl text-white">{property.priceLabel}</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-white/70">
            <span className="inline-flex items-center gap-1">
              <BedDouble size={15} className="text-[#C9A84C]" />
              {property.beds}
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath size={15} className="text-[#C9A84C]" />
              {property.baths}
            </span>
            <span className="inline-flex items-center gap-1">
              <Ruler size={15} className="text-[#C9A84C]" />
              {property.sqft.toLocaleString()}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {property.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/60">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6 flex translate-y-2 items-center justify-between border-t border-white/10 pt-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-sm text-[#C9A84C]">Private viewing</span>
            <ArrowUpRight size={18} className="text-white" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
