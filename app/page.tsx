import type { Metadata } from "next";
import Home from "@/app/components/folio/Home";

export const metadata: Metadata = {
  title: "Constitutional Law Scholar & Raja Ali Haji Research",
  description: "Explore Dr. Hos Arie Sibarani's constitutional-law research, Malay Ethical Constitutionalism, Raja Ali Haji Institute learning programmes, publications, and collaboration pathways.",
  alternates: { canonical: "/", languages: { id: "/id", en: "/" } },
};

export default function HomePage() {
  return <Home locale="en" />;
}
