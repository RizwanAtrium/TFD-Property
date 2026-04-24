"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI4MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iODAwIiBmaWxsPSIjMEEzMTYyIi8+PHJlY3QgeD0iMTAwIiB5PSIxMDAiIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjYwMCIgcng9IjQwIiBmaWxsPSIjMTAxRDMzIi8+PC9zdmc+";

type ImageWithSkeletonProps = {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
};

export function ImageWithSkeleton({
  src,
  alt,
  aspect = "aspect-[16/9]",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  imageClassName,
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      data-animate-image
      className={cn(
        "group/image relative overflow-hidden bg-[#101D33]",
        aspect,
        className,
      )}
    >
      {!loaded ? <div className="absolute inset-0 z-10 shimmer" /> : null}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        placeholder="blur"
        blurDataURL={blurDataURL}
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover transition duration-1000 ease-[cubic-bezier(.22,1,.36,1)]",
          loaded ? "scale-100 opacity-100" : "scale-[1.05] opacity-0",
          "group-hover/image:scale-[1.08]",
          imageClassName,
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101f]/70 via-[#06101f]/10 to-transparent opacity-70 transition-opacity duration-700 group-hover/image:opacity-90" />
    </div>
  );
}
