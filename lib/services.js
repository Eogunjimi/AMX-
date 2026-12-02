// The full list of services offered, used by the nav, footer, homepage
// services accordion and the individual service pages.

export const services = [
  {
    slug: "residential-solar-inverter-installation",
    label: "Residential Solar and Inverter Installation",
    short: "Residential Solar & Inverter",
  },
  {
    slug: "commercial-solar-inverter-installation",
    label: "Commercial Solar and Inverter Installation",
    short: "Commercial Solar & Inverter",
  },
  {
    slug: "industrial-solar-inverter-installation",
    label: "Industrial Solar and Inverter Installation",
    short: "Industrial Solar & Inverter",
  },
  {
    slug: "repairs-and-troubleshooting",
    label: "Repairs and Troubleshooting",
    short: "Repairs & Troubleshooting",
  },
  {
    slug: "custom-system-design",
    label: "Custom System Design",
    short: "Custom System Design",
  },
  {
    slug: "maintenance",
    label: "Maintenance",
    short: "Maintenance",
  },
  {
    slug: "energy-consultation",
    label: "Energy Consultation",
    short: "Energy Consultation",
  },
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}

// Long-form content for the service landing pages. The three installation
// services reuse the existing bespoke pages (see app/<slug>/page.js); the
// four newer services are rendered from this data by components/ServicePage.
export const servicePages = {
  "repairs-and-troubleshooting": {
    title: "Solar Repairs & Troubleshooting in Lagos | AMX TECHNOLOGY",
    description:
      "Fast, honest solar repairs and troubleshooting in Lagos. Inverter faults, battery problems, panel issues and changeover failures diagnosed and fixed by AMX TECHNOLOGY.",
    keywords:
      "solar repairs Lagos, inverter repair Nigeria, solar troubleshooting, battery fault repair, inverter changeover problem, AMX TECHNOLOGY",
    heroImage: "/img/service-repairs.jpg",
    heroAlt: "Engineer troubleshooting a hybrid inverter and battery system",
    eyebrow: "REPAIRS & TROUBLESHOOTING",
    h1: "Solar Repairs & Troubleshooting in Lagos — We Find the Fault, Not an Excuse",
    intro:
      "System down, batteries flat or inverter beeping? We diagnose solar, inverter and battery faults properly and get your power back on — whether we installed it or not.",
    serviceName: "Solar Repairs and Troubleshooting",
    serviceType: "Solar system repair and diagnostics",
    whyTitle: "A dead system is stressful. A clear diagnosis is the fastest way back to power.",
    whyBody: [
      "Most power problems are not mysterious. A failed changeover, a tired battery bank, a loose DC connection or an inverter set to the wrong charging profile can all look the same from the outside — lights out and no idea why.",
      "AMX TECHNOLOGY starts with proper testing, not guesswork. We check the panels, inverter settings, battery health and wiring, explain exactly what failed and why, then give you a clear fixed price before any work begins.",
    ],
    includedTitle: "What our diagnostic service covers",
    included: [
      ["A", "Full system fault-finding", "We test solar input, inverter output, battery state and changeover behaviour to isolate the real fault."],
      ["B", "Inverter & battery repairs", "From error codes and blown protection to weak battery banks and incorrect charging settings."],
      ["C", "Panel & wiring checks", "We inspect strings, connectors, earthing and DC isolators for the faults that quietly kill output."],
      ["D", "Clear report & fixed quote", "You get a plain-English explanation of the problem and the cost before we touch a spanner."],
    ],
    processTitle: "Our proven repair process",
    process: [
      ["Test", "We reproduce the fault and measure every part of the system under load."],
      ["Diagnose", "We isolate the failed component and explain what caused it."],
      ["Quote", "You get a fixed price for parts and labour before any repair starts."],
      ["Restore", "We repair, retest under load and confirm your backup is working properly."],
    ],
    faqTitle: "Repairs & troubleshooting FAQs",
    faqs: [
      ["Do you repair systems you did not install?", "Yes. We work on most solar, inverter and battery systems, including installations by other companies. We assess the system first and tell you honestly if a repair is worthwhile."],
      ["How quickly can you respond?", "We prioritise no-power callouts across Lagos and typically respond within 24 hours. Emergency support is available for critical home and business systems."],
      ["Can you fix inverter error codes and changeover problems?", "Yes. Error codes, slow changeover, flickering lights and unexpected shutdowns are some of the most common faults we diagnose and repair."],
      ["Will you tell me the cost before starting?", "Always. After diagnosis we give you a clear fixed quote for parts and labour. No work begins until you approve it."],
      ["Do you replace batteries and panels too?", "Yes. Where a component has failed beyond repair, we source a compatible replacement, fit it and test the complete system."],
    ],
  },
  "custom-system-design": {
    title: "Custom Solar System Design in Nigeria | AMX TECHNOLOGY",
    description:
      "Custom solar and inverter system design in Nigeria. Load analysis, panel layout, battery sizing and protection design engineered around your property by AMX TECHNOLOGY.",
    keywords:
      "custom solar system design Nigeria, solar design Lagos, load assessment, solar system sizing, battery sizing, AMX TECHNOLOGY",
    heroImage: "/img/service-design.jpg",
    heroAlt: "Engineer reviewing a custom solar system design on a tablet",
    eyebrow: "CUSTOM SYSTEM DESIGN",
    h1: "Custom Solar System Design — Engineered Around Your Load, Not a Package",
    intro:
      "No generic kits. We turn your appliances, roof and budget into a complete engineered design — panel layout, inverter size, battery bank and protection — before anything is installed.",
    serviceName: "Custom Solar System Design",
    serviceType: "Solar system engineering and design",
    whyTitle: "A system is only as good as the design behind it.",
    whyBody: [
      "Two homes with the same roof can need completely different systems. The difference is how you use power: the appliances you run, when you run them, and how many hours of backup you expect when the grid drops.",
      "AMX TECHNOLOGY designs from your actual load profile. We model your daily consumption, size the solar array and battery bank to match, choose the right inverter and protection, and give you a clear design you can understand and build on later.",
    ],
    includedTitle: "What every design includes",
    included: [
      ["A", "Appliance-level load audit", "We record what you run, when you run it and the starting surge of heavy appliances."],
      ["B", "Array & string layout", "Panel placement, orientation and string sizing designed around your roof and shade."],
      ["C", "Inverter & battery sizing", "Capacity matched to your peak load, backup hours and future expansion plans."],
      ["D", "Protection & single-line diagram", "Cable sizes, breakers, earthing and changeover documented so installation is safe and tidy."],
    ],
    processTitle: "Our design process",
    process: [
      ["Measure", "We audit your appliances, consumption and backup expectations."],
      ["Model", "We simulate daily generation and consumption against your real usage."],
      ["Design", "We produce the system layout, equipment schedule and protection plan."],
      ["Explain", "We walk you through the design and cost so you can decide with confidence."],
    ],
    faqTitle: "Custom system design FAQs",
    faqs: [
      ["Why not just buy a standard solar package?", "Standard packages are sized for an average home, not yours. A custom design matches your actual appliances and backup needs, so you do not overpay for capacity you will not use or end up short at night."],
      ["Can you design a system I can expand later?", "Yes. We regularly design modular systems that start with inverter and battery backup, then add panels or storage in phases as your budget allows."],
      ["Do I get the design in writing?", "Yes. You receive a clear written design with equipment specifications, layout and a costed recommendation you can keep."],
      ["Can you review a design from another installer?", "Yes. We can review an existing quote or design and tell you whether the sizing, equipment and protection make sense for your needs."],
      ["Does the design include installation?", "It can. Most clients ask us to install the system we design, but the design service is also available on its own."],
    ],
  },
  maintenance: {
    title: "Solar Panel & Inverter Maintenance in Lagos | AMX TECHNOLOGY",
    description:
      "Professional solar maintenance in Lagos by AMX TECHNOLOGY. Panel cleaning, inverter checks, battery health tests and performance reports that keep your system producing at its best.",
    keywords:
      "solar maintenance Lagos, solar panel cleaning Nigeria, inverter servicing, battery health check, solar performance check, AMX TECHNOLOGY",
    heroImage: "/img/service-maintenance.jpg",
    heroAlt: "Technician cleaning rooftop solar panels during maintenance",
    eyebrow: "MAINTENANCE",
    h1: "Solar Maintenance in Lagos — Keep Every Panel Earning",
    intro:
      "Dust, heat and loose connections quietly reduce output. Our maintenance service cleans, tests and tunes your system so it keeps delivering the power you paid for.",
    serviceName: "Solar System Maintenance",
    serviceType: "Solar panel and inverter maintenance",
    whyTitle: "Solar is low-maintenance, not no-maintenance.",
    whyBody: [
      "A layer of harmattan dust, a clogged panel surface or a battery drifting out of balance can cost you real output without any obvious warning sign. Most systems lose performance gradually, so the drop goes unnoticed until the backup is no longer enough.",
      "AMX TECHNOLOGY maintenance visits combine careful cleaning with proper electrical checks. We test output, inspect connections, review inverter settings and battery health, then leave you a clear report of what we found and what we fixed.",
    ],
    includedTitle: "What every maintenance visit includes",
    included: [
      ["A", "Panel cleaning & inspection", "Safe cleaning that removes dust and grime, plus a visual check for damage and shading."],
      ["B", "Inverter & settings check", "We review error logs, charging profiles, firmware and changeover behaviour."],
      ["C", "Battery health test", "Capacity and balance checks so you know how much usable backup you really have."],
      ["D", "Performance report", "A clear summary of output, faults found and recommendations for the next service."],
    ],
    processTitle: "Our maintenance process",
    process: [
      ["Inspect", "We review the whole system, from array to inverter and battery bank."],
      ["Clean", "Panels and equipment are cleaned safely without damage or voided warranties."],
      ["Test", "We measure output and battery health against the original design."],
      ["Report", "You get a written summary and practical recommendations."],
    ],
    faqTitle: "Solar maintenance FAQs",
    faqs: [
      ["How often should solar panels be cleaned?", "In most parts of Nigeria, a thorough clean every six to twelve months is sensible, and more often in dusty or harmattan-affected areas. We recommend a schedule after inspecting your site."],
      ["Does maintenance affect my warranty?", "No. Professional cleaning and inspection support your warranty. We use safe methods and do not open sealed equipment."],
      ["Can you maintain a system installed by another company?", "Yes. We maintain most solar, inverter and battery systems, whether or not we originally installed them."],
      ["What happens if you find a fault?", "We explain the issue and quote the repair before doing any chargeable work. Minor adjustments are handled during the visit."],
      ["Do you offer maintenance plans?", "Yes. We can schedule regular visits for homes and businesses so performance is checked before it becomes a problem."],
    ],
  },
};

export const servicePageSlugs = Object.keys(servicePages);
