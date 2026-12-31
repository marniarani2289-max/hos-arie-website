"use client";

import Header from "../folio/Header";
import Link from "next/link";
import { journals } from "@/lib/journals";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

type Participant = { name: string; email: string } | null;
const labelsId: Record<string, string> = {
  Karier: "Karier", Organisasi: "Organisasi", Journal: "Journal",
  "Blue Education": "Pendidikan Biru (Blue Education)", Scholarship: "Keilmuan", Ecosystem: "Ekosistem", Research: "Penelitian", Publications: "Publikasi", Books: "Buku", Opinions: "Opini",
  "AI & Digital Systems Lab": "Laboratorium AI dan Sistem Digital", "Constitutional Justice": "Keadilan Konstitusional", "Digital Archive": "Arsip Digital", Gallery: "Galeri",
};
const labelsEn: Record<string, string> = {
  "Portofolio Pendidikan": "Education portfolio",
  Karier: "Career", Organisasi: "Organisations", "Semua bidang karier": "Career overview", Wartawan: "Journalism", "Dosen & Akademisi": "Teaching & academia", "DKPP & Kepemiluan": "DKPP & elections", "Hakim Konstitusi · Aspirasi": "Constitutional judge · Aspiration", "Komisi Kejaksaan · Minat": "Prosecutorial Commission · Interest", "Pelayanan Publik": "Public service", "Semua jurnal": "All journals", "Modul Kuliah Interaktif": "Interactive law courses", "ALTER — Ruang Belajar": "ALTER · Learning space", "Ruang Belajar Gurindam": "Gurindam learning space",
};
const groups = [
  { label: "Karier", helper: "Experience & public service", helperId: "Pengalaman & arah pengabdian", items: [["Semua bidang karier", "/karier"], ["Portofolio Pendidikan", "/portofolio-pendidikan"], ["Wartawan", "/karier#wartawan"], ["Dosen & Akademisi", "/karier#akademisi"], ["DKPP & Kepemiluan", "/dkpp"], ["Hakim Konstitusi · Aspirasi", "/karier#hakim-konstitusi"], ["Komisi Kejaksaan · Minat", "/karier#komisi-kejaksaan"], ["Pelayanan Publik", "/karier#pelayanan-publik"]] },
  { label: "Scholarship", helper: "Research & publications", helperId: "Riset & publikasi", items: [["Research", "/research"], ["Publications", "/publications"], ["Books", "/books"], ["Opinions", "/opinions"]] },
  { label: "Journal", helper: "Journals, seminars & publishing", helperId: "Jurnal, seminar & publishing", items: [["Semua jurnal", "/journals"], ...journals.map((journal) => [journal.code, journal.url] as const), ["BIAF · Seminar & Publishing", "/biaf"]] },
  { label: "Ecosystem", helper: "Systems, institutions & archives", helperId: "Sistem, lembaga & arsip", items: [["Coaching & Mentoring", "/coaching-mentoring"], ["Manajemen Kepemimpinan Strategis", "/kelas/manajemen-kepemimpinan-strategis"], ["Modul Kuliah Interaktif", "/kuliah"], ["ALTER — Ruang Belajar", "/belajar"], ["Blue Education", "/blue-education"], ["AI & Digital Systems Lab", "/ai-lab"], ["LexNusa Legal AI", "/lexnusa"], ["SIMAKS", "/simak"], ["Raja Ali Haji Institute", "/raja-ali-haji"], ["Ruang Belajar Gurindam", "/gurindam"], ["Hukum Preneur", "/hukumpreneur"], ["Constitutional Justice", "/constitutional-justice"], ["Digital Archive", "/digital-archive"], ["Gallery", "/gallery"]] },
  { label: "Organisasi", helper: "Service & organisational networks", helperId: "Pengabdian & jejaring organisasi", items: [["Hizbul Wathan Kepri", "/hw-kepri"], ["PW Persis Kepri", "/persis-kepri"], ["ISMI Kepri", "/ismi-kepri"], ["KAHMI Kepri", "/kahmi-kepri"], ["DDII Kepri", "/ddii-kepri"]] },
] as const;

