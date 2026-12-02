import { notFound } from "next/navigation";
import { BlogPost } from "@/components/BlogPost";
import { LocationPage } from "@/components/LocationPage";
import { getLocation, locations } from "@/lib/locations";
import { getPost, posts } from "@/lib/posts";
import { localBusinessProvider, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...locations.map((location) => ({ slug: `${location.slug}-solar-installation` })),
    ...posts.map((post) => ({ slug: post.slug })),
  ];
}

function locationDescription(name) {
  return `Professional solar, inverter and battery installation in ${name}. ${site.name} designs and installs systems sized for your home or business — ${site.coreMessage.toLowerCase()}.`;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const location = getLocation(slug.replace(/-solar-installation$/, ""));

  if (location) {
    const title = `${location.name} Solar Installation | ${site.name}`;
    const description = locationDescription(location.name);
    const area = location.name.toLowerCase();
    return {
      title,
      description,
      keywords: `${area} solar installation, solar panels ${area}, inverter installation ${area}, battery backup ${area}, ${site.name}`,
      robots: "index, follow, max-image-preview:large",
      openGraph: {
        type: "website",
        siteName: site.name,
        locale: "en_NG",
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const post = getPost(slug);
  if (post) {
    const title = `${post.title} | ${site.name} Blog`;
    return {
      title,
      description: post.excerpt,
      robots: "index, follow, max-image-preview:large",
      openGraph: {
        type: "article",
        siteName: site.name,
        locale: "en_NG",
        title,
        description: post.excerpt,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: post.excerpt,
      },
    };
  }

  return {};
}

export default async function DynamicPage({ params }) {
  const { slug } = await params;
  const location = getLocation(slug.replace(/-solar-installation$/, ""));

  if (location) {
    const description = locationDescription(location.name);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${location.name} Solar Installation`,
      description,
      serviceType: "Solar Installation",
      areaServed: [
        { "@type": "City", name: location.name },
        { "@type": "Country", name: "Nigeria" },
      ],
      provider: localBusinessProvider,
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        areaServed: `${location.name}, Nigeria`,
      },
    };

    return <LocationPage location={location} jsonLd={jsonLd} />;
  }

  const post = getPost(slug);
  if (post) return <BlogPost post={post} />;

  notFound();
}
