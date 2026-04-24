import { ListingsExperience } from "@/components/ListingsExperience";
import { StickyCta } from "@/components/StickyCta";
import { properties } from "@/data/site";

export default function ListingsPage() {
  return (
    <>
      <section className="bg-[#071120] px-5 pb-12 pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[#C9A84C]">Private inventory</p>
          <h1 className="mt-4 max-w-4xl break-words font-serif text-5xl leading-tight text-white sm:text-6xl md:text-8xl">Luxury property listings</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#AAB3C2]">
            Filter premium homes by market, budget, property type, and investment profile.
          </p>
        </div>
      </section>
      <ListingsExperience properties={properties} />
      <StickyCta label="Book viewing" secondaryLabel="Shortlist ready" />
    </>
  );
}
