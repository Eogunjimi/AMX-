// Canonical brand, contact, owner and mission details for AMX TECHNOLOGY.

export const site = {
  name: "AMX TECHNOLOGY",
  logo: "/img/amx-logo-transparent.png",
  logoDark: "/img/amx-logo-transparent.png",
  owner: "Akande Mutiu",
  coreMessage: "Ensuring every home and business runs on reliable, guaranteed energy",
  phone: "+234 708 434 9107",
  phoneHref: "tel:+2347084349107",
  whatsappNumber: "2347084349107",
  whatsappHref:
    "https://wa.me/2347084349107?text=Hi%20AMX%20TECHNOLOGY%20%E2%80%94%20I%27d%20like%20a%20quote%20for%20solar%20%2B%20storage.",
  email: "mutiu.akande2974@gmail.com",
  emailHref: "mailto:mutiu.akande2974@gmail.com",
  address: "C Close, 24 Road, Festac Town, Amuwo Odofin, Lagos",
  addressUpper: "C CLOSE, 24 ROAD, FESTAC TOWN, AMUWO ODOFIN, LAGOS",
  postalAddress: {
    "@type": "PostalAddress",
    streetAddress: "C Close, 24 Road, Festac Town",
    addressLocality: "Amuwo Odofin",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
};

export const localBusinessProvider = {
  "@type": "LocalBusiness",
  name: site.name,
  logo: site.logo,
  image: site.logo,
  founder: {
    "@type": "Person",
    name: site.owner,
  },
  description: `${site.coreMessage}.`,
  email: site.email,
  telephone: site.phone,
  address: site.postalAddress,
};
