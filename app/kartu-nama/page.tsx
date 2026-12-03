import type { Metadata } from "next";

export { default } from "../id/about/page";

const title = "Dr. Hos Arie Sibarani";
const description = "Direktur Eksekutif Raja Ali Haji Research Network";
const image = "https://www.hossibarani.com/images/kartu-nama-hos-arie.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/id/about" },
  openGraph: {
    title, description, type: "website", locale: "id_ID",
    url: "https://www.hossibarani.com/kartu-nama",
    images: [{ url: image, width: 1200, height: 630, alt: "Kartu nama Dr. Hos Arie Sibarani" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
