import type { NextConfig } from "next";

const base = "https://www.hossibarani.com";

const bilingualPages = [
  { en: "/", id: "/id" },
  { en: "/about", id: "/id/about" },
  { en: "/research", id: "/id/research" },
  { en: "/publications", id: "/id/publications" },
  { en: "/contact", id: "/id/contact" },
] as const;

function alternateLinkHeader(enPath: string, idPath: string) {
  return [
    `<${base}${enPath}>; rel="alternate"; hreflang="en"`,
    `<${base}${idPath}>; rel="alternate"; hreflang="id"`,
    `<${base}${enPath}>; rel="alternate"; hreflang="x-default"`,
  ].join(", ");
}

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: [
      { source: "/academic/intelligence/strategic", destination: "/research-intelligence/strategic.html" },
      { source: "/id/academic/intelligence/strategic", destination: "/research-intelligence/strategic.html" },
      { source: "/academic/intelligence/autonomous", destination: "/research-intelligence/autonomous.html" },
      { source: "/id/academic/intelligence/autonomous", destination: "/research-intelligence/autonomous.html" },
      { source: "/academic/intelligence", destination: "/research-intelligence/index.html" },
      { source: "/id/academic/intelligence", destination: "/research-intelligence/index.html" },
      { source: "/materials/perjanjian-london-1824/unduh", destination: "/materials/perjanjian-london-1824-rahrn.pdf" },
      { source: "/materials/antara-cogan-dan-traktat/unduh", destination: "/materials/antara-cogan-dan-traktat.pdf" },
      { source: "/materials/tuhfat-al-nafis/unduh", destination: "/materials/tuhfat-al-nafis/presentasi.pdf" },
      { source: "/dkpp", destination: "/dkpp/index.html" },
      { source: "/coaching-mentoring", destination: "/coaching-mentoring/index.html" },
      { source: "/clip-studio", destination: "/clip-studio/index.html" },
      { source: "/blue-education", destination: "/blue-education/portal/index.html" },
      { source: "/blue-education/jbe", destination: "/blue-education/portal/journal.html" },
    ], afterFiles: [], fallback: [] };
  },
  async headers() {
    const bilingualHeaders = bilingualPages.flatMap(({ en, id }) => {
      const value = alternateLinkHeader(en, id);

      return [
        {
          source: en,
          headers: [{ key: "Link", value }],
        },
        {
          source: id,
          headers: [{ key: "Link", value }],
        },
      ];
    });

    return [
      ...bilingualHeaders,
      {
        source: "/materials/perjanjian-london-1824/unduh",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'attachment; filename="Perjanjian_London_1824_RAHRN.pdf"' },
        ],
      },
      {
        source: "/materials/antara-cogan-dan-traktat/unduh",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'attachment; filename="Antara_Cogan_dan_Traktat.pdf"' },
        ],
      },
      {
        source: "/materials/tuhfat-al-nafis/unduh",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'attachment; filename="Tuhfat_al_Nafis_Dr_Hos_Arie_Sibarani.pdf"' },
        ],
      },
      {
        source: "/biaf/documents/ASEAN_Summit_Working_Draft_v1_1.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'attachment; filename="ASEAN_Summit_Working_Draft_v1_1.pdf"' },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/manifest.webmanifest",
        headers: [
          { key: "Content-Type", value: "application/manifest+json" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;

