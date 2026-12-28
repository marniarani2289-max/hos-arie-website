import type { Metadata } from "next";
import Link from "next/link";
import { researchProgrammes, type ResearchProgramme } from "../data/researchProgrammes";

const origin = "https://www.hossibarani.com";
const hub = origin + "/research";

export function programmeMetadata(p: ResearchProgramme): Metadata {
  const { title, description, href, topics, category } = p;
  const images = ["/og-image.jpg"];
  return {
    title, description, keywords: topics, category,
    authors: [{ name: "Dr. Hos Arie Rhamadhan Sibarani", url: origin }],
    alternates: { canonical: href },
    openGraph: {
      type: "website", title, description, url: href, images, locale: "en_US",
      siteName: "Dr. Hos Arie Sibarani",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function ResearchHubSchema() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": hub + "#webpage",
    url: hub,
    name: "Research Hub",
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: researchProgrammes.map((p, index) => ({
        "@type": "ListItem", position: index + 1, name: p.title,
        item: { "@id": origin + p.href + "#programme", url: origin + p.href },
      })),
    },
  }} />;
}

export function ProgrammeSchema({ programme: p }: { programme: ResearchProgramme }) {
  const url = origin + p.href;
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#webpage", url,
        name: p.title, description: p.description, inLanguage: "en", keywords: p.topics,
        author: { "@id": origin + "/#person" },
        isPartOf: { "@id": hub + "#webpage" },
        breadcrumb: { "@id": url + "#breadcrumb" },
        mainEntity: { "@id": url + "#programme" },
      },
      {
        "@type": "ResearchProject", "@id": url + "#programme", url,
        name: p.title, description: p.description,
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Research Hub", item: hub },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
    ],
  }} />;
}

export function RelatedProgrammes({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="Other research programmes" className="mx-auto max-w-7xl px-6 pb-16 md:px-8">
      <h2 className="text-2xl font-bold text-slate-950">Other research programmes</h2>
      <ul className="mt-4 space-y-2">
        {researchProgrammes.filter((p) => p.href !== currentHref).map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="text-amber-800 underline">{p.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
