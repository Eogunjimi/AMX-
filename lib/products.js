// Shop catalogue. Prices are intentionally quoted per order: panel, inverter
// and battery pricing depends on the system size, and the Itel Power Tank
// ships in more than one configuration. Update `price` here when fixed
// retail pricing is confirmed.

import { site } from "@/lib/site";

export const whatsappNumber = site.whatsappNumber;

export function orderHref(productName) {
  const text = `Hi ${site.name} — I'd like to order the ${productName}. Please send me the price, availability and delivery details.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const products = [
  {
    slug: "solar-panels",
    index: "01",
    name: "Solar Panels",
    category: "01 — GENERATION",
    eyebrow: "01 · GENERATION",
    shortLabel: "Solar Generation",
    highlight: "450 – 620 W",
    chips: ["450–620 W", "25-YR WARRANTY"],
    homeSpecs: [
      ["OUTPUT", "450 – 620 W"],
      ["WARRANTY", "25 Years"],
    ],
    image: "/img/shop/solar-panel.jpg",
    alt: "All-black monocrystalline solar panel",
    shortSummary:
      "High-yield N-type monocrystalline panels built for intense Nigerian sun and tight roof spaces.",
    summary:
      "Tier-1 monocrystalline panels engineered for Nigerian sun. High-yield cells, all-black finish, and a 25-year performance warranty — supplied on their own or as part of a full installation.",
    specs: [
      ["TYPE", "N-TYPE MONOCRYSTALLINE"],
      ["OUTPUT", "450 – 620 W"],
      ["EFFICIENCY", "UP TO 22.5%"],
      ["WARRANTY", "25-YR PERFORMANCE"],
    ],
    price: "Price on request",
  },
  {
    slug: "inverter",
    index: "02",
    name: "Hybrid Inverter",
    category: "02 — CONVERSION",
    eyebrow: "02 · CONVERSION",
    shortLabel: "Conversion",
    highlight: "3 – 12 kVA",
    chips: ["3–12 kVA", "DUAL MPPT"],
    homeSpecs: [
      ["CAPACITY", "3 – 12 kVA"],
      ["SOLAR INPUT", "Dual MPPT"],
    ],
    image: "/img/shop/inverter.jpg",
    alt: "White and graphite hybrid solar inverter",
    shortSummary:
      "Whisper-quiet pure sine wave inverters that blend solar, lithium storage and grid seamlessly.",
    summary:
      "Pure sine wave hybrid inverters that blend solar, battery and grid in one quiet unit. Dual MPPT tracking, fast changeover and smart load management keep your home running without the generator.",
    specs: [
      ["RATING", "3 – 12 kVA"],
      ["WAVEFORM", "PURE SINE WAVE"],
      ["SOLAR INPUT", "DUAL MPPT"],
      ["WARRANTY", "2 YEARS"],
    ],
    price: "Price on request",
  },
  {
    slug: "battery",
    index: "03",
    name: "Lithium Battery",
    category: "03 — STORAGE",
    eyebrow: "03 · STORAGE",
    shortLabel: "Storage",
    highlight: "5 – 30 kWh",
    chips: ["5–30 kWh", "6,000+ CYCLES"],
    homeSpecs: [
      ["STORAGE", "5 – 30 kWh"],
      ["CYCLE LIFE", "6,000+ Cycles"],
    ],
    image: "/img/shop/battery.jpg",
    alt: "Lithium iron phosphate home battery module",
    shortSummary:
      "Deep-cycle LiFePO4 storage with smart BMS protection for dependable, silent overnight backup.",
    summary:
      "LiFePO4 lithium storage with a built-in battery management system. Deeper usable capacity, thousands of cycles and silent overnight backup — sized to the hours you actually need.",
    specs: [
      ["CHEMISTRY", "LiFePO4 (LFP)"],
      ["CAPACITY", "5 – 30 kWh"],
      ["CYCLE LIFE", "6,000+ CYCLES"],
      ["WARRANTY", "5 YEARS"],
    ],
    price: "Price on request",
  },
  {
    slug: "itel-power-tank",
    index: "04",
    name: "Itel Power Tank",
    category: "04 — PORTABLE POWER",
    eyebrow: "04 · PORTABLE",
    shortLabel: "Portable Power",
    highlight: "500 W · 1 kWh",
    chips: ["500 W AC", "1,000 Wh LFP"],
    homeSpecs: [
      ["AC OUTPUT", "500 W Pure Sine"],
      ["BATTERY", "1,000 Wh LFP"],
    ],
    image: "/img/shop/itel-power-tank.jpg",
    alt: "Itel Power Tank portable power station",
    shortSummary:
      "Grab-and-go all-in-one solar power station that keeps routers, TVs, fans and laptops running anywhere.",
    summary:
      "The grab-and-go all-in-one: inverter, lithium battery and charge controller in a single portable unit. Charge from solar or the wall and power your router, TV, lights and laptops anywhere.",
    specs: [
      ["OUTPUT", "500 W PURE SINE WAVE"],
      ["CAPACITY", "1,000 Wh LiFePO4"],
      ["CHARGING", "SOLAR + AC WALL"],
      ["WARRANTY", "2 YEARS"],
    ],
    price: "Price on request",
  },
];

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}