export default function NavbarClient({ participant }: { participant: Participant }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isIndonesian = pathname === "/id" || pathname.startsWith("/id/");
  const basePath = isIndonesian ? pathname.replace(/^\/id/, "") || "/" : pathname;
  const bilingualPaths = ["/", "/about", "/research", "/publications", "/contact"];
  const languagePath = bilingualPaths.includes(basePath) ? basePath : "/";
  const localize = (href: string) => isIndonesian && bilingualPaths.includes(href) ? `/id${href === "/" ? "" : href}` : href;

  if (pathname === "/" || pathname === "/id") {
    return <Header id={isIndonesian} member={!!participant} />;
  }

  if (
    pathname === "/biaf" || pathname.startsWith("/biaf/") ||
    pathname === "/ismi-kepri" || pathname.startsWith("/ismi-kepri/") ||
    pathname.startsWith("/lexnusa") ||
    pathname.startsWith("/hukumpreneur") ||
    pathname.startsWith("/ai-lab")
  ) return null;

  return <header className="hs-site-nav sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
    <nav className="mx-auto flex min-h-16 max-w-[96rem] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
      <Link href={localize("/")} className="shrink-0" onClick={close}><p className="font-academic text-lg font-bold tracking-tight text-slate-950 sm:text-xl">Dr. Hos Arie Sibarani</p><p className="mt-0.5 hidden text-[8px] uppercase tracking-[0.18em] text-amber-700 sm:block">{isIndonesian ? "Hukum Tata Negara • Pemikiran Melayu • Sistem Digital" : "Constitutional Law • Malay Thought • Digital Systems"}</p></Link>
      <div className="hidden items-center gap-0.5 xl:flex">
        <Link href={localize("/")} className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-800">{isIndonesian ? "Beranda" : "Home"}</Link>
        {groups.map((group) => <div key={isIndonesian ? labelsId[group.label] : labelsEn[group.label] || group.label} className="group relative"><button type="button" aria-haspopup="menu" className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">{isIndonesian ? labelsId[group.label] : labelsEn[group.label] || group.label}<ChevronDown size={15} /></button><div className="invisible absolute right-0 top-full z-50 w-64 translate-y-1 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100" role="menu"><p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-700">{isIndonesian ? group.helperId : group.helper}</p>{group.items.map(([label, href]) => <Link key={href} href={localize(href)} role="menuitem" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-800">{isIndonesian ? labelsId[label] || label : labelsEn[label] || label}</Link>)}</div></div>)}
        <Link href={localize("/about")} className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">{isIndonesian ? "Tentang" : "About"}</Link>
        <div className="flex items-center rounded-lg border border-slate-200 p-1 text-xs font-bold" aria-label={isIndonesian ? "Pilih bahasa" : "Choose language"}>
          <Link href={`/id${languagePath === "/" ? "" : languagePath}`} className={`rounded px-2 py-1 ${isIndonesian ? "bg-slate-950 text-white" : "text-slate-500 hover:text-slate-950"}`}>ID</Link>
          <span className="px-0.5 text-slate-300">/</span>
          <Link href={languagePath} className={`rounded px-2 py-1 ${!isIndonesian ? "bg-slate-950 text-white" : "text-slate-500 hover:text-slate-950"}`}>EN</Link>
        </div>
        <Link href={participant ? "/dashboard" : "/login"} className={`ml-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${participant ? "bg-emerald-700 hover:bg-emerald-800" : "bg-slate-950 hover:bg-amber-700"}`}>{participant ? (isIndonesian ? "Dasbor" : "Dashboard") : (isIndonesian ? "Masuk Peserta" : "Participant Login")}</Link>
      </div>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={isIndonesian ? (open ? "Tutup navigasi" : "Buka navigasi") : (open ? "Close navigation" : "Open navigation")} aria-expanded={open} aria-controls="mobile-navigation" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 xl:hidden">{open ? <X size={21} /> : <Menu size={21} />}</button>
    </nav>
    <div id="mobile-navigation" className={`${open ? "block" : "hidden"} border-t border-slate-200 bg-white xl:hidden`}><div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6"><div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2"><span className="text-sm font-semibold text-slate-600">{isIndonesian ? "Bahasa" : "Language"}</span><div className="flex items-center gap-2 text-sm font-bold"><Link href={`/id${languagePath === "/" ? "" : languagePath}`} onClick={close} className={isIndonesian ? "text-amber-700" : "text-slate-500"}>ID</Link><span className="text-slate-300">/</span><Link href={languagePath} onClick={close} className={!isIndonesian ? "text-amber-700" : "text-slate-500"}>EN</Link></div></div><Link href={localize("/")} onClick={close} className="block rounded-lg bg-amber-50 px-3 py-3 font-semibold text-amber-900">{isIndonesian ? "Beranda" : "Home"}</Link><div className="grid grid-cols-2 gap-2"><Link href={localize("/about")} onClick={close} className="rounded-lg border border-slate-300 px-3 py-3 text-center font-semibold">{isIndonesian ? "Tentang" : "About"}</Link><Link href={participant ? "/dashboard" : "/login"} onClick={close} className="rounded-lg bg-slate-950 px-3 py-3 text-center font-semibold text-white">{participant ? (isIndonesian ? "Dasbor" : "Dashboard") : isIndonesian ? "Masuk Peserta" : "Participant Login"}</Link></div>{groups.map((group) => <details key={isIndonesian ? labelsId[group.label] : labelsEn[group.label] || group.label} className="rounded-lg border border-slate-200"><summary className="cursor-pointer px-3 py-3 font-semibold text-slate-800">{isIndonesian ? labelsId[group.label] : labelsEn[group.label] || group.label} · {isIndonesian ? group.helperId : group.helper}</summary><div className="border-t border-slate-100 p-2">{group.items.map(([label, href]) => <Link key={href} href={localize(href)} onClick={close} className="block rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-amber-50">{isIndonesian ? labelsId[label] || label : labelsEn[label] || label}</Link>)}</div></details>)}</div></div>
  </header>;
}
