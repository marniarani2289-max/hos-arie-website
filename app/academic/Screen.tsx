import { records, author, university, owner, doiLink } from "./model";
import { directory } from "./directory";
import Dashboard from "./Dashboard";
import type { Metadata } from "next";
import "./academic.css";
const root = "https://www.hossibarani.com";
export function meta(id: boolean): Metadata {
  const title = id
    ? "Dasbor akademik dan riset"
    : "Academic Identity & Research Dashboard";
  const description = id
    ? "Profil, publikasi DOI, sitasi Crossref, dan jejaring riset Dr. Hos Arie Rhamadhan Sibarani di UMRAH."
    : "Research profiles, DOI publications, Crossref citations and collaborations of Dr. Hos Arie Rhamadhan Sibarani at UMRAH.";
  const url = root + (id ? "/id" : "") + "/academic";
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: root + "/academic", id: root + "/id/academic" },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: id ? "id_ID" : "en_US",
    },
  };
}
export default function Screen({ id }: { id: boolean }) {
  const person = {
    "@type": "Person",
    "@id": root + "/#person",
    name: author,
    affiliation: { "@type": "CollegeOrUniversity", name: university },
    sameAs: directory(id)
      .map((a) => a[2])
      .filter(Boolean),
  };
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: meta(id).alternates?.canonical,
    inLanguage: id ? "id" : "en",
    mainEntity: person,
    hasPart: records.map((p) => ({
      "@type": "ScholarlyArticle",
      name: p.title,
      identifier: p.doi,
      url: doiLink(p),
      datePublished: p.year,
      author: p.authors
        .split(", ")
        .map((n) =>
          owner(n) ? { "@id": person["@id"] } : { "@type": "Person", name: n },
        ),
      isPartOf: { "@type": "CreativeWork", name: p.journal },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <Dashboard id={id} />
    </>
  );
}
