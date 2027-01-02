import BudayaCetakFeature from "@/app/components/BudayaCetakFeature";
import RetehVideo from "@/app/components/RetehVideo";
import TuhfatFeature from "@/app/components/TuhfatFeature";
import { institutePilot } from "@/lib/programmes/catalogue";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Landmark,
  Library,
  Network,
  PlayCircle,
  ScrollText,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Raja Ali Haji Institute",
  description:
    "Raja Ali Haji Institute is a centre for informal learning, research, and the development of Raja Ali Haji's thought and Malay civilisation.",
  keywords: [
    "Raja Ali Haji Institute",
    "Raja Ali Haji",
    "Malay thought",
    "Malay civilisation",
    "Malay constitutional thought",
    "Malay Ethical Constitutionalism",
    "informal learning",
    "digital archive",
  ],
  alternates: { canonical: "/raja-ali-haji" },
  openGraph: {
    title: "Raja Ali Haji Institute",
    description:
      "A centre for Raja Ali Haji studies, informal learning, research, and Malay civilisation.",
    url: "https://www.hossibarani.com/raja-ali-haji",
    type: "website",
  },
};

const pillars = [
  {
    icon: GraduationCap,
    label: "Learning",
    title: "Open and Informal Learning",
    description:
      "Accessible courses, public lectures, guided readings, and scholarly conversations that bring Raja Ali Haji's intellectual legacy to wider audiences.",
  },
  {
    icon: Landmark,
    label: "Research",
    title: "An Intellectual Research Centre",
    description:
      "Original and collaborative research on Raja Ali Haji, Malay constitutional thought, ethical governance, language, literature, and civilisation.",
  },
  {
    icon: Library,
    label: "Knowledge Centre",
    title: "A Living Digital Repository",
    description:
      "A growing home for manuscripts, commentaries, modules, recordings, bibliographies, and research resources for future generations.",
  },
];

const courses = [
  {
    number: "01",
    category: "Open Learning Programme",
    title: "Foundations of Raja Ali Haji's Thought",
    description:
      "A structured introduction to Raja Ali Haji, the Riau-Lingga world, Gurindam Dua Belas, his principal works, and the continuing relevance of his ideas.",
    lessons: "8 of 8 modules available",
    status: "Modules available",
    href: "/raja-ali-haji/programmes/pemikiran-raja-ali-haji",
  },
  {
    number: "02",
    category: "Ethics and Character",
    title: "Gurindam Dua Belas: Ethics for Public Life",
    description:
      "A guided reading of Gurindam Dua Belas as a framework for personal character, leadership, social responsibility, and public ethics.",
    lessons: "6 learning sessions",
    status: "Planned",
    href: null,
  },
  {
    number: "03",
    category: "Governance and Law",
    title: "Malay Ethical Constitutionalism",
    description:
      "A study of authority, consultation, accountability, justice, and the ethical limits of power in Raja Ali Haji's political writings.",
    lessons: "8 learning sessions",
    status: "Planned",
    href: null,
  },
];

const thoughtAreas = [
  "Ethical authority and legitimate government",
  "Consultation and shared responsibility",
  "Accountability and the duties of public office",
  "Justice and the moral limits of power",
  "Language, literature, and Malay intellectual history",
  "Islam, character, and public civilisation",
];

const programmes = [
  {
    icon: PlayCircle,
    title: "Online Courses",
    text: "Structured courses with video lessons, readings, reflections, discussions, progress tracking, and digital certificates.",
  },
  {
    icon: Users,
    title: "Public Lectures",
    text: "Open lectures and conversations with scholars, cultural thinkers, writers, and community leaders from across the Malay world.",
  },
  {
    icon: ScrollText,
    title: "Manuscript Studies",
    text: "Reading groups and learning resources dedicated to Malay-Jawi texts, transcription, interpretation, and intellectual history.",
  },
  {
    icon: Network,
    title: "Research Network",
    text: "Collaborative projects, fellowships, visiting scholars, and institutional partnerships that connect local knowledge with global scholarship.",
  },
];

