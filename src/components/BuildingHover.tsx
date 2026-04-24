"use client";

import { motion } from "framer-motion";

export function BuildingHover() {
  const floors = Array.from({ length: 9 });

  return (
    <div className="relative min-h-[420px] overflow-hidden border border-white/10 bg-[#071120] perspective-panel">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,168,76,.18),transparent_35%)]" />
      <motion.div
        whileHover={{ rotateY: -18, rotateX: 8, scale: 1.03 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 grid w-48 -translate-x-1/2 -translate-y-1/2 gap-2 transform-gpu building-model"
      >
        {floors.map((_, index) => (
          <div
            key={index}
            className="h-8 border border-[#C9A84C]/30 bg-gradient-to-r from-white/8 via-[#C9A84C]/20 to-white/8 shadow-lg shadow-[#C9A84C]/5"
            style={{ marginInline: `${Math.abs(index - 4) * 4}px` }}
          />
        ))}
      </motion.div>
      <div className="absolute bottom-6 left-6 right-6">
        <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">3D hover study</p>
        <h3 className="mt-2 font-serif text-3xl text-white">Interactive skyline asset</h3>
      </div>
    </div>
  );
}
