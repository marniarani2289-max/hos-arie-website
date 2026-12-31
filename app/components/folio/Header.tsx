"use client";
import { useRef, useState } from "react";
import { journals } from "@/lib/journals";
import Icon from "./Icon";
import "./folio.css";

type Entry = [string, string];
type Group = [string, Entry[]];

export default function Header({
  id,
  member,
}: {
  id: boolean;
  member: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const t = (en: string, ind: string) => (id ? ind : en);
  const prefix = id ? "/id" : "";
  const main: Entry[] = [
    [t("Research", "Riset"), prefix + "/research"],
    [t("Publications", "Publikasi"), prefix + "/publications"],
    [t("Teaching", "Kelas"), "#programmes"],
    [t("About", "Profil"), prefix + "/about"],
  ];
  const sections: Group[] = [
    [
      t("Overview", "Beranda"),
      [
        ...main,
        [t("Contact", "Kontak"), prefix + "/contact"],
        [t("Books", "Buku"), "/books"],
        [t("Opinions", "Opini"), "/opinions"],
        [t("Digital archive", "Arsip digital"), "/digital-archive"],
        [t("Gallery", "Galeri"), "/gallery"],
      ],
    ],
    [
      t("Teaching & learning", "Pembelajaran"),
      [
        ["Raja Ali Haji Institute", "/raja-ali-haji"],
        [t("Law courses", "Kuliah hukum"), "/kuliah"],
        [t("Gurindam study", "Belajar Gurindam"), "/gurindam"],
        [t("ALTER learning space", "Ruang belajar ALTER"), "/belajar"],
        ["Blue Education", "/blue-education"],
        [
          t("Strategic leadership", "Manajemen kepemimpinan strategis"),
          "/kelas/manajemen-kepemimpinan-strategis",
        ],
        [
          t("Coaching & mentoring", "Pelatihan dan pendampingan"),
          "/coaching-mentoring",
        ],
        [t("AI training", "Pelatihan AI"), "/pelatihan-ai"],
      ],
    ],
    [
      t("Journals & forums", "Jurnal dan forum"),
      [
        [t("All journals", "Semua jurnal"), "/journals"],
        ...journals.map((j) => [j.code + " · " + j.name, j.url] as Entry),
        ["BIAF · Batam International Academic Forum", "/biaf"],
      ],
    ],
    [
      t("Career & public service", "Karier dan pengabdian"),
      [
        [t("Career overview", "Riwayat karier"), "/karier"],
        [
          t("Education portfolio", "Portofolio pendidikan"),
          "/portofolio-pendidikan",
        ],
        [t("Journalism", "Wartawan"), "/karier#wartawan"],
        [t("Academic work", "Dosen dan akademisi"), "/karier#akademisi"],
        [t("DKPP & elections", "DKPP dan kepemiluan"), "/dkpp"],
        [
          t("Constitutional judge · Aspiration", "Hakim konstitusi · Aspirasi"),
          "/karier#hakim-konstitusi",
        ],
        [
          t("Prosecutorial Commission · Interest", "Komisi Kejaksaan · Minat"),
          "/karier#komisi-kejaksaan",
        ],
        [t("Public service", "Pelayanan publik"), "/karier#pelayanan-publik"],
      ],
    ],
    [
      t("Digital projects", "Proyek digital"),
      [
        [
          t("AI & Digital Systems Lab", "Laboratorium AI dan sistem digital"),
          "/ai-lab",
        ],
        ["LexNusa Legal AI", "/lexnusa"],
        ["LEX-EVAL™", "/lexnusa/lex-eval"],
        ["SIMAKS", "/simak"],
        ["Hukum Preneur", "/hukumpreneur"],
        [
          t("Constitutional justice", "Keadilan konstitusional"),
          "/constitutional-justice",
        ],
      ],
    ],
    [
      t("Organisations", "Organisasi"),
      [
        ["Hizbul Wathan Kepri", "/hw-kepri"],
        ["PW Persis Kepri", "/persis-kepri"],
        ["ISMI Kepri", "/ismi-kepri"],
        ["KAHMI Kepri", "/kahmi-kepri"],
        ["DDII Kepri", "/ddii-kepri"],
      ],
    ],
  ];
  const term = query.toLowerCase().trim();
  const visible = sections
    .map(([title, items]) => ({
      title,
      items: items.filter(([name, href]) =>
        (title + " " + name + " " + href).toLowerCase().includes(term),
      ),
    }))
    .filter((g) => g.items.length);
  const count = visible.reduce((n, g) => n + g.items.length, 0);
  const close = () => dialog.current?.close();
  const memberLink = (
    <a className="hs-member" href={member ? "/dashboard" : "/login"}>
      {member
        ? t("Dashboard", "Dasbor")
        : t("Participant login", "Masuk peserta")}
      <Icon />
    </a>
  );
  return (
    <header id="top" className="hs hs-header" lang={id ? "id" : "en"}>
      <a className="hs-skip" href="#intro">
        {t("Skip to content", "Langsung ke isi")}
      </a>
      <div className="hs-wrap hs-bar">
        <a className="hs-brand" href="#top" aria-current="page">
          <svg
            width="32"
            height="32"
            aria-hidden="true"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                transform={"rotate(" + deg + " 16 16)"}
                fillRule="evenodd"
                d="M16 0 19.5 7 16 13 12.5 7ZM16 4 14.75 7 16 9.5 17.25 7Z"
              />
            ))}
            <path d="m16 13 3 3-3 3-3-3z" />
          </svg>
          <span>Dr. Hos Arie Sibarani</span>
        </a>
        <nav aria-label={t("Main", "Utama")}>
          {main.map(([text, url]) => (
            <a href={url} key={url}>
              {text}
            </a>
          ))}
        </nav>
        <div className="hs-tools">
          <div
            className="hs-lang"
            role="group"
            aria-label={t("Language", "Bahasa")}
          >
            {["en", "id"].map((l) => (
              <a
                key={l}
                lang={l}
                hrefLang={l}
                href={l === "id" ? "/id" : "/"}
                data-locale={l}
                aria-label={l === "en" ? "English" : "Bahasa Indonesia"}
                aria-current={(id ? "id" : "en") === l ? "true" : undefined}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button
            className="hs-trigger"
            type="button"
            aria-haspopup="dialog"
            aria-controls="hs-directory"
            aria-label={t("Site menu", "Menu situs")}
            onClick={() => dialog.current?.showModal()}
          >
            <Icon name="list" />
            <span>Menu</span>
          </button>
        </div>
      </div>
      <dialog
        id="hs-directory"
        ref={dialog}
        aria-labelledby="hs-menu-title"
        onClose={() => {
          setQuery("");
          dialog.current?.scrollTo(0, 0);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="hs-panel">
          <div className="hs-sticky">
            <div className="hs-split">
              <h2 id="hs-menu-title">{t("Site menu", "Menu situs")}</h2>
              <button
                className="hs-close"
                type="button"
                aria-label={t("Close menu", "Tutup menu")}
                onClick={close}
              >
                <Icon name="x" />
              </button>
            </div>
            <label className="hs-field">
              <Icon name="magnifying-glass" />
              <input
                ref={search}
                type="search"
                value={query}
                placeholder={t("Find a page", "Cari halaman")}
                aria-label={t("Find a page", "Cari halaman")}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="hs-split">
              {memberLink}
              <span role="status">
                {term
                  ? count + t(count === 1 ? " match" : " matches", " hasil")
                  : ""}
              </span>
            </div>
          </div>
          {!count && (
            <div className="hs-empty">
              <p>
                {t("No pages match your search.", "Halaman tidak ditemukan.")}
              </p>
              <button
                className="hs-link"
                type="button"
                onClick={() => {
                  setQuery("");
                  search.current?.focus();
                }}
              >
                {t("Show all pages", "Tampilkan semua halaman")}
                <Icon />
              </button>
            </div>
          )}
          <div className="hs-grid">
            {visible.map(({ title, items }) => (
              <section key={title}>
                <h3>{title}</h3>
                {items.map(([text, url]) => (
                  <a key={url} href={url} onClick={close}>
                    {text}
                    {url.startsWith("https") && <Icon name="arrow-up-right" />}
                  </a>
                ))}
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
