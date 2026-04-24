"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { ImageWithSkeleton } from "./ImageWithSkeleton";

type GallerySliderProps = {
  images: string[];
  title: string;
  scrollDriven?: boolean;
};

export function GallerySlider({ images, title, scrollDriven = false }: GallerySliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const current = images[active];

  const move = (direction: number) => {
    setActive((value) => (value + direction + images.length) % images.length);
  };

  useEffect(() => {
    if (!scrollDriven || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const gallery = ref.current;
      if (!gallery) {
        return;
      }

      const mask = gallery.querySelector<HTMLElement>("[data-gallery-mask]");
      if (!mask) {
        return;
      }

      gsap.fromTo(
        mask,
        { clipPath: "inset(0 0 100% 0)", scale: 1.08 },
        { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.1, ease: "power3.out" },
      );

      gsap.to(mask, {
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: gallery,
          start: "top top",
          end: "+=900",
          scrub: true,
          onUpdate: (self) => {
            const next = Math.min(images.length - 1, Math.floor(self.progress * images.length));
            if (next !== activeRef.current) {
              activeRef.current = next;
              setActive(next);
            }
          },
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [images.length, scrollDriven]);

  return (
    <div ref={ref} className="relative min-h-[72vh] overflow-hidden border-b border-white/10">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          data-gallery-mask
          className="absolute inset-0"
        >
          <ImageWithSkeleton src={current} alt={title} aspect="h-full" priority sizes="100vw" className="h-full" />
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-36 bg-gradient-to-b from-[#06101f]/65 via-[#06101f]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#06101f] to-transparent p-5 pt-32 lg:p-10">
        <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Private gallery</p>
        <h1 className="mt-3 max-w-4xl font-serif text-5xl text-white md:text-7xl">{title}</h1>
      </div>
      <div className="absolute right-5 top-1/2 z-30 flex -translate-y-1/2 gap-2">
        <button aria-label="Previous image" onClick={() => move(-1)} className="grid size-12 place-items-center border border-white/15 bg-[#071120]/70 text-white backdrop-blur">
          <ChevronLeft />
        </button>
        <button aria-label="Next image" onClick={() => move(1)} className="grid size-12 place-items-center border border-white/15 bg-[#071120]/70 text-white backdrop-blur">
          <ChevronRight />
        </button>
      </div>
      <div className="absolute bottom-5 right-5 z-30 hidden gap-2 md:flex">
        {images.map((image, index) => (
          <button
            key={image}
            aria-label={`Open image ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-1.5 w-10 ${index === active ? "bg-[#C9A84C]" : "bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
