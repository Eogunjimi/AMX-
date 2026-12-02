import { ServicePage, serviceMetadata } from "@/components/ServicePage";

const service = {
  title: "Industrial Solar and Inverter Installation in Nigeria | AMX TECHNOLOGY",
  description:
    "Industrial solar and inverter installation for factories, warehouses and heavy loads in Nigeria. Engineered solar, storage and backup power from AMX TECHNOLOGY.",
  keywords:
    "industrial solar installation Nigeria, factory solar power Lagos, industrial inverter installation, warehouse solar Nigeria, heavy load solar, AMX TECHNOLOGY",
  heroImage: "/img/service-industrial.jpg",
  heroAlt: "Industrial solar array installed on a Nigerian factory roof",
  h1: "Industrial Solar and Inverter Installation — Power Built for Heavy Loads",
  intro:
    "Factories, warehouses and production lines need more than panels on a roof. We engineer industrial solar and inverter systems around your machinery, shift pattern and power quality requirements.",
  serviceName: "Industrial Solar and Inverter Installation",
  serviceType: "Industrial solar and inverter installation",
  whyTitle: "Industrial power has to be engineered, not estimated.",
  whyBody: [
    "Production equipment, motors and three-phase loads place demands on a solar system that a standard commercial package cannot handle. Starting currents, power factor, harmonics and downtime all have to be designed for — not discovered after switch-on.",
    "AMX TECHNOLOGY designs industrial systems around your actual load profile and operating schedule. We assess the site, model generation and storage against your shift pattern, and specify equipment that protects both production and the grid connection.",
  ],
  includedTitle: "What every industrial project includes",
  included: [
    ["A", "Site & load study", "We measure demand, peak loads, motor starting currents and your daily production schedule."],
    ["B", "Engineered system design", "Array layout, inverter topology and storage sized for your load, roof or land and expansion plans."],
    ["C", "Power quality & protection", "Correct cable sizing, protection, earthing and changeover designed for industrial equipment."],
    ["D", "Commissioning & monitoring", "Full testing under load, staff handover and remote monitoring so performance stays visible."],
  ],
  processTitle: "Our industrial delivery process",
  process: [
    ["Survey", "We audit your facility, equipment, consumption and continuity requirements."],
    ["Engineer", "We model the system and produce a detailed design and fixed proposal."],
    ["Install", "Our crews deliver and install around your production schedule."],
    ["Commission", "We test under real load, train your team and hand over documentation."],
  ],
  faqTitle: "Industrial solar installation FAQs",
  faqs: [
    ["Can solar run heavy machinery and three-phase equipment?", "Yes, when it is designed correctly. We assess motor starting currents, phase balance and power quality before specifying the inverter and battery capacity."],
    ["Will installation stop production?", "We plan the work around your operating schedule and agree the installation and changeover sequence in advance to keep downtime as low as possible."],
    ["How much can we save on diesel?", "Savings depend on your load and generator runtime. We model your consumption and fuel spend first, then show you the expected reduction with clear assumptions."],
    ["Can the system expand as our factory grows?", "Yes. Industrial designs are usually modular, so additional panels, inverters or battery capacity can be added in phases."],
    ["Do you provide monitoring and support?", "Yes. Industrial systems include monitoring, documented handover and after-sales support, with maintenance plans available."],
  ],
};

export const metadata = serviceMetadata(service);

export default function IndustrialSolarAndInverterInstallationPage() {
  return <ServicePage service={service} />;
}
