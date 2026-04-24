import type { IconName } from "@/lib/types";

export type Property = {
  id: string;
  title: string;
  location: string;
  market: "US" | "UK" | "GCC" | "Germany";
  neighborhood: string;
  type: "Penthouse" | "Villa" | "Townhouse" | "Estate" | "Office" | "Retail" | "Warehouse";
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  sqft: number;
  yield: string;
  hero: string;
  images: string[];
  tags: string[];
  coordinates: { x: number; y: number };
  geo: { lat: number; lng: number };
  description: string;
  schools: number;
  hospitals: number;
  lifestyle: number;
  agentId: string;
};

export type Agent = {
  id: string;
  name: string;
  role: string;
  market: string;
  image: string;
  rating: number;
  reviews: number;
  listings: number;
  phone: string;
  email: string;
  quote: string;
};

export type Development = {
  id: string;
  name: string;
  location: string;
  image: string;
  status: string;
  launchDate: string;
  phase: string;
  availability: number;
  startingPrice: string;
};

export type BlogPost = {
  id: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  readTime: string;
};

export type Report = {
  id: string;
  title: string;
  market: string;
  quarter: string;
  image: string;
  growth: string;
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/new-developments", label: "Developments" },
  { href: "/commercial", label: "Commercial" },
  { href: "/sell", label: "Sell" },
  { href: "/agents", label: "Agents" },
  { href: "/market-reports", label: "Reports" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export const heroImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85";

export const properties: Property[] = [
  {
    id: "monaco-sky-residence",
    title: "Monaco Sky Residence",
    location: "Downtown Dubai, UAE",
    market: "GCC",
    neighborhood: "Burj District",
    type: "Penthouse",
    price: 18500000,
    priceLabel: "$18.5M",
    beds: 5,
    baths: 7,
    sqft: 8840,
    yield: "5.8%",
    hero: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Private lift", "Sky pool", "Burj views"],
    coordinates: { x: 67, y: 34 },
    geo: { lat: 25.1972, lng: 55.2744 },
    description:
      "A cinematic full-floor residence with panoramic skyline views, private wellness suite, and hotel-grade services.",
    schools: 6,
    hospitals: 4,
    lifestyle: 14,
    agentId: "amira-khan",
  },
  {
    id: "mayfair-private-house",
    title: "Mayfair Private House",
    location: "London, United Kingdom",
    market: "UK",
    neighborhood: "Mayfair",
    type: "Townhouse",
    price: 14300000,
    priceLabel: "£14.3M",
    beds: 6,
    baths: 6,
    sqft: 7130,
    yield: "3.9%",
    hero: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Private garden", "Cinema", "Belgravia access"],
    coordinates: { x: 41, y: 45 },
    geo: { lat: 51.5089, lng: -0.1476 },
    description:
      "A restored Georgian townhouse with a private courtyard, collector-grade interiors, and discreet service access.",
    schools: 9,
    hospitals: 5,
    lifestyle: 18,
    agentId: "oliver-reed",
  },
  {
    id: "pacific-cliff-estate",
    title: "Pacific Cliff Estate",
    location: "Malibu, California",
    market: "US",
    neighborhood: "Carbon Beach",
    type: "Estate",
    price: 26800000,
    priceLabel: "$26.8M",
    beds: 7,
    baths: 9,
    sqft: 11200,
    yield: "4.4%",
    hero: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Ocean frontage", "Guest pavilion", "Wine room"],
    coordinates: { x: 22, y: 61 },
    geo: { lat: 34.0259, lng: -118.7798 },
    description:
      "A coastal estate arranged around ocean terraces, entertainment lawns, and a resort-scale primary suite.",
    schools: 5,
    hospitals: 3,
    lifestyle: 12,
    agentId: "sophia-miles",
  },
  {
    id: "berlin-atelier-lofts",
    title: "Berlin Atelier Lofts",
    location: "Berlin, Germany",
    market: "Germany",
    neighborhood: "Mitte",
    type: "Penthouse",
    price: 6200000,
    priceLabel: "€6.2M",
    beds: 4,
    baths: 4,
    sqft: 4380,
    yield: "4.7%",
    hero: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Private roof", "Gallery walls", "Smart home"],
    coordinates: { x: 55, y: 56 },
    geo: { lat: 52.52, lng: 13.405 },
    description:
      "A design-led duplex loft with gallery proportions, private roof garden, and prime Mitte access.",
    schools: 7,
    hospitals: 6,
    lifestyle: 16,
    agentId: "lena-vogel",
  },
  {
    id: "palm-reserve-villa",
    title: "Palm Reserve Villa",
    location: "Palm Jumeirah, UAE",
    market: "GCC",
    neighborhood: "Palm Crescent",
    type: "Villa",
    price: 22100000,
    priceLabel: "$22.1M",
    beds: 6,
    baths: 8,
    sqft: 9600,
    yield: "6.2%",
    hero: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Beach access", "Private marina", "Spa suite"],
    coordinates: { x: 73, y: 67 },
    geo: { lat: 25.1122, lng: 55.1386 },
    description:
      "A waterfront villa with cinematic arrival, private marina access, and a sunset-facing pool deck.",
    schools: 4,
    hospitals: 4,
    lifestyle: 13,
    agentId: "amira-khan",
  },
  {
    id: "manhattan-gallery-penthouse",
    title: "Manhattan Gallery Penthouse",
    location: "New York, United States",
    market: "US",
    neighborhood: "Tribeca",
    type: "Penthouse",
    price: 16800000,
    priceLabel: "$16.8M",
    beds: 4,
    baths: 5,
    sqft: 5720,
    yield: "4.1%",
    hero: "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1800&q=85",
    images: [
      "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566752734-72d815fcc0b6?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1800&q=85",
    ],
    tags: ["Sky terrace", "Doorman", "Art lighting"],
    coordinates: { x: 35, y: 29 },
    geo: { lat: 40.7163, lng: -74.0086 },
    description:
      "A collector-ready penthouse with sculptural entertaining rooms and protected downtown views.",
    schools: 8,
    hospitals: 7,
    lifestyle: 21,
    agentId: "sophia-miles",
  },
];

export const commercialProperties = [
  {
    id: "canary-wharf-office",
    title: "Canary Wharf HQ Floors",
    category: "Office",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    price: "$91 / sqft",
    zoning: "Grade A commercial",
    sqft: "42,000 sqft",
  },
  {
    id: "riyadh-retail-gallery",
    title: "Riyadh Retail Gallery",
    category: "Retail",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
    price: "$73 / sqft",
    zoning: "High-street retail",
    sqft: "18,500 sqft",
  },
  {
    id: "dallas-logistics-hub",
    title: "Dallas Logistics Hub",
    category: "Warehouse",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85",
    price: "$18 / sqft",
    zoning: "Industrial logistics",
    sqft: "126,000 sqft",
  },
];

export const agents: Agent[] = [
  {
    id: "amira-khan",
    name: "Amira Khan",
    role: "Private Client Director",
    market: "Dubai and GCC",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    rating: 4.98,
    reviews: 84,
    listings: 19,
    phone: "+971 50 210 8901",
    email: "amira@tfdproperties.com",
    quote: "Discretion, timing, and deal certainty are what luxury buyers remember.",
  },
  {
    id: "oliver-reed",
    name: "Oliver Reed",
    role: "Prime Central London Advisor",
    market: "London",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    rating: 4.96,
    reviews: 61,
    listings: 14,
    phone: "+44 20 7946 1048",
    email: "oliver@tfdproperties.com",
    quote: "The right address is a financial decision and a cultural one.",
  },
  {
    id: "sophia-miles",
    name: "Sophia Miles",
    role: "US Luxury Estates Partner",
    market: "California and New York",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",
    rating: 4.97,
    reviews: 73,
    listings: 22,
    phone: "+1 310 555 0184",
    email: "sophia@tfdproperties.com",
    quote: "A great private sale starts long before the property is visible.",
  },
  {
    id: "lena-vogel",
    name: "Lena Vogel",
    role: "German Investment Advisor",
    market: "Berlin and Munich",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85",
    rating: 4.94,
    reviews: 46,
    listings: 11,
    phone: "+49 30 520 1411",
    email: "lena@tfdproperties.com",
    quote: "Strong assets pair architecture, tenant demand, and resilient districts.",
  },
];

export const developments: Development[] = [
  {
    id: "one-harbour-reserve",
    name: "One Harbour Reserve",
    location: "Dubai Creek Harbour",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=85",
    status: "Pre-launch",
    launchDate: "2026-06-20T09:00:00Z",
    phase: "Tower A allocation",
    availability: 38,
    startingPrice: "$1.9M",
  },
  {
    id: "kensington-court",
    name: "Kensington Court Collection",
    location: "London W8",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
    status: "Invite only",
    launchDate: "2026-07-15T10:00:00Z",
    phase: "Private preview",
    availability: 22,
    startingPrice: "£2.8M",
  },
  {
    id: "hudson-atelier",
    name: "Hudson Atelier",
    location: "New York West Chelsea",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85",
    status: "Construction",
    launchDate: "2026-05-28T12:00:00Z",
    phase: "Founders release",
    availability: 44,
    startingPrice: "$3.4M",
  },
];

export const blogs: BlogPost[] = [
  {
    id: "global-luxury-buyers-2026",
    title: "What Global Luxury Buyers Are Prioritizing in 2026",
    category: "Buying Guides",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
    excerpt: "Privacy, branded services, and currency strategy now shape the first shortlist.",
    readTime: "6 min read",
  },
  {
    id: "prime-london-yields",
    title: "Prime London Yield Windows for Overseas Investors",
    category: "Market Updates",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85",
    excerpt: "A district-by-district look at rental demand, liquidity, and acquisition timing.",
    readTime: "8 min read",
  },
  {
    id: "dubai-off-plan-diligence",
    title: "Off-plan Due Diligence in Dubai's Prime Districts",
    category: "Real Estate Tips",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
    excerpt: "How to evaluate delivery risk, payment schedules, and exit liquidity.",
    readTime: "7 min read",
  },
];

export const reports: Report[] = [
  {
    id: "q1-global-prime",
    title: "Global Prime Residential Index",
    market: "US, UK, GCC, Germany",
    quarter: "Q1 2026",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    growth: "+7.4%",
  },
  {
    id: "gcc-offplan",
    title: "GCC Off-plan Absorption Report",
    market: "Dubai, Riyadh, Doha",
    quarter: "Q1 2026",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=85",
    growth: "+11.2%",
  },
  {
    id: "europe-core",
    title: "Europe Core Cities Investor Brief",
    market: "London, Berlin, Munich",
    quarter: "Q1 2026",
    image: "https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&w=1400&q=85",
    growth: "+4.8%",
  },
];

export const testimonials = [
  {
    name: "N. Al-Fayed",
    role: "Family office principal",
    quote:
      "TFD shortlisted assets we could act on quickly, with clean diligence and no noise.",
  },
  {
    name: "M. Hartmann",
    role: "Commercial investor",
    quote:
      "Their market briefs connected design quality, rent resilience, and exit assumptions clearly.",
  },
  {
    name: "Grace Willoughby",
    role: "Relocation buyer",
    quote:
      "Every viewing felt curated. We never wasted a day on mismatched properties.",
  },
];

export const marketSeries = [
  { name: "US", value: 7.2, yield: 4.4 },
  { name: "UK", value: 4.8, yield: 3.9 },
  { name: "GCC", value: 11.6, yield: 6.1 },
  { name: "Germany", value: 3.7, yield: 4.6 },
];

export const offices = [
  {
    city: "Dubai",
    address: "Gate Village, DIFC",
    phone: "+971 50 210 8901",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
    coordinates: { x: 70, y: 42 },
    geo: { lat: 25.2147, lng: 55.282 },
  },
  {
    city: "London",
    address: "Berkeley Square, Mayfair",
    phone: "+44 20 7946 1048",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85",
    coordinates: { x: 41, y: 45 },
    geo: { lat: 51.509, lng: -0.145 },
  },
  {
    city: "New York",
    address: "Hudson Yards, Manhattan",
    phone: "+1 212 555 0159",
    image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=85",
    coordinates: { x: 31, y: 31 },
    geo: { lat: 40.754, lng: -74.002 },
  },
  {
    city: "Berlin",
    address: "Unter den Linden, Mitte",
    phone: "+49 30 520 1411",
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=900&q=85",
    coordinates: { x: 55, y: 56 },
    geo: { lat: 52.5163, lng: 13.3891 },
  },
];

export const trustMetrics = [
  { label: "Private mandates", value: "$4.8B" },
  { label: "Prime markets", value: "18" },
  { label: "Avg. client rating", value: "4.97" },
  { label: "Off-market assets", value: "312" },
];

export const serviceIntegrations: { label: string; icon: IconName }[] = [
  { label: "Salesforce CRM", icon: "Database" },
  { label: "HubSpot pipeline", icon: "Workflow" },
  { label: "Twilio SMS alerts", icon: "MessageSquare" },
  { label: "Zillow-style feeds", icon: "Home" },
  { label: "Rightmove-style feeds", icon: "Building2" },
  { label: "Virtual tour embeds", icon: "Scan" },
  { label: "SEO funnel tracking", icon: "LineChart" },
];
