import { directory } from "./directory";
import { author, university, records, doiLink, owner, key, norm } from "./model";

export const root = "https://www.hossibarani.com";
export const academicUrl = (id: boolean) => root + (id ? "/id" : "") + "/academic";
export const personId = root + "/#person";
export const regulation = "https://lldikti5.kemdiktisaintek.go.id/home/aturan_detail/nomor-39mkep2026-petunjuk-teknis-layanan-pengembangan-profesi-dan-karier-dosen";
export const timeline = [
  ["2005", "Sarjana Hukum · Universitas Lampung", "Bachelor of Law · Universitas Lampung"],
  ["2009", "Magister Hukum · Universitas Lampung", "Master of Law · Universitas Lampung"],
  ["2015–", "Mengajar Ilmu Hukum · Universitas Maritim Raja Ali Haji", "Law teaching · Universitas Maritim Raja Ali Haji"],
  ["2024–", "Mengajar Magister Ilmu Pemerintahan · Universitas Riau Kepulauan", "Teaching in the Master of Government Science programme · Universitas Riau Kepulauan"],
  ["2025", "Doktor Ilmu Syariah · UIN Sultan Thaha Saifuddin Jambi", "Doctorate in Sharia Studies · UIN Sultan Thaha Saifuddin Jambi"],
] as const;

// Editorial subject mapping from the titles in the public DOI catalogue; not an index classification.
const fields = [
  { id: "constitutional", labels: ["Konstitusionalisme Islam dan Melayu", "Islamic and Malay constitutionalism"], dois: ["10.59653/jmisc.v3i02.1619"] },
  { id: "culture", labels: ["Ekspresi budaya tradisional", "Traditional cultural expressions"], dois: ["10.30659/akta.v13i1.47367", "10.4108/eai.18-9-2022.2326032"] },
  { id: "liability", labels: ["Tanggung jawab hukum dan merek", "Legal liability and trademarks"], dois: ["10.31289/mercatoria.v18i1.14193", "10.31629/takzimjpm.v2i1.3911"] },
  { id: "maritime", labels: ["Hukum maritim dan kepatuhan", "Maritime law and compliance"], dois: ["10.1051/bioconf/202626207018"] },
  { id: "education", labels: ["Inovasi pembelajaran", "Learning innovation"], dois: ["10.33394/j-ps.v14i3.20928"] },
] as const;
export const expertise = fields.map(f => ({ ...f, papers: records.filter(p => (f.dois as readonly string[]).includes(p.doi)) }));

export function graph(id: boolean) {
  const url = academicUrl(id);
  const confirmed = directory(id).filter(([n]) => n !== "OpenAlex");
  const person = {
    "@type": "Person",
    "@id": personId,
    name: author,
    alternateName: ["Hos Arie Sibarani", "Hos Arie Rhamadan Sibarani"],
    url: root,
    affiliation: { "@type": "CollegeOrUniversity", "@id": "https://umrah.ac.id/#organization", name: university, url: "https://umrah.ac.id" },
    identifier: confirmed.map(([name,value]) => ({"@type": "PropertyValue", propertyID: name, value})),
    sameAs: confirmed.map(([, , link]) => link).filter(Boolean),
    knowsAbout: expertise.map(f => f.labels[id ? 0 : 1]),
  };
  const hasPart = records.map(p => ({
    "@type": "ScholarlyArticle",
    "@id": doiLink(p),
    name: p.title,
    identifier: p.doi,
    url: doiLink(p),
    datePublished: p.year,
    author: p.authors.split(", ").map(n => owner(n) ? {"@id": personId} : {"@type": "Person", name: n}),
    isPartOf: {"@type": "CreativeWork", name: p.journal},
    about: expertise.filter(f => f.papers.some(a => a.doi === p.doi)).map(f => f.labels[id ? 0 : 1]),
  }));
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url + "#profile",
    url,
    name: id ? "Identitas akademik dan penelitian" : "Academic identity and research",
    inLanguage: id ? "id" : "en",
    mainEntity: person,
    hasPart,
  };
}

