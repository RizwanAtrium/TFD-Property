import { notFound } from "next/navigation";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTASection } from "@/components/CTASection";
import { GallerySlider } from "@/components/GallerySlider";
import { LeadForm } from "@/components/LeadForm";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { PropertyMap } from "@/components/PropertyMap";
import { SplitText } from "@/components/SplitText";
import { StickyCta } from "@/components/StickyCta";
import { agents, properties } from "@/data/site";

type PropertyPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  const agent = agents.find((item) => item.id === property.agentId) ?? agents[0];
  const neighborhoodMarkers = [
    {
      id: "schools",
      title: `${property.schools} private schools`,
      location: "Education cluster",
      priceLabel: "Education",
      image: property.images[1] ?? property.hero,
      coordinates: { x: Math.max(12, property.coordinates.x - 14), y: Math.max(18, property.coordinates.y - 9) },
      geo: { lat: property.geo.lat + 0.012, lng: property.geo.lng - 0.014 },
    },
    {
      id: "hospitals",
      title: `${property.hospitals} hospitals`,
      location: "Medical access",
      priceLabel: "Healthcare",
      image: property.images[2] ?? property.hero,
      coordinates: { x: Math.min(88, property.coordinates.x + 13), y: Math.max(18, property.coordinates.y - 5) },
      geo: { lat: property.geo.lat + 0.008, lng: property.geo.lng + 0.016 },
    },
    {
      id: "lifestyle",
      title: `${property.lifestyle} lifestyle pins`,
      location: "Dining, retail, culture",
      priceLabel: "Lifestyle",
      image: property.hero,
      coordinates: { x: Math.min(86, property.coordinates.x + 7), y: Math.min(82, property.coordinates.y + 15) },
      geo: { lat: property.geo.lat - 0.012, lng: property.geo.lng + 0.01 },
    },
  ];

  return (
    <>
      <GallerySlider images={property.images} title={property.title} scrollDriven />
      <AnimatedSection animations={["split", "stagger", "imageMask", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_380px] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">{property.location}</p>
            <SplitText className="mt-4 font-serif text-5xl text-white">Property details</SplitText>
            <p className="mt-6 text-lg leading-8 text-[#AAB3C2]">{property.description}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-4">
              {[
                ["Price", property.priceLabel],
                ["Beds", property.beds],
                ["Baths", property.baths],
                ["Interior", `${property.sqft.toLocaleString()} sqft`],
              ].map(([label, value]) => (
                <div key={String(label)} className="border border-white/10 bg-white/[0.035] p-5">
                  <p className="text-sm text-[#AAB3C2]">{label}</p>
                  <p className="mt-2 font-serif text-3xl text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 border border-white/10 bg-[#071120] p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Virtual tour</p>
              <div className="mt-5 grid aspect-video place-items-center border border-dashed border-white/15 bg-white/[0.03] text-center">
                <div>
                  <p className="font-serif text-4xl text-white">360 tour placeholder</p>
                  <p className="mt-3 text-sm text-[#AAB3C2]">Ready for Matterport or custom virtual tour integration.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <LeadForm title={`Contact ${agent.name}`} source={property.title} submitLabel="Request viewing" />
            <a href="#" className="btn-ghost mt-4 w-full justify-center">
              Download floor plan
            </a>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-[#071120]" animations={["map", "split", "stagger", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <MortgageCalculator properties={properties} />
          <PropertyMap markers={neighborhoodMarkers} title="Neighborhood intelligence" />
        </div>
      </AnimatedSection>

      <CTASection
        title="Hold this asset for private review."
        text="A TFD advisor will confirm viewing access, ownership structure, and seller expectations."
        primaryLabel="Send inquiry"
      />
      <StickyCta label="Request viewing" secondaryLabel={property.priceLabel} />
    </>
  );
}
