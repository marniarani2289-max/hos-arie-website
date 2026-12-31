"use client";

import Footer from "../folio/Footer";
import Link from "next/link";
import { Allura } from "next/font/google";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, GraduationCap } from "lucide-react";
import styles from "./FooterV3.module.css";

const handwriting = Allura({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

function YouTube() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="1.5" y="5" width="21" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10 8.5v7l6-3.5Z" fill="currentColor" />
    </svg>
  );
}

function Instagram() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="18" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Facebook() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 22v-9h3.2l.5-3.6H14V7c0-1.1.35-1.8 1.9-1.8H18V2.1L15 2c-3.1 0-5 1.9-5 5.2v2.2H7V13h3v9Z" />
    </svg>
  );
}

const socialLinks = [
  { name: "Google Scholar", href: "https://scholar.google.com/citations?user=teno_PYAAAAJ&hl=en", icon: GraduationCap },
  { name: "YouTube", href: "https://www.youtube.com/@hukumpreneur", icon: YouTube },
  { name: "Instagram", href: "https://www.instagram.com/hossibarani/", icon: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/hossibarani/", icon: Facebook },
];

type Group = {
  title: string;
  links: readonly (readonly [label: string, href: string])[];
};

type FooterProps = {
  groups?: Group[];
  owner?: string;
  notice?: string;
};

function siteGroups(id: boolean, prefix: string): Group[] {
  return [
    {
      title: id ? "Akademik" : "Academic",
      links: [
        [id ? "Profil" : "Profile", prefix + "/about"],
        [id ? "Penelitian" : "Research", prefix + "/research"],
        [id ? "Publikasi" : "Publications", prefix + "/publications"],
        [id ? "Perkuliahan" : "Courses", "/kuliah"],
        [id ? "Portofolio pendidikan" : "Education portfolio", "/portofolio-pendidikan"],
        [id ? "Jurnal RAHRN" : "RAHRN journals", "/journals"],
      ],
    },
    {
      title: id ? "Sistem Digital" : "Digital Systems",
      links: [
        ["AI & Digital Systems Lab", "/ai-lab"],
        ["SIMAKS", "/simak"],
        ["LexNusa Legal AI", "/lexnusa"],
        ["LEX-EVAL™", "/lexnusa/lex-eval"],
        [id ? "Pelatihan AI" : "AI training", "/pelatihan-ai"],
        [id ? "Kelas Raja Ali Haji" : "Raja Ali Haji Learning", "/raja-ali-haji/programmes/pemikiran-raja-ali-haji"],
      ],
    },
    {
      title: id ? "Kelembagaan" : "Institutions",
      links: [
        ["Raja Ali Haji Institute", "/raja-ali-haji"],
        ["Hizbul Wathan Kepri", "/hw-kepri"],
        ["Persis Kepri", "/persis-kepri"],
        ["ISMI Kepri", "/ismi-kepri"],
        ["BIAF", "/biaf"],
        ["Constitutional Justice", "/constitutional-justice"],
        ["Hukum Preneur", "/hukumpreneur"],
      ],
    },
  ];
}

function motto(path: string) {
  if (path === "/portofolio-pendidikan") return ["Menata bukti.", "Menguatkan pembelajaran."];
  if (path.startsWith("/ai-lab")) return ["Mengembangkan teknologi.", "Menjaga kemanusiaan."];
  if (path === "/raja-ali-haji") return ["Membaca warisan.", "Membangun peradaban."];
  if (path === "/constitutional-justice") return ["Merawat konstitusi.", "Menegakkan keadilan."];
  return ["Merawat ilmu.", "Mengabdi pada peradaban."];
}

export default function FooterV3({ groups, owner = "Dr. Hos Arie Sibarani", notice }: FooterProps) {
  const path = usePathname();
  if (!groups && (path === "/" || path === "/id")) {
    return <Footer id={path === "/id"} />;
  }

  const prefix = path === "/id" || path.startsWith("/id/") ? "/id" : "";
  const id = !!prefix || path === "/portofolio-pendidikan" || path.startsWith("/ai-lab") || path === "/raja-ali-haji";
  const [first, second] = motto(path);
  const contact = path === prefix + "/contact" ? "mailto:riesib8@gmail.com" : prefix + "/contact";

  return (
    <footer className={styles.footer} lang={id ? "id" : "en"}>
      <div className={styles.inner}>
        <div className={styles.intro} id={path === "/" || path === "/id" ? "contact" : undefined}>
          <div className={styles.quote} lang="id">
            <p>{first}<br />{second}</p>
            <span className={handwriting.className} aria-hidden="true">Hos Arie Sibarani</span>
          </div>
          <div className={styles.contact}>
            <h2>{id ? "Ruang Kolaborasi" : "Collaboration"}</h2>
            <p>{id
              ? "Saya terbuka untuk kerja sama di bidang pendidikan, hukum, dan teknologi digital."
              : "I welcome collaborations in education, law and digital technology."}</p>
            <Link className={styles.button} href={contact}>
              {id ? "Hubungi saya" : "Contact me"} <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.directory}>
          <div className={styles.profile}>
            <Link className={styles.name} href={prefix + "/about"}>Dr. Hos Arie Sibarani</Link>
            <p>{id ? "Akademisi, praktisi hukum, dan peneliti." : "Academic, legal practitioner and researcher."}</p>
            <div className={styles.socials}>
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" title={name}
                  aria-label={name + (id ? " (tab baru)" : " (new tab)")}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          {(groups ?? siteGroups(id, prefix)).map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} aria-current={href === path ? "page" : undefined}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {notice && <p className={styles.notice}>{notice}</p>}
        <div className={styles.base}>
          <p>© {new Date().getFullYear()} {owner}</p>
          <a href="#top">{id ? "Kembali ke atas" : "Back to top"} <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