export type Candidate = {doi:string; title:string; authors:string; year:string; journal:string; match:"orcid"|"name"|"unverified"; listed:boolean};
const string = (v: unknown) => typeof v === "string" ? v.slice(0, 1000) : "";
const first = (v: unknown) => Array.isArray(v) ? string(v[0]) : "";
export function parseCandidates(data: unknown): Candidate[] {
  if (!data || typeof data !== "object") return [];
  const msg = (data as {message?:unknown}).message;
  if (!msg || typeof msg !== "object") return [];
  const list = Array.isArray((msg as {items?:unknown}).items) ? (msg as {items:unknown[]}).items : [msg];
  const seen = new Set<string>();
  return list.slice(0,20).flatMap((item): Candidate[] => {
    if (!item || typeof item !== "object") return [];
    const w = item as Record<string, unknown>;
    const doi = key(string(w.DOI)), title = first(w.title);
    if (!/^10\.\d{4,9}\/[^\s<>?#]+$/.test(doi) || !title || seen.has(doi)) return [];
    seen.add(doi);
    const names = (Array.isArray(w.author) ? w.author : []).slice(0,100).flatMap(a => {
      if (!a || typeof a !== "object") return [];
      const p = a as Record<string,unknown>;
      return [{name: [string(p.given), string(p.family)].filter(Boolean).join(" ") || string(p.name), orcid: string(p.ORCID).replace(/^https?:\/\/orcid\.org\//i,"")}];
    });
    const year = (w.issued as {"date-parts"?:number[][]}|undefined)?.["date-parts"]?.[0]?.[0];
    return [{doi, title, authors: names.map(n=>n.name).filter(Boolean).join(", "), journal:first(w["container-title"]), year: Number.isSafeInteger(year) ? String(year) : "", match:names.some(n=>n.orcid==="0009-0000-3075-4733") ? "orcid" : names.some(n=>norm(n.name).startsWith("hosarie") && norm(n.name).endsWith("sibarani")) ? "name" : "unverified", listed:records.some(p=> key(p.doi)===doi)}];
  });
}

export const readiness = [
  ["status", "Status dosen tetap aktif dan jalur pengusulan sesuai kondisi aktual", "Active permanent lecturer status and applicable promotion route"],
  ["doctor", "Ijazah doktor dan dokumen pendidikan", "Doctoral degree and education documents"],
  ["tenure", "Bukti pengalaman 10 tahun sebagai dosen tetap", "Evidence of 10 years as a permanent lecturer"],
  ["bkd", "Bukti BKD empat semester berturut-turut sesuai ketentuan", "Evidence of four consecutive semesters of required workload"],
  ["skp", "Bukti SKP minimal baik selama dua tahun sesuai ketentuan", "Evidence of required performance assessments over two years"],
  ["credit", "Penilaian resmi angka kredit dan proporsi penelitian", "Official credit and research proportion assessment"],
  ["ikd", "Bukti indikator kinerja dosen (IKD)", "Lecturer performance indicator evidence"],
  ["cert", "Sertifikat pendidik dosen", "Lecturer teaching certificate"],
  ["works", "Bukti karya ilmiah, syarat khusus dan tambahan sesuai jalur", "Research evidence and route-specific publication requirements"],
  ["review", "Dokumen rekomendasi, integritas dan uji kompetensi", "Recommendations, integrity and competency assessment documents"],
] as const;

export type Snapshot = { at:number; rows:Record<string,number> };
export function readCitations(raw: string): Snapshot[] {
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter((x): x is Snapshot => x && Number.isSafeInteger(x.at) && x.at > 0 && x.at <= Date.now()+86400000 && x.rows && typeof x.rows==="object" && !Array.isArray(x.rows) && records.every(p=>Number.isSafeInteger(x.rows[p.doi]) && x.rows[p.doi]>=0)).sort((a,b)=>b.at-a.at).slice(0,30);
  } catch {return [];}
}
