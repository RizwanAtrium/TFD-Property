"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Star } from "lucide-react";
import type { Agent } from "@/data/site";
import { ImageWithSkeleton } from "./ImageWithSkeleton";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <motion.article
      data-animate-card
      data-tilt-card
      whileHover={{ rotateX: 2, rotateY: -3, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group transform-gpu border border-white/10 bg-white/[0.035] p-4 backdrop-blur"
    >
      <ImageWithSkeleton src={agent.image} alt={agent.name} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 100vw" />
      <div className="pt-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl text-white">{agent.name}</h3>
            <p className="mt-1 text-sm text-[#AAB3C2]">{agent.role}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm text-[#C9A84C]">
            <Star size={15} fill="currentColor" />
            {agent.rating}
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-white/60">{agent.quote}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-sm text-white/65">
          <span>{agent.market}</span>
          <span>{agent.listings} active listings</span>
          <span>{agent.reviews} reviews</span>
          <span>Private office</span>
        </div>
        <div className="mt-5 flex gap-2">
          <a href={`mailto:${agent.email}`} className="btn-ghost flex-1 justify-center">
            <Mail size={16} />
            Email
          </a>
          <a href={`tel:${agent.phone}`} className="btn-gold flex-1 justify-center">
            <Phone size={16} />
            Call
          </a>
        </div>
      </div>
    </motion.article>
  );
}
