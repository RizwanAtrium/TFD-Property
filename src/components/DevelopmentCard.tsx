"use client";

import { motion } from "framer-motion";
import { Clock, Users } from "lucide-react";
import { useEffect, useState } from "react";
import type { Development } from "@/data/site";
import { daysUntil } from "@/lib/utils";
import { ImageWithSkeleton } from "./ImageWithSkeleton";

export function DevelopmentCard({ development }: { development: Development }) {
  const [days, setDays] = useState(() => daysUntil(development.launchDate));

  useEffect(() => {
    const timer = window.setInterval(() => setDays(daysUntil(development.launchDate)), 60_000);
    return () => window.clearInterval(timer);
  }, [development.launchDate]);

  return (
    <motion.article
      data-animate-card
      data-tilt-card
      whileHover={{ rotateX: 2, rotateY: -3, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="transform-gpu border border-white/10 bg-white/[0.035] p-4 backdrop-blur"
    >
      <ImageWithSkeleton src={development.image} alt={development.name} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 33vw, 100vw" />
      <div className="pt-5">
        <div className="flex flex-wrap gap-2">
          <span className="bg-[#C9A84C] px-3 py-1 text-xs text-[#071120]">{development.status}</span>
          <span className="border border-white/10 px-3 py-1 text-xs text-white/60">{development.phase}</span>
        </div>
        <h3 className="mt-4 font-serif text-3xl text-white">{development.name}</h3>
        <p className="mt-2 text-sm text-[#AAB3C2]">{development.location}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="border border-white/10 bg-[#071120] p-4">
            <Clock size={18} className="text-[#C9A84C]" />
            <p className="mt-3 text-3xl text-white">{days}</p>
            <p className="text-xs text-white/50">days to release</p>
          </div>
          <div className="border border-white/10 bg-[#071120] p-4">
            <Users size={18} className="text-[#C9A84C]" />
            <p className="mt-3 text-3xl text-white">{development.availability}%</p>
            <p className="text-xs text-white/50">available</p>
          </div>
        </div>
        <button className="btn-gold mt-5 w-full justify-center">Register interest</button>
      </div>
    </motion.article>
  );
}