const archiveItems = [
  { icon: ScrollText, label: "Primary Texts", value: "Manuscripts and editions" },
  { icon: FileText, label: "Research Library", value: "Articles and working papers" },
  { icon: PlayCircle, label: "Media Archive", value: "Lectures and conversations" },
  { icon: BookOpen, label: "Learning Resources", value: "Modules and reading guides" },
];

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.28em] ${light ? "text-amber-300" : "text-amber-700"}`}>
      {children}
    </p>
  );
}

export default function RajaAliHajiInstitutePage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-20 text-white sm:px-6 md:py-28 lg:px-8 lg:py-32">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_85%_15%,rgba(180,83,9,0.22),transparent_28%),radial-gradient(circle_at_10%_85%,rgba(30,41,59,0.9),transparent_36%)]" />
        <div className="absolute -right-28 -top-36 -z-10 h-[32rem] w-[32rem] rounded-full border border-amber-500/15" />
        <div className="absolute -right-12 -top-20 -z-10 h-[22rem] w-[22rem] rounded-full border border-amber-500/10" />

        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-amber-400/25 bg-amber-300/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <Eyebrow light>A Living Lab of Malay Civilisation</Eyebrow>
          </div>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="font-academic text-xl text-amber-300 sm:text-2xl">Raja Ali Haji Institute</p>
              <h1 className="mt-5 max-w-5xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Learning from Raja Ali Haji. Shaping the future of Malay thought.
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
                A centre for informal learning, research, and knowledge dedicated
                to developing Raja Ali Haji&apos;s intellectual legacy and bringing
                Malay thought into contemporary and global conversations.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/raja-ali-haji/pilot-cohort" className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-4 font-semibold text-white transition hover:bg-amber-500">
                  Pilot Cohort 1 <ArrowRight size={18} />
                </Link>
                <Link href="/raja-ali-haji/programmes/pemikiran-raja-ali-haji" className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-4 font-semibold text-white transition hover:bg-amber-500">
                  Mulai Belajar <ArrowRight size={18} />
                </Link>
                <Link href="/login" className="inline-flex items-center rounded-xl border border-amber-300/50 bg-amber-300/10 px-6 py-4 font-semibold text-amber-100 transition hover:bg-amber-300/20">
                  Masuk Peserta
                </Link>
                <a href="#jurnal-jmcs" className="inline-flex items-center gap-2 rounded-xl border border-amber-300/50 bg-amber-300/10 px-6 py-4 font-semibold text-amber-100 transition hover:bg-amber-300/20">
                  Jurnal JMCS <BookOpen size={18} aria-hidden="true" />
                </a>
                <Link href="#about-institute" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-semibold text-white transition hover:border-amber-300/50 hover:bg-white/10">
                  Discover the Institute
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center gap-8 lg:items-stretch">
              <div className="relative mx-auto w-full max-w-[25rem]">
                <div className="absolute inset-12 rounded-full bg-amber-500/10 blur-3xl" />
                <Image
                  src="/images/raja-ali-haji-logo-hero-v2.png"
                  alt="Raja Ali Haji Institute Jawi emblem"
                  width={1200}
                  height={1200}
                  priority
                  className="relative h-auto w-full drop-shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
                />
              </div>

              <aside className="border-l border-amber-400/40 pl-6 lg:pl-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                  Our proposition
                </p>
                <p className="mt-4 font-academic text-xl leading-9 text-slate-200">
                  Raja Ali Haji is not only a figure of the past. His works remain
                  a living source for ethics, governance, language, identity, and civilisation.
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="dari-kopra-ke-peradaban" lang="id" aria-labelledby="kopra-title" className="scroll-mt-24 border-b border-stone-200 bg-[#faf8f2] px-5 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Video pembelajaran · Sejarah ekonomi Melayu</Eyebrow>
          <h2 id="kopra-title" className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Dari Kopra ke Peradaban</h2>
          <p className="mt-4 text-xl leading-8 text-amber-900">Jejak Ekonomi dan Intelektual Kesultanan Riau-Lingga</p>
          <p className="mt-3 font-semibold text-slate-700">Dr. Hos Arie Sibarani, S.H., M.H.</p>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <div className="aspect-video overflow-hidden rounded-2xl bg-slate-950 shadow-lg">
                <iframe className="h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/Jyb6FmKL4SA" title="Dari Kopra ke Peradaban — video pembelajaran" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
              </div>
              <a href="https://youtu.be/Jyb6FmKL4SA" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-amber-800 underline underline-offset-4">Tonton di YouTube <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a>
            </div>
            <aside className="rounded-2xl border border-amber-900/10 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold text-amber-800">21 menit 11 detik · Dialog dan subtitle bahasa Indonesia</p>
              <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-950">Bagaimana kopra Midai ikut membiayai penerbitan karya Raja Ali Haji?</h3>
              <p className="mt-4 leading-7 text-slate-700">Ikuti perjalanan kopra dari kebun kelapa di Pulau Midai, Natuna, hingga ke Singapura. Dialog ini menelusuri cara Syarikat Ahmadi mengelola hasil perdagangan dan peran Al-Ahmadiah Press dalam mencetak <em>Kitab Pengetahuan Bahasa</em>.</p>
            </aside>
          </div>
          <section id="materi-kopra" aria-labelledby="kopra-pdf-title" className="mt-8 scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <h3 id="kopra-pdf-title" className="text-xl font-bold text-slate-950">Materi presentasi Dari Kopra ke Peradaban</h3>
                <p className="mt-1 text-sm text-slate-600">PDF · 25 halaman · 6,8 MB</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a href="/materials/dari-kopra-ke-peradaban.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4">Buka PDF di tab baru ↗</a>
                <a href="/materials/dari-kopra-ke-peradaban.pdf" download="Dari_Kopra_ke_Peradaban_Dr_Hos_Arie_Sibarani.pdf" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800"><FileText size={18} aria-hidden="true" /> Unduh PDF</a>
              </div>
            </div>
            <iframe src="/materials/dari-kopra-ke-peradaban.pdf" title="Pratinjau PDF Dari Kopra ke Peradaban" loading="lazy" className="mt-5 h-[65vh] min-h-80 w-full rounded-lg border border-stone-200" />
          </section>
        </div>
      </section>

      <section id="video-warisan-raja-ali-haji" lang="id" aria-labelledby="warisan-video-title" className="mx-auto mt-10 max-w-6xl scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-800">Video pembelajaran</p>
        <h2 id="warisan-video-title" className="mt-2 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">Raja Ali Haji, Arsitek Bahasa Indonesia</h2>
        <p className="mt-2 text-slate-700">Dr. Hos Arie Sibarani · 22 menit 30 detik · Subtitle bahasa Indonesia · Versi koreksi</p>
        <div className="mt-5 aspect-video overflow-hidden rounded-xl bg-slate-950">
          <video
            className="h-full w-full"
            controls
            playsInline
            preload="metadata"
            aria-label="Raja Ali Haji, Arsitek Bahasa Indonesia — video pembelajaran versi koreksi"
          >
            <source src="/materials/raja-ali-haji-pembelajaran.mp4?v=koreksi-20261230" type="video/mp4" />
            Peramban Anda tidak mendukung pemutar video. Gunakan tautan MP4 di bawah.
          </video>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/materials/raja-ali-haji-pembelajaran.mp4?v=koreksi-20261230" download="Raja_Ali_Haji_Pembelajaran_Koreksi.mp4" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800">
            <Download size={18} aria-hidden="true" /> Unduh video (MP4 · 33,7 MB)
          </a>
          <a href="/materials/raja-ali-haji-pembelajaran.mp4?v=koreksi-20261230" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-amber-800 underline underline-offset-4"><PlayCircle size={18} aria-hidden="true" /> Putar MP4 langsung<span className="sr-only"> (tab baru)</span></a>
          <a href="https://youtu.be/T1FEtAR8eno" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-amber-800 underline underline-offset-4">Tautan YouTube (akses terbatas) <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a>
        </div>
      </section>

      <section lang="id" id="warisan-intelektual-raja-ali-haji" aria-labelledby="warisan-pdf-title" className="mx-auto my-10 max-w-6xl scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <h2 id="warisan-pdf-title" className="text-xl font-bold text-slate-950">Warisan Intelektual Raja Ali Haji</h2>
                <p className="mt-1 text-sm text-slate-600">Dr. Hos Arie Sibarani · PDF · 15 halaman · 22,8 MB</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a href="/materials/warisan-intelektual-raja-ali-haji.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4">Buka PDF di tab baru ↗</a>
                <a href="/materials/warisan-intelektual-raja-ali-haji.pdf" download="Warisan_Intelektual_Raja_Ali_Haji_Dr_Hos_Arie_Sibarani.pdf" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800"><FileText size={18} aria-hidden="true" /> Unduh PDF</a>
              </div>
            </div>
            <iframe src="/materials/warisan-intelektual-raja-ali-haji.pdf#view=FitH" title="Pratinjau PDF Warisan Intelektual Raja Ali Haji" loading="lazy" className="mt-5 h-[65vh] min-h-80 w-full rounded-lg border border-stone-200" />
          </section>

      <section id="video-perjanjian-london-1824" lang="id" aria-labelledby="video-london-title" className="scroll-mt-24 border-b border-stone-200 bg-[#faf8f2] px-5 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Video pembelajaran · Sejarah hukum Melayu</Eyebrow>
          <h2 id="video-london-title" className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Perjanjian London 1824</h2>
          <p className="mt-4 text-xl leading-8 text-amber-900">Antara Cogan dan Traktat</p>
          <p className="mt-3 font-semibold text-slate-700">Dr. Hos Arie Sibarani, S.H., M.H.</p>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <div className="aspect-video overflow-hidden rounded-2xl bg-slate-950 shadow-lg">
                <iframe className="h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/3G4Bgbw-Y0Q" title="Perjanjian London 1824 — video pembelajaran" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
              </div>
              <a href="https://youtu.be/3G4Bgbw-Y0Q" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-amber-800 underline underline-offset-4">Tonton di YouTube <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a>
            </div>
            <aside className="rounded-2xl border border-amber-900/10 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold text-amber-800">14 menit · Dialog dan subtitle bahasa Indonesia</p>
              <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-950">Benarkah Perjanjian London 1824 membelah dunia Melayu?</h3>
              <p className="mt-4 leading-7 text-slate-700">Apa yang berubah bagi Kesultanan Johor-Riau setelah Inggris dan Belanda menandatangani traktat di London? Telusuri peran Engku Putri Raja Hamidah, misi diplomatik Raja Ahmad, dan jaringan ilmu Raja Ali Haji yang terus menghubungkan kedua sisi selat.</p>
              <div className="mt-4 flex flex-wrap gap-x-5">
                <a className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4" href="#perjanjian-london-1824">Baca kajian (PDF)</a>
                <a className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4" href="#antara-cogan-dan-traktat">Lihat slide (PDF)</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="perjanjian-london-1824" lang="id" aria-labelledby="london-title" className="mx-auto my-10 max-w-6xl scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-800">Kajian sejarah Melayu · PDF · 16 halaman</p>
        <h2 id="london-title" className="mt-2 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">Perjanjian London 1824</h2>
        <p className="mt-2 text-lg text-slate-800">Bagaimana dua kekuatan kolonial membelah dunia Melayu</p>
        <p className="mt-2 text-sm text-slate-600">Dr. Hos Arie Sibarani · Raja Ali Haji Research Network (RAHRN)</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <a href="/materials/perjanjian-london-1824/unduh" download="Perjanjian_London_1824_RAHRN.pdf" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800"><Download size={18} aria-hidden="true" /> Unduh PDF</a>
          <a href="/materials/perjanjian-london-1824-rahrn.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4">Buka PDF di tab baru ↗</a>
        </div>
        <iframe src="/materials/perjanjian-london-1824-rahrn.pdf#view=FitH" title="Pratinjau PDF Perjanjian London 1824" loading="lazy" className="mt-5 h-[65vh] min-h-80 w-full rounded-lg border border-stone-200" />
      </section>

      <section id="antara-cogan-dan-traktat" lang="id" aria-labelledby="cogan-title" className="mx-auto my-10 max-w-6xl scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-800">Presentasi hukum · PDF · 18 halaman</p>
        <h2 id="cogan-title" className="mt-2 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">Antara Cogan dan Traktat</h2>
        <p className="mt-2 text-lg text-slate-800">Benturan Konstitusionalisme Adat Melayu dan Perjanjian London 1824</p>
        <p className="mt-2 text-sm text-slate-600">Dr. Hos Arie Sibarani, S.H., M.H. · Raja Ali Haji Research Network (RAHRN)</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <a href="/materials/antara-cogan-dan-traktat/unduh" download="Antara_Cogan_dan_Traktat.pdf" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800"><Download size={18} aria-hidden="true" /> Unduh PDF</a>
          <a href="/materials/antara-cogan-dan-traktat.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4">Buka PDF di tab baru ↗</a>
        </div>
        <iframe src="/materials/antara-cogan-dan-traktat.pdf#view=FitH" title="Pratinjau PDF Antara Cogan dan Traktat" loading="lazy" className="mt-5 h-[65vh] min-h-80 w-full rounded-lg border border-stone-200" />
      </section>

      <section id="riset-audiovisual" className="mx-auto max-w-6xl px-6 py-8">
        <div className="rounded-2xl bg-slate-950 p-7 text-white">
          <h2 className="text-2xl font-bold">Riset audiovisual Melayu</h2>
          <p className="mt-3 text-slate-200">Pilih tema untuk membuka YouTube Intelligence Studio. Telaah data video, susun catatan, lalu ekspor arsip dari perangkat Anda.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            {["Raja Ali Haji", "Kopra Midai dan percetakan Melayu", "Gurindam Dua Belas", "Kesultanan Riau-Lingga"].map(tema => (
              <a key={tema} className="rounded-lg bg-amber-100 px-4 py-3 font-semibold text-slate-950" href={`https://video.hossibarani.com/youtube.html?topik=${encodeURIComponent(tema)}`}>{tema} ↗</a>
            ))}
          </div>
        </div>
      </section>

      <TuhfatFeature />
      <BudayaCetakFeature context="institute" />
      <RetehVideo context="institute" />

      <section id="dari-gurindam-ke-tata-kelola" lang="id" aria-labelledby="gurindam-title" className="scroll-mt-24 border-b border-stone-200 bg-[#faf8f2] px-5 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Video pembelajaran · Etika kepemimpinan</Eyebrow>
          <h2 id="gurindam-title" className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Dari Gurindam ke Tata Kelola</h2>
          <p className="mt-4 text-xl leading-8 text-amber-900">Etika Kekuasaan dalam Pemikiran Raja Ali Haji</p>
          <p className="mt-3 font-semibold text-slate-700">Dr. Hos Arie Sibarani, S.H., M.H.</p>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <div className="aspect-video overflow-hidden rounded-2xl bg-slate-950 shadow-lg">
                <iframe className="h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/6080M-wcyvk" title="Dari Gurindam ke Tata Kelola — video pembelajaran" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
              </div>
              <a href="https://youtu.be/6080M-wcyvk" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-amber-800 underline underline-offset-4">Tonton di YouTube <ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> (tab baru)</span></a>
            </div>
            <aside className="rounded-2xl border border-amber-900/10 bg-white p-6 sm:p-8">
              <BookOpen className="text-amber-700" size={28} aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-bold">Tonton dan baca bersama</h3>
              <p className="mt-4 leading-7 text-slate-600">Pelajari nilai amanah, pengendalian diri, keadilan, dan musyawarah dalam pemikiran Raja Ali Haji sebagai bahan refleksi dan pendidikan kepemimpinan.</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">Kaitannya dengan tata kelola masa kini disajikan sebagai refleksi interpretatif, dengan tetap membedakan konteks sejarah dari konsep pemerintahan modern.</p>
              <a href="/materials/dari-gurindam-ke-tata-kelola.pdf" download className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-amber-800"><FileText size={18} aria-hidden="true" /> Unduh materi PDF</a>
              <a href="/materials/dari-gurindam-ke-tata-kelola.pdf" target="_blank" rel="noopener noreferrer" className="mt-3 flex min-h-11 items-center font-semibold text-amber-800 underline underline-offset-4">Buka PDF di tab baru ↗</a>
            </aside>
          </div>
          <details className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <summary className="cursor-pointer py-2 text-lg font-bold text-slate-900">Baca materi PDF di halaman ini</summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">Jika pratinjau tidak muncul di perangkat Anda, gunakan tombol buka atau unduh PDF di atas.</p>
            <iframe src="/materials/dari-gurindam-ke-tata-kelola.pdf" title="Materi PDF Dari Gurindam ke Tata Kelola" loading="lazy" className="mt-5 h-[65vh] min-h-80 w-full rounded-lg border border-stone-200" />
          </details>
        </div>
      </section>

      <section id="jurnal-jmcs" lang="id" aria-labelledby="jmcs-title" className="scroll-mt-24 border-b border-stone-200 bg-stone-50 px-5 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Jurnal ilmiah · RAHRN</Eyebrow>
            <h2 id="jmcs-title" className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">Journal of Malay Constitutional Studies</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">JMCS menghubungkan pemikiran ketatanegaraan Melayu dengan kajian konstitusi kontemporer, tata kelola, dan hukum publik. Jurnal ini menjadi ruang pengembangan kajian ilmiah yang sejalan dengan perhatian Raja Ali Haji Institute pada etika, keadilan, dan kekuasaan.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href="https://journal.hossibarani.com/jmcs/index" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-slate-950 px-6 py-4 font-semibold text-white transition hover:bg-amber-800">Kunjungi JMCS <ArrowRight size={18} aria-hidden="true" /><span className="sr-only"> (buka tab baru)</span></a>
              <a href="https://journal.hossibarani.com/jmcs/about" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 font-bold text-amber-800 underline underline-offset-4 hover:text-slate-950">Tentang JMCS <ArrowRight size={18} aria-hidden="true" /><span className="sr-only"> (buka tab baru)</span></a>
            </div>
          </div>
          <aside aria-labelledby="jmcs-info-title" className="rounded-2xl border border-amber-900/10 bg-white p-7 shadow-sm sm:p-9">
            <BookOpen size={28} className="text-amber-700" aria-hidden="true" />
            <h3 id="jmcs-info-title" className="mt-5 text-2xl font-bold text-slate-950">Mengenal JMCS</h3>
            <dl className="mt-6 space-y-5">
              <div><dt className="text-sm font-bold text-amber-800">Penerbit</dt><dd className="mt-1 leading-7 text-slate-600">Raja Ali Haji Research Network (RAHRN)</dd></div>
              <div><dt className="text-sm font-bold text-amber-800">Ruang kajian</dt><dd className="mt-1 leading-7 text-slate-600">Hukum tata negara, perbandingan konstitusionalisme, tradisi ketatanegaraan Melayu, tata kelola, dan hak asasi manusia.</dd></div>
            </dl>
            <a href="https://journal.hossibarani.com/jmcs/about/submissions" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 font-bold text-amber-800 underline underline-offset-4 hover:text-slate-950">Panduan penulis <ArrowRight size={18} aria-hidden="true" /><span className="sr-only"> (buka tab baru)</span></a>
          </aside>
        </div>
      </section>

      <section id="jurnal-smck" lang="id" aria-labelledby="smck-title" className="border-b border-amber-900/10 bg-[#faf8f2] px-5 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <Eyebrow>Jurnal dalam persiapan · RAHRN</Eyebrow>
            <h2 id="smck-title" className="mt-4 font-academic text-3xl font-bold text-slate-950">Seri Mahkota Cendekia Kepri</h2>
            <p className="mt-3 text-lg leading-8 text-slate-600">Jurnal Pendidikan, Kebudayaan dan Peradaban. Kajian pendidikan, warisan pengetahuan, dan kehidupan masyarakat Melayu serta kepulauan.</p>
            <p className="mt-3 text-sm text-slate-600">Diterbitkan oleh Raja Ali Haji Research Network. Penerimaan naskah belum dibuka.</p>
          </div>
          <Link href="/smck" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-slate-950 px-6 py-4 font-semibold text-white hover:bg-amber-800 md:self-auto">Mengenal SMCK <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="about-institute" className="scroll-mt-24 px-5 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <Eyebrow>About the Institute</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              A public home for Raja Ali Haji&apos;s intellectual legacy
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Raja Ali Haji Institute is an independent intellectual platform
              established to study, teach, preserve, and develop the thought of
              Raja Ali Haji. It connects historical texts with the questions of
              our time through open education, serious research, and public scholarship.
            </p>
            <p>
              The Institute is designed as a meeting place for students,
              teachers, researchers, public leaders, cultural communities, and
              anyone seeking to understand the ethical and intellectual
              foundations of Malay civilisation.
            </p>
            <div className="grid gap-4 pt-3 sm:grid-cols-2">
              {["Rooted in the Malay world", "Open to global scholarship", "Scholarly yet accessible", "Past knowledge, future relevance"].map((item) => (
                <div key={item} className="flex items-start gap-3 text-base font-semibold text-slate-800">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-amber-700" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-50 px-5 py-20 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Our Three Pillars</Eyebrow>
          <div className="mt-5 flex max-w-4xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Learn. Research. Preserve.</h2>
            <p className="max-w-xl leading-7 text-slate-600">Three connected functions transform intellectual heritage into a living and accessible body of knowledge.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.label} className="group border border-stone-200 bg-white p-7 transition hover:-translate-y-1 hover:border-amber-600/40 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700"><Icon size={24} /></div>
                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">{pillar.label}</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-950">{pillar.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Centre of Thought</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Raja Ali Haji for the contemporary world</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">The Institute approaches Raja Ali Haji as a multidimensional thinker whose works connect ethics, government, law, religion, language, history, and public life.</p>
            <div className="mt-8 border-l-4 border-amber-700 pl-6">
              <p className="font-academic text-xl italic leading-9 text-slate-700">The Malay world is not merely a recipient of ideas, but a source of intellectual and constitutional innovation.</p>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {thoughtAreas.map((area, index) => (
              <div key={area} className="bg-white p-7 sm:min-h-48">
                <p className="text-sm font-bold text-amber-700">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 text-xl font-bold leading-8 text-slate-950">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-amber-200 bg-amber-50 px-5 py-12 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-widest text-amber-800">Guided learning · Pilot Cohort 1</p><h2 className="mt-4 text-3xl font-bold">Learn together and build an assessed portfolio</h2><p className="mt-4 max-w-3xl leading-8 text-slate-700">{institutePilot.dates.en} · {institutePilot.fee.en} · {institutePilot.capacity.en}. Eight modules over four weeks, with facilitator support and a portfolio reviewed by a human assessor.</p><p className="mt-3 leading-7 text-slate-600">The module readings are available now. Guided participation follows the pilot schedule and completion requirements.</p><Link href={institutePilot.href} className="mt-6 inline-flex rounded-xl bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-amber-800">View pilot schedule and requirements →</Link></div></section>

      <section id="courses" className="scroll-mt-24 bg-slate-950 px-5 py-20 text-white sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow light>Informal Learning</Eyebrow>
              <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">Learn deeply, without the boundaries of a formal classroom</h2>
            </div>
            <div className="max-w-lg">
              <p className="leading-7 text-slate-300">Short, flexible, intellectually rigorous programmes designed for learners from different educational and professional backgrounds.</p>
              <span className="mt-5 inline-flex rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Learning platform now open</span>
            </div>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {courses.map((course) => {
              const content = <>
                <div className="flex items-center justify-between gap-5">
                  <span className="font-academic text-3xl text-amber-300">{course.number}</span>
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${course.href ? "border-emerald-300/40 bg-emerald-300/10 text-emerald-300" : "border-white/10 text-slate-300"}`}>{course.status}</span>
                </div>
                <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{course.category}</p>
                <h3 className="mt-4 text-2xl font-bold leading-9">{course.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{course.description}</p>
                <div className="mt-auto border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-sm text-slate-400"><CalendarDays size={17} /> {course.lessons}</div>
                  {course.href && <span className="mt-5 inline-flex items-center gap-2 font-semibold text-amber-300">Start Learning <ArrowRight size={17} /></span>}
                </div>
              </>;
              return course.href ? (
                <Link key={course.number} href={course.href} className="flex min-h-[26rem] flex-col border border-amber-400/30 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:border-amber-300 hover:bg-white/[0.09] sm:p-8">{content}</Link>
              ) : (
                <article key={course.number} className="flex min-h-[26rem] flex-col border border-white/10 bg-white/[0.04] p-7 sm:p-8">{content}</article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>Institute Programmes</Eyebrow>
          <h2 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">An intellectual ecosystem beyond the classroom</h2>
          <div className="mt-12 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {programmes.map((programme) => {
              const Icon = programme.icon;
              return (
                <article key={programme.title} className="grid grid-cols-[3rem_1fr] gap-5 border-t border-slate-200 py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-amber-300"><Icon size={22} /></div>
                  <div><h3 className="text-2xl font-bold text-slate-950">{programme.title}</h3><p className="mt-3 leading-7 text-slate-600">{programme.text}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-amber-50 px-5 py-20 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <Eyebrow>Digital Knowledge Centre</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Preserving knowledge. Expanding access.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">The Institute will develop a curated digital environment where primary texts, scholarship, teaching materials, and public conversations can be discovered together.</p>
            <Link href="/#digital-archive" className="mt-8 inline-flex items-center gap-2 font-bold text-amber-800 transition hover:text-slate-950">Visit the existing Digital Archive <ArrowRight size={18} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {archiveItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="border border-amber-900/10 bg-white p-7 shadow-sm">
                  <Icon className="text-amber-700" size={25} />
                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">{item.label}</p>
                  <p className="mt-2 font-academic text-xl font-bold text-slate-950">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div><Eyebrow>Roadmap 2026–2030</Eyebrow><h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">From platform to global reference centre</h2></div>
          <div>
            {[
              ["2026", "Learning Platform & Pilot Cohort", `Eight modules and learner accounts are available. The inaugural guided pilot cohort is scheduled for ${institutePilot.dates.en}, with assessed portfolios and certificate requirements.`],
              ["2027", "Programme Expansion", "Additional course pathways, facilitator support, cohort management, and institutional dashboards."],
              ["2028", "Research and Fellowship", "Collaborative projects, visiting scholars, fellowships, and working-paper series."],
              ["2029–2030", "Malay World Network", "Regional partnerships, digital collections, and an internationally connected centre for Malay civilisation."],
            ].map(([year, title, text]) => (
              <article key={year} className="grid gap-3 border-t border-slate-200 py-7 sm:grid-cols-[7rem_11rem_1fr] sm:gap-6">
                <p className="font-academic text-xl font-bold text-amber-700">{year}</p><h3 className="font-bold text-slate-950">{title}</h3><p className="leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


