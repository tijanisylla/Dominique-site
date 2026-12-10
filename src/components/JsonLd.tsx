import { config, absoluteUrl } from "@/lib/config";
import { site } from "@/content/site";
import { aboutPortrait } from "@/content/artworks";

export function JsonLd() {
  const image = aboutPortrait ? absoluteUrl(aboutPortrait.src) : undefined;
  const sameAs = Array.from(new Set([...config.socials.map((l) => l.url), ...config.sameAs]));
  const person = {
    "@type": "Person",
    name: site.personName,
    honorificSuffix: "MSW, LSW",
    jobTitle: site.jobTitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chicago",
      addressRegion: "IL",
      addressCountry: "US",
    },
    ...(config.siteUrl ? { url: config.siteUrl + "/" } : {}),
    ...(image ? { image } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: site.title,
    ...(config.siteUrl ? { url: config.siteUrl + "/" } : {}),
    mainEntity: person,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
