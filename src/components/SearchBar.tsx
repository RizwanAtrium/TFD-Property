"use client";

import { DollarSign, Home, MapPin, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("Dubai");
  const [type, setType] = useState("Penthouse");
  const [price, setPrice] = useState("10000000");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/listings?location=${location}&type=${type}&price=${price}`);
      }}
      className="glass-panel grid gap-3 p-3 shadow-2xl shadow-black/30 md:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <label className="field-shell">
        <MapPin size={18} className="text-[#C9A84C]" />
        <select value={location} onChange={(event) => setLocation(event.target.value)} className="field-select">
          <option>Dubai</option>
          <option>London</option>
          <option>New York</option>
          <option>Berlin</option>
          <option>Malibu</option>
        </select>
      </label>
      <label className="field-shell">
        <Home size={18} className="text-[#C9A84C]" />
        <select value={type} onChange={(event) => setType(event.target.value)} className="field-select">
          <option>Penthouse</option>
          <option>Villa</option>
          <option>Estate</option>
          <option>Townhouse</option>
          <option>Office</option>
        </select>
      </label>
      <label className="field-shell">
        <DollarSign size={18} className="text-[#C9A84C]" />
        <select value={price} onChange={(event) => setPrice(event.target.value)} className="field-select">
          <option value="5000000">Up to $5M</option>
          <option value="10000000">Up to $10M</option>
          <option value="20000000">Up to $20M</option>
          <option value="50000000">$20M+</option>
        </select>
      </label>
      <button className="btn-gold justify-center" type="submit">
        <Search size={18} />
        Search
      </button>
    </form>
  );
}
