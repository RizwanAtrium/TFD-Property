import { AnimatedSection } from "@/components/AnimatedSection";
import { LeadForm } from "@/components/LeadForm";
import { PropertyMap } from "@/components/PropertyMap";
import { SplitText } from "@/components/SplitText";
import { offices } from "@/data/site";

export default function ContactPage() {
  const markers = offices.map((office) => ({
    id: office.city,
    title: office.city,
    location: office.address,
    priceLabel: office.phone,
    image: office.image,
    coordinates: office.coordinates,
    geo: office.geo,
  }));

  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Contact</p>
          <h1 className="mt-4 max-w-5xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Offices and appointments</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Book a private consultation with TFD teams in Dubai, London, New York, or Berlin.
          </p>
        </div>
      </section>
      <AnimatedSection animations={["map", "stagger", "split", "background"]}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_420px] lg:px-8">
          <div className="grid gap-6">
            <PropertyMap markers={markers} title="Global office map" />
            <div className="grid gap-4 md:grid-cols-2">
              {offices.map((office) => (
                <div key={office.city} data-animate-card className="border border-white/10 bg-white/[0.035] p-5">
                  <h2 className="font-serif text-3xl text-white">{office.city}</h2>
                  <p className="mt-2 text-sm text-[#AAB3C2]">{office.address}</p>
                  <p className="mt-4 text-[#C9A84C]">{office.phone}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6">
            <div data-animate-card>
              <LeadForm endpoint="/api/consultation" source="contact" title="Book appointment" submitLabel="Request slot" />
            </div>
            <div data-animate-card className="border border-white/10 bg-white/[0.035] p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Calendar</p>
              <SplitText as="h2" className="mt-3 font-serif text-3xl text-white">Appointment windows</SplitText>
              <div className="mt-5 grid gap-2">
                {["09:30", "11:00", "14:30", "17:00"].map((slot) => (
                  <button key={slot} className="border border-white/10 bg-[#071120] px-4 py-3 text-left text-white/70 transition hover:border-[#C9A84C] hover:text-[#C9A84C]">
                    {slot} private advisory slot
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
