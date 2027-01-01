import { graph } from "./knowledge";
import Dashboard from "./Dashboard";
import type { Metadata } from "next";
import "./academic.css";
const root = "https://www.hossibarani.com";
export function meta(id: boolean): Metadata {
  const title = id
    ? "Dasbor akademik dan Knowledge Graph"
    : "Academic Identity & Research Knowledge Graph";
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
  const data = graph(id);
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
