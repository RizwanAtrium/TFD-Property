"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { getGsap } from "@/lib/gsap";

type ScrollAnimationVariant =
  | "background"
  | "carousel"
  | "horizontal"
  | "imageMask"
  | "map"
  | "parallax"
  | "pinned"
  | "split"
  | "stagger"
  | "timeline"
  | "tilt";

type AnimatedSectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  animations?: ScrollAnimationVariant[];
};

export function AnimatedSection({
  children,
  className,
  id,
  animations = ["stagger", "split"],
}: AnimatedSectionProps) {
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

      const isMobile = window.innerWidth < 768;

      if (animations.includes("background")) {
        gsap.fromTo(
          section,
          { backgroundColor: "#06101f" },
          {
            backgroundColor: "#0A1628",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              scrub: true,
            },
          },
        );
      }

      if (animations.includes("split")) {
        const words = Array.from(section.querySelectorAll<HTMLElement>("[data-split-word]"));
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.025,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
              },
            },
          );
        }
      }

      if (animations.includes("stagger")) {
        const targets = Array.from(section.querySelectorAll<HTMLElement>("[data-gsap-reveal], [data-animate-card]"));
        if (targets.length > 0) {
          gsap.fromTo(
            targets,
            { autoAlpha: 0, y: 42, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
              },
            },
          );
        }
      }

      if (animations.includes("imageMask")) {
        const images = Array.from(section.querySelectorAll<HTMLElement>("[data-animate-image]"));
        if (images.length > 0) {
          gsap.fromTo(
            images,
            { clipPath: "inset(0 100% 0 0)", scale: 1.06 },
            {
              clipPath: "inset(0 0% 0 0)",
              scale: 1,
              duration: 1.1,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 74%",
              },
            },
          );
        }
      }

      if (animations.includes("parallax") && !isMobile) {
        Array.from(section.querySelectorAll<HTMLElement>("[data-parallax]")).forEach((target) => {
          gsap.fromTo(
            target,
            { yPercent: -8 },
            {
              yPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      }

      if (animations.includes("map")) {
        const surface = section.querySelector<HTMLElement>("[data-map-surface]");
        const pins = Array.from(section.querySelectorAll<HTMLElement>("[data-map-pin]"));
        if (surface) {
          gsap.fromTo(
            surface,
            { scale: 0.95, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 72%",
              },
            },
          );
        }
        if (pins.length > 0) {
          gsap.fromTo(
            pins,
            { scale: 0, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: section,
                start: "top 68%",
              },
            },
          );
        }
      }

      if (animations.includes("timeline")) {
        const line = section.querySelector("[data-timeline-line]");
        const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-timeline-step]"));
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                end: "bottom 45%",
                scrub: true,
              },
            },
          );
        }
        if (steps.length > 0) {
          gsap.fromTo(
            steps,
            { autoAlpha: 0.35, x: -20 },
            {
              autoAlpha: 1,
              x: 0,
              stagger: 0.12,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 68%",
              },
            },
          );
        }
      }

      if (animations.includes("tilt") && !isMobile) {
        const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-tilt-card], [data-animate-card]"));
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { rotateX: index % 2 === 0 ? 4 : -4, rotateY: index % 2 === 0 ? -5 : 5, y: 28 },
            {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "bottom 35%",
                scrub: true,
              },
            },
          );
        });
      }

      if (animations.includes("pinned") && !isMobile) {
        const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-pin-step]"));
        if (steps.length > 1) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${steps.length * 360}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
            },
          });
          steps.forEach((step, index) => {
            timeline.fromTo(step, { autoAlpha: index === 0 ? 1 : 0, y: index === 0 ? 0 : 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, index);
            if (index < steps.length - 1) {
              timeline.to(step, { autoAlpha: 0.28, y: -20, duration: 0.5 }, index + 0.55);
            }
          });
        }
      }

      if (animations.includes("horizontal") && !isMobile) {
        const track = section.querySelector<HTMLElement>("[data-horizontal-track]");
        if (track) {
          const viewport = track.parentElement instanceof HTMLElement ? track.parentElement : section;
          const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
          if (distance > 0) {
            gsap.to(track, {
              x: -distance,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: `+=${distance}`,
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
              },
            });
          }
        }
      }

      if (animations.includes("carousel")) {
        const items = Array.from(section.querySelectorAll<HTMLElement>("[data-carousel-item]"));
        if (items.length > 1) {
          gsap.timeline({
            repeat: -1,
            defaults: { duration: 0.9, ease: "power2.inOut" },
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play pause resume pause",
            },
          })
            .to(items, { opacity: 0.42, stagger: 0.18 })
            .to(items, { opacity: 1, stagger: 0.18 }, "+=0.2");
        }
      }
    }, ref);

    return () => ctx.revert();
  }, [animations]);

  return (
    <section id={id} ref={ref} className={cn("relative py-20 md:py-28", className)}>
      {children}
    </section>
  );
}
