import type { Metadata } from "next";
import Home from "@/app/components/folio/Home";

export const metadata: Metadata = {
  title: "Akademisi Hukum Tata Negara & Pemikiran Raja Ali Haji",
  description: "Situs resmi Dr. Hos Arie Sibarani tentang hukum tata negara, pemikiran konstitusional Melayu, Raja Ali Haji, publikasi, dan kolaborasi akademik.",
  alternates: { canonical: "/id", languages: { id: "/id", en: "/" } },
};

export default function HomePage() {
  return <Home locale="id" />;
}
