"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ImageWithSkeleton } from "@/components/ImageWithSkeleton";
import type { Property } from "@/data/site";
import { cn } from "@/lib/utils";

type Marker = {
  id: string;
  title: string;
  location: string;
  priceLabel?: string;
  image?: string;
  coordinates: { x: number; y: number };
  geo?: { lat: number; lng: number };
};

type PropertyMapProps = {
  properties?: Property[];
  markers?: Marker[];
  className?: string;
  title?: string;
};

const osmTiles = Array.from({ length: 18 }, (_, index) => {
  const x = (index % 6) + 1;
  const y = Math.floor(index / 6) + 2;

  return {
    id: `${x}-${y}`,
    src: `https://tile.openstreetmap.org/3/${x}/${y}.png`,
  };
});

function MapTiles({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-75", className)}>
      {osmTiles.map((tile) => (
        <Image
          key={tile.id}
          src={tile.src}
          alt=""
          width={256}
          height={256}
          unoptimized
          className="h-full w-full object-cover"
        />
      ))}
    </div>
  );
}

function getOsmEmbedUrl(geo: { lat: number; lng: number }) {
  const latDelta = 0.025;
  const lngDelta = 0.035;
  const bbox = [
    geo.lng - lngDelta,
    geo.lat - latDelta,
    geo.lng + lngDelta,
    geo.lat + latDelta,
  ].join(",");

  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${geo.lat},${geo.lng}`;
}

export function PropertyMap({
  properties = [],
  markers,
  className,
  title = "Prime market heatmap",
}: PropertyMapProps) {
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);
  const mapMarkers =
    markers ??
    properties.map((property) => ({
      id: property.id,
      title: property.title,
      location: `${property.neighborhood}, ${property.location}`,
      priceLabel: property.priceLabel,
      image: property.hero,
      coordinates: property.coordinates,
      geo: property.geo,
    }));
  const openMapHref = selectedMarker
    ? selectedMarker.geo
      ? `https://www.openstreetmap.org/?mlat=${selectedMarker.geo.lat}&mlon=${selectedMarker.geo.lng}#map=15/${selectedMarker.geo.lat}/${selectedMarker.geo.lng}`
      : `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${selectedMarker.title} ${selectedMarker.location}`)}`
    : "#";
  const embeddedMapHref = selectedMarker?.geo ? getOsmEmbedUrl(selectedMarker.geo) : null;

  useEffect(() => {
    if (!selectedMarker) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMarker(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedMarker]);

  return (
    <>
      <div data-map-surface className={cn("relative min-h-[460px] overflow-hidden border border-white/10 bg-[#0A1628]", className)}>
      <MapTiles />
      <div className="absolute inset-0 bg-[#071120]/45 mix-blend-multiply" />
      <div className="absolute inset-0 opacity-45 map-grid" />
      <div className="absolute left-[10%] top-[20%] h-56 w-56 rounded-full bg-[#C9A84C]/25 blur-3xl" />
      <div className="absolute bottom-[12%] right-[12%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,168,76,.18),transparent_34%),linear-gradient(135deg,rgba(10,22,40,.15),rgba(10,22,40,.78)_82%)]" />
      <div className="absolute left-5 top-5 z-10">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A84C]">Market intelligence</p>
        <h3 className="mt-2 font-serif text-3xl text-white">{title}</h3>
      </div>
      {mapMarkers.map((marker, index) => {
        const showBelow = marker.coordinates.y < 34;
        const alignLeft = marker.coordinates.x < 20;
        const alignRight = marker.coordinates.x > 80;

        return (
          <div
            key={marker.id}
            data-map-pin
            className="group/map-pin absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${marker.coordinates.x}%`, top: `${marker.coordinates.y}%` }}
          >
            <button
              type="button"
              aria-label={`Open map for ${marker.title}`}
              onClick={() => setSelectedMarker(marker)}
              className="relative grid size-12 place-items-center"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-[#C9A84C]/20" />
              <span className="grid size-10 place-items-center border border-[#C9A84C] bg-[#071120]/90 text-[#C9A84C] shadow-xl shadow-[#C9A84C]/20">
                <MapPin size={18} />
              </span>
              <span className="sr-only">{marker.title}</span>
              <span className="absolute -right-2 -top-2 bg-[#C9A84C] px-2 py-1 text-[10px] text-[#071120]">
                {index + 1}
              </span>
            </button>
            <div
              className={cn(
                "pointer-events-none absolute z-40 w-36 scale-95 border border-[#C9A84C]/45 bg-[#071120]/95 p-1.5 opacity-0 shadow-2xl shadow-black/40 backdrop-blur-md transition duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover/map-pin:scale-100 group-hover/map-pin:opacity-100 group-focus-within/map-pin:scale-100 group-focus-within/map-pin:opacity-100",
                showBelow
                  ? "top-14 -translate-y-2 group-hover/map-pin:translate-y-0 group-focus-within/map-pin:translate-y-0"
                  : "bottom-14 translate-y-2 group-hover/map-pin:translate-y-0 group-focus-within/map-pin:translate-y-0",
                alignLeft ? "left-0" : alignRight ? "right-0" : "left-1/2 -translate-x-1/2",
              )}
            >
              {marker.image ? (
                <ImageWithSkeleton
                  src={marker.image}
                  alt={marker.title}
                  aspect="aspect-[4/3]"
                  sizes="144px"
                  className="bg-[#101D33]"
                />
              ) : null}
              <div className="px-1 pt-2 text-left">
                <p className="text-[11px] font-medium text-[#C9A84C]">{marker.priceLabel ?? "Office pin"}</p>
                <p className="mt-0.5 line-clamp-1 font-serif text-sm text-white">{marker.title}</p>
              </div>
            </div>
          </div>
        );
      })}
      <div className="absolute bottom-5 right-5 z-10 hidden gap-2 md:flex">
        {["Ultra-prime", "High demand", "Emerging"].map((label) => (
          <span key={label} className="border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
            {label}
          </span>
        ))}
      </div>
        <p className="absolute bottom-2 left-3 z-10 text-[10px] text-white/35">OpenStreetMap</p>
      </div>
      {selectedMarker && typeof document !== "undefined"
        ? createPortal(
          <AnimatePresence>
          <motion.div
            className="fixed inset-0 z-[120] grid place-items-center bg-[#020712]/78 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMarker.title} map`}
            onClick={() => setSelectedMarker(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid max-h-[88vh] w-full max-w-5xl overflow-hidden border border-[#C9A84C]/25 bg-[#071120] shadow-2xl shadow-black/50 lg:grid-cols-[1.35fr_.65fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close map"
                onClick={() => setSelectedMarker(null)}
                className="absolute right-4 top-4 z-30 grid size-10 place-items-center border border-white/15 bg-[#071120]/90 text-white transition hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                <X size={18} />
              </button>
              <div className="relative min-h-[420px] overflow-hidden lg:min-h-[620px]">
                {embeddedMapHref ? (
                  <iframe
                    title={`${selectedMarker.title} OpenStreetMap`}
                    src={embeddedMapHref}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ) : (
                  <MapTiles className="opacity-90" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-[#071120]/20 mix-blend-multiply" />
                <div className="pointer-events-none absolute inset-0 opacity-25 map-grid" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,168,76,.1),transparent_30%),linear-gradient(135deg,rgba(10,22,40,.04),rgba(10,22,40,.42)_86%)]" />
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: selectedMarker.geo ? "50%" : `${selectedMarker.coordinates.x}%`,
                    top: selectedMarker.geo ? "50%" : `${selectedMarker.coordinates.y}%`,
                  }}
                >
                  <span className="relative grid size-16 place-items-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#C9A84C]/25" />
                    <span className="grid size-12 place-items-center border border-[#C9A84C] bg-[#071120]/95 text-[#C9A84C] shadow-2xl shadow-[#C9A84C]/20">
                      <MapPin size={22} />
                    </span>
                  </span>
                </div>
                <p className="absolute bottom-3 left-4 z-20 text-[11px] text-white/45">OpenStreetMap</p>
              </div>
              <aside className="overflow-y-auto p-5 md:p-7">
                {selectedMarker.image ? (
                  <ImageWithSkeleton
                    src={selectedMarker.image}
                    alt={selectedMarker.title}
                    aspect="aspect-[16/10]"
                    sizes="(min-width: 1024px) 360px, 100vw"
                  />
                ) : null}
                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#C9A84C]">Map location</p>
                <h3 className="mt-3 font-serif text-4xl leading-tight text-white">{selectedMarker.title}</h3>
                <div className="mt-5 space-y-4 text-sm leading-6 text-[#AAB3C2]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">Address</p>
                    <p className="mt-1 text-white">{selectedMarker.location}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">Reference</p>
                    <p className="mt-1 text-[#C9A84C]">{selectedMarker.priceLabel ?? "Office pin"}</p>
                  </div>
                </div>
                <a
                  href={openMapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold mt-7 w-full justify-center"
                >
                  <ExternalLink size={17} />
                  Open full map
                </a>
              </aside>
            </motion.div>
          </motion.div>
          </AnimatePresence>,
          document.body,
        )
        : null}
    </>
  );
}
