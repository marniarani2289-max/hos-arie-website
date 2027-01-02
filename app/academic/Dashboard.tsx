"use client";
import { Monitor, Signals } from "./Monitor";
import IndexLog from "./IndexLog";
import KnowledgeStudio from "./KnowledgeStudio";
import { timeline } from "./knowledge";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Download,
  RefreshCw,
  Search,
  Printer,
  Check,
  Network,
  BookOpen,
  Radar,
  Fingerprint,
  ChartColumn,
  Copy,
} from "lucide-react";
import { articles } from "./catalog";
import { directory } from "./directory";
import Image from "next/image";
import {
  records,
  team,
  author,
  university,
  duplicate,
  metrics,
  proof,
  doiLink,
  key,
  norm,
  extract,
  validLink,
} from "./model";
type Counts = Record<string, number>;
type Entry = {
  doi: string;
  engine: string;
  date: string;
  result: string;
  url: string;
};
const profileLogos: Record<string, { src: string; width: number; height: number }> = {
  "GARUDA": { src: "/images/academic-identities/garuda.webp", width: 448, height: 178 },
  "SINTA": { src: "/images/academic-identities/sinta.webp", width: 424, height: 198 },
  "Google Scholar": { src: "/images/academic-identities/google-scholar.webp", width: 308, height: 126 },
  "ORCID": { src: "/images/academic-identities/orcid.webp", width: 388, height: 168 },
  "Scopus Author ID": { src: "/images/academic-identities/scopus.webp", width: 324, height: 304 },
  "Web of Science": { src: "/images/academic-identities/web-of-science.webp", width: 406, height: 168 },
  "OpenAlex": { src: "/images/academic-identities/openalex.webp", width: 336, height: 104 },
  "ResearchGate": { src: "/images/academic-identities/researchgate.svg", width: 84, height: 84 },
  "Scholarly Index": { src: "/images/academic-identities/scholarly-index.svg", width: 84, height: 84 },
};
const memory = "rahrn-academic-v1";
const engines = ["ChatGPT Search", "Perplexity", "Google AI", "Copilot"];
const results = ["cited", "mentioned", "absent"];
const years = Array.from(
  {
    length:
      Math.max(...records.map((p) => +p.year)) -
      Math.min(...records.map((p) => +p.year)) +
      1,
  },
  (_, i) => Math.min(...records.map((p) => +p.year)) + i,
);
const annual = years.map((y) => records.filter((p) => +p.year === y).length);
const suspects = duplicate(articles);
function download(filename: string, data: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([data], { type: "text/plain;charset=utf-8" }),
  );
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export default function Dashboard({ id }: { id: boolean }) {
  const t = (a: string, b: string) => (id ? a : b);
  const [counts, setCounts] = useState<Counts>({}),
    [stamp, setStamp] = useState(""),
    [loading, setLoading] = useState(true),
    [retry, setRetry] = useState(0);
  const [logs, setLogs] = useState<Entry[]>([]),
    [storageError, setStorageError] = useState(false);
  const [query, setQuery] = useState(""),
    [year, setYear] = useState(""),
    [who, setWho] = useState(""),
    [test, setTest] = useState(""),
    [doi, setDoi] = useState(records[0].doi),
    [copied, setCopied] = useState(false),
    [note, setNote] = useState("");
  const [sort, setSort] = useState("year");
  const focus = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(memory) || "[]");
      if (Array.isArray(data))
        setLogs(
          data.filter(
            (e) =>
              e &&
              records.some((p) => p.doi === e.doi) &&
              engines.includes(e.engine) &&
              results.includes(e.result) &&
              typeof e.date === "string" &&
              typeof e.url === "string" &&
              (!e.url || validLink(e.url)),
          ),
        );
    } catch {
      setStorageError(true);
    }
  }, []);
  useEffect(() => {
    let active = true;
    const ctrl = new AbortController();
    async function update() {
      setLoading(true);
      const nums: Counts = {};
      for (const p of records) {
        if (!active) return;
        try {
          const res = await fetch("https://api.crossref.org/works/" + p.doi, {
            signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(8000)]),
            referrerPolicy: "no-referrer",
          });
          if (res.status === 429 || res.status === 403) break;
          if (res.ok) {
            const value = extract((await res.json()).message, p);
            if (value !== null) nums[p.doi] = value;
          }
        } catch {
          if (!active) return;
        }
        if (active) setCounts({ ...nums });
        await new Promise((r) => setTimeout(r, 250));
      }
      if (active) {
        setCounts(nums);
        setStamp(new Date().toLocaleString(id ? "id-ID" : "en-GB"));
        setLoading(false);
      }
    }
    void update();
    return () => {
      active = false;
      ctrl.abort();
    };
  }, [retry, id]);
  const n = Object.keys(counts).length;
  const [total, h, i10] =
    n === records.length ? metrics(Object.values(counts)) : ["—", "—", "—"];
  const visible = records
    .filter(
      (p) =>
        (!year || p.year === year) &&
        (!who || p.authors.split(", ").includes(who)) &&
        [p.title, p.journal, p.authors, p.doi]
          .join(" ")
          .toLowerCase()
          .includes(key(query)),
    )
    .sort((a, b) =>
      sort === "year"
        ? +b.year - +a.year
        : (counts[b.doi] ?? -1) - (counts[a.doi] ?? -1),
    );
  const matches = records.filter(
    (p) => key(test) === key(p.doi) || norm(test) === norm(p.title),
  );
  const paper = records.find((a) => a.doi === doi)!;
  const prompt =
    t("Temukan sumber asli artikel", "Find the original source for") +
    " “" +
    paper.title +
    "”. " +
    t(
      "Cantumkan DOI dan tautan penerbit.",
      "Include its DOI and publisher link.",
    );
  const tr = [
    t("Dikutip", "Cited"),
    t("Disebut", "Mentioned"),
    t("Tidak muncul", "Absent"),
  ];
  const profiles = directory(id);
  const reset = () => {
    setYear("");
    setQuery("");
    setWho("");
  };
  function save(list: Entry[]) {
    setLogs(list);
    try {
      localStorage.setItem(memory, JSON.stringify(list));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  const nav = [
    [t("Ringkasan", "Overview"), "summary"],
    [t("Indeks", "Index"), "monitor"],
    [t("Publikasi", "Publications"), "works"],
    [t("Kolaborasi", "Collaborations"), "collab"],
    [t("Identitas", "Profiles"), "profiles"],
    [t("Knowledge Graph", "Knowledge Graph"), "knowledge"],
    [t("Penemuan DOI", "DOI discovery"), "discovery"],
    [t("Dampak", "Impact"), "impact"],
    [t("Kepakaran", "Expertise"), "expertise"],
    [t("CV & QR", "CV & QR"), "academic-cv"],
    [t("Guru Besar", "Professorship"), "professorship"],
    [t("Visibilitas AI", "AI visibility"), "visibility"],
  ];
  function toPapers() {
    document.getElementById("works")?.scrollIntoView();
    focus.current?.focus({ preventScroll: true });
  }
  return (
    <div className="rah" lang={id ? "id" : "en"}>
      <div className="raHero">
        <div className="raWrap">
          <div className="raLine">
            <span className="raTag">
              RAHRN · {t("DASBOR AKADEMIK", "RESEARCH DASHBOARD")}{" "}
              <small>3.0</small>
            </span>
            <a
              href={id ? "/academic" : "/id/academic"}
              hrefLang={id ? "en" : "id"}
            >
              {id ? "English" : "Bahasa Indonesia"} ↗
            </a>
          </div>
          <h1>{author}</h1>
          <p>
            {university} · {t("Ilmu Hukum", "Law")} ·{" "}
            {t("Kepulauan Riau", "Riau Islands")}
          </p>
          <div className="raActions">
            <a href={id ? "/id/academic/intelligence" : "/academic/intelligence"}>
              {t("Pusat Intelijen Riset RAHRN", "RAHRN Research Intelligence Center")} →
            </a>
            <a href={id ? "/id/academic/intelligence/autonomous" : "/academic/intelligence/autonomous"}>
              {t("Autonomous Research 2.0", "Autonomous Research 2.0")} →
            </a>
            <a href={id ? "/id/academic/intelligence/strategic" : "/academic/intelligence/strategic"}>
              {t("Strategic Research 3.0", "Strategic Research 3.0")} →
            </a>
            <a href="#knowledge">{t("Jelajahi Knowledge Graph", "Explore Knowledge Graph")} →</a>
            <button className="primary" onClick={() => window.print()}>
              <Printer />
              {t("Cetak CV / PDF", "Print CV / PDF")}
            </button>
            <button
              onClick={() =>
                download(
                  "CV-Hos-Arie-Sibarani.txt",
                  [
                    author,
                    university,
                    ...profiles.map(([a, b, c]) => a + " · " + b + " " + c),
                    t("Pendidikan dan pengajaran", "Education and teaching"),
                    ...timeline.map(([y, a, b]) => y + " · " + (id ? a : b)),
                    "",
                    t("Publikasi terpilih", "Selected publications"),
                    ...records.map(
                      (p) =>
                        p.authors +
                        " (" +
                        p.year +
                        "). " +
                        p.title +
                        ". " +
                        p.journal +
                        ". " +
                        doiLink(p),
                    ),
                  ].join("\n\n"),
                )
              }
            >
              <Download />
              {t("Unduh CV teks", "Download text CV")}
            </button>
          </div>
        </div>
      </div>
      <nav
        className="raWrap raNav"
        aria-label={t("Bagian dasbor", "Dashboard sections")}
      >
        {nav.map(([label, slug]) => (
          <a key={slug} href={"#" + slug}>
            {label}
          </a>
        ))}
      </nav>
      <div className="raWrap raBody">
        <section id="summary">
          <div className="raLine">
            <h2>
              <ChartColumn />
              {t("Ringkasan riset", "Research overview")}
            </h2>
            <button
              disabled={loading}
              onClick={() => {
                setLoading(true);
                setCounts({});
                setRetry(retry + 1);
              }}
            >
              <RefreshCw />
              {loading ? t("Memuat", "Loading") : t("Perbarui", "Refresh")}{" "}
              Crossref
            </button>
          </div>
          <div className="raStats">
            {[
              [t("Publikasi DOI", "DOI publications"), records.length],
              [t("Sitasi Crossref", "Crossref citations"), total],
              ["h-index", h],
              ["i10-index", i10],
            ].map(([label, v]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <p role="status">
            Crossref · {n}/{records.length} DOI {t("terbaca", "retrieved")}{" "}
            {loading ? "…" : "· " + stamp}.{" "}
            {t(
              "Indeks dihitung dari koleksi ini saja. Tanda — berarti data belum lengkap.",
              "Indices use this collection only. A dash means data is incomplete.",
            )}
          </p>
          <div className="raPair">
            <div className="raBox">
              <h3>{t("Publikasi per tahun", "Publications by year")}</h3>
              <div className="raChart">
                {years.map((y, i) => (
                  <button
                    key={y}
                    disabled={!annual[i]}
                    aria-label={y + " · " + annual[i]}
                    onClick={() => {
                      reset();
                      setYear(String(y));
                      toPapers();
                    }}
                  >
                    <b>{annual[i]}</b>
                    <span
                      style={{
                        height: Math.max(
                          2,
                          (annual[i] * 98) / Math.max(...annual),
                        ),
                      }}
                    />
                    {y}
                  </button>
                ))}
              </div>
              <p>
                {t(
                  "Pilih batang untuk melihat karya tahun tersebut.",
                  "Select a bar to view publications from that year.",
                )}
              </p>
            </div>
            <div className="raBox">
              <h3>{t("Cakupan indeks", "Index coverage")}</h3>
              <p>
                {t(
                  "Bukti per artikel diperiksa 1 Januari 2027. Cakupan jurnal dapat berbeda menurut tahun.",
                  "Article evidence checked on 1 January 2027. Journal coverage can vary by year.",
                )}
              </p>
              {Object.entries(proof).map(([d, [name, url]]) => (
                <a
                  className="raProof"
                  key={d}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Check />
                  {name} ·{" "}
                  {records.find((p) => p.doi === d)?.journal.split(" :")[0]}
                  <ArrowUpRight />
                </a>
              ))}
              <p>
                {t("Belum diperiksa", "Unchecked")} ·{" "}
                {records.filter((p) => !proof[p.doi]).length} DOI
              </p>
            </div>
          </div>
        </section>
        <Monitor id={id} counts={counts} loading={loading} />
        <section id="works">
          <div className="raLine">
            <h2>
              <BookOpen />
              {t("Publikasi", "Publications")} · {visible.length}/
              {records.length}
            </h2>
            <button
              onClick={() =>
                download(
                  "RAHRN-DOI.json",
                  JSON.stringify(
                    visible.map((p) => ({
                      ...p,
                      crossref: counts[p.doi] ?? null,
                      checkedAt: loading ? null : stamp,
                    })),
                    null,
                    2,
                  ),
                )
              }
              disabled={!visible.length}
            >
              <Download /> JSON
            </button>
          </div>
          <div className="raFilters">
            <label>
              <Search />
              <input
                ref={focus}
                aria-label={t("Cari publikasi", "Search publications")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  "Judul, DOI, penulis, jurnal",
                  "Title, DOI, author, journal",
                )}
              />
            </label>
            <select
              aria-label={t("Tahun", "Year")}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">{t("Semua tahun", "All years")}</option>
              {years
                .filter((_, i) => annual[i])
                .reverse()
                .map((y) => (
                  <option key={y}>{y}</option>
                ))}
            </select>
            <select
              aria-label={t("Urutan", "Order")}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="year">{t("Terbaru", "Newest")}</option>
              <option value="count">
                {t("Sitasi terbanyak", "Most cited")}
              </option>
            </select>
            <button onClick={reset}>
              {who ? who + " ×" : t("Atur ulang", "Reset")}
            </button>
          </div>
          {!visible.length && (
            <p>
              {t(
                "Tidak ada karya yang cocok. Coba atur ulang filter.",
                "No matching works. Try resetting filters.",
              )}
            </p>
          )}
          {visible.map((p) => (
            <article key={p.doi}>
              <strong>{p.year}</strong>
              <div>
                <h3>
                  <a
                    href={doiLink(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.title} ↗
                  </a>
                </h3>
                <p>{p.authors}</p>
                <p>
                  <i>{p.journal}</i>
                </p>
                <div className="raLinks">
                  <a href={doiLink(p)}>{p.doi}</a>
                  {proof[p.doi] && (
                    <a href={proof[p.doi][1]}>{proof[p.doi][0]} ↗</a>
                  )}
                  <a
                    href={
                      "https://www.google.com/search?q=" +
                      encodeURIComponent(
                        'site:scopus.com/sourceid "' +
                          p.journal.split(" :")[0] +
                          '"',
                      )
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Cari sumber Scopus", "Search Scopus sources")} ↗
                  </a>
                  <IndexLog doi={p.doi} id={id} />
                </div>
              </div>
              <div className="raCount">
                {counts[p.doi] ?? "—"}
                <small>{t("sitasi", "citations")}</small>
              </div>
            </article>
          ))}
          <details>
            <summary>
              {t("Periksa duplikasi", "Duplicate check")} · {suspects.length}{" "}
              {t("kandidat", "candidates")}
            </summary>
            {suspects.map((p) => (
              <p key={p.title + p.doi}>{p.title}</p>
            ))}
            <p>
              {t(
                "Bandingkan DOI atau judul lengkap dengan katalog. Tidak ada data yang dihapus.",
                "Compare a DOI or full title against the catalogue. No records are deleted.",
              )}
            </p>
            <input
              placeholder="DOI / Title"
              aria-label={t("Uji DOI atau judul", "Check DOI or title")}
              value={test}
              onChange={(e) => setTest(e.target.value)}
            />
            {test.trim() && (
              <p role="status">
                {matches.length
                  ? t("Sudah ada", "Already listed") + " · " + matches[0].title
                  : t("Tidak ada kecocokan persis.", "No exact match.")}
              </p>
            )}
          </details>
        </section>
        <section id="collab">
          <h2>
            <Network />
            {t("Peta kolaborasi", "Collaboration map")} · {team.length}
          </h2>
          <p>
            {t(
              "Pilih rekan penulis untuk melihat karya bersama. Angka menunjukkan jumlah karya.",
              "Select a co-author to view joint work. Numbers count shared publications.",
            )}
          </p>
          <div className="raPair raMap">
            <svg
              viewBox="0 0 360 340"
              role="img"
              aria-label={t("Jejaring rekan penulis", "Co-author network")}
            >
              {team.map(([name, pubs], i) => {
                const a = (2 * Math.PI * i) / team.length - Math.PI / 2,
                  x = Math.round(180 + 135 * Math.cos(a)),
                  y = Math.round(170 + 135 * Math.sin(a));
                return (
                  <g
                    key={name}
                    onClick={() => {
                      reset();
                      setWho(name);
                      toPapers();
                    }}
                  >
                    <title>{name}</title>
                    <line
                      x1="180"
                      y1="170"
                      x2={x}
                      y2={y}
                      stroke="#95b9b4"
                      strokeWidth={pubs.length * 1.5}
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={15 + pubs.length * 2}
                      fill={pubs.length > 1 ? "#09665d" : "#dcebe7"}
                    />
                    <text
                      x={x}
                      y={y + 5}
                      textAnchor="middle"
                      fontSize="14"
                      fill={pubs.length > 1 ? "white" : "#123743"}
                    >
                      {i + 1}
                    </text>
                  </g>
                );
              })}
              <circle cx="180" cy="170" r="37" fill="#0b2637" />
              <text
                x="180"
                y="176"
                textAnchor="middle"
                fill="#ffdc98"
                fontWeight="bold"
              >
                HARS
              </text>
            </svg>
            <div>
              {team.map(([name, pubs], i) => (
                <button
                  key={name}
                  onClick={() => {
                    reset();
                    setWho(name);
                    toPapers();
                  }}
                >
                  <span>
                    {i + 1}. {name}
                  </span>
                  <b>{pubs.length}</b>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="profiles">
          <h2>
            <Fingerprint />
            {t("Identitas akademik", "Academic identity")}
          </h2>
          <div className="raIds">
            {profiles.map(([name, value, url]) => {
              const logo = profileLogos[name];
              return (
                <div key={name}>
                  {logo && (
                    <div className="raIdBrand">
                      <Image
                        className="raIdLogo"
                        src={logo.src}
                        width={logo.width}
                        height={logo.height}
                        alt=""
                        unoptimized
                      />
                    </div>
                  )}
                  <b>{name}</b>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {value}
                      <ArrowUpRight />
                    </a>
                  ) : (
                    <span>{value}</span>
                  )}
                </div>
              );
            })}
          </div>
          <p>
            {t(
              "SINTA ditampilkan sebagai nomor. Scopus Author ID telah dikonfirmasi oleh Elsevier dan satu publikasi Scopus tersinkronisasi ke SINTA per 1 Januari 2027. Klaim OpenAlex masih menunggu. Klaim Scholarly Index melalui ORCID dan koreksi afiliasi UMRAH telah diajukan pada 2 Januari 2027; menunggu peninjauan editorial. Sertifikat belum tersedia.",
              "SINTA is shown as a number. Elsevier has confirmed the Scopus Author ID, and one Scopus publication was synchronized with SINTA as of 1 January 2027. The OpenAlex claim is still pending. The Scholarly Index ORCID claim and UMRAH affiliation correction were submitted on 2 January 2027; editorial review is pending. The certificate is not yet available.",
            )}
          </p>
        </section>
        <KnowledgeStudio id={id} counts={counts} loading={loading} stamp={stamp} />
        <section id="visibility">
          <h2>
            <Radar />
            {t("Visibilitas di pencarian AI", "AI search visibility")}
          </h2>
          <p>
            {t(
              "Gunakan pertanyaan yang sama untuk membandingkan jawaban. Pilih Dikutip hanya bila jawaban menautkan artikel yang benar. Riwayat disimpan di peramban ini saja.",
              "Use the same question to compare answers. Choose Cited only if the answer links to the correct paper. History stays in this browser.",
            )}
          </p>
          <div className="raBox">
            <select
              aria-label={t("Pilih publikasi", "Select publication")}
              value={doi}
              onChange={(e) => {
                setDoi(e.target.value);
                setCopied(false);
              }}
            >
              {records.map((p) => (
                <option key={p.doi} value={p.doi}>
                  {p.title}
                </option>
              ))}
            </select>
            <Signals id={id} paper={paper} key={paper.doi} />
            <blockquote>{prompt}</blockquote>
            <div className="raActions">
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(prompt);
                    setCopied(true);
                  } catch {
                    setNote(
                      t(
                        "Salin teks di atas secara manual.",
                        "Copy the question above manually.",
                      ),
                    );
                  }
                }}
              >
                <Copy />
                {copied
                  ? t("Disalin", "Copied")
                  : t("Salin pertanyaan", "Copy question")}
              </button>
              <a
                href={
                  "https://www.perplexity.ai/search?q=" +
                  encodeURIComponent(prompt)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Perplexity ↗
              </a>
              <a
                href="https://chatgpt.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ChatGPT ↗
              </a>
            </div>
            <form
              className="raFilters"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget,
                  fd = new FormData(form),
                  url = String(fd.get("url")).trim();
                if (url && !validLink(url)) {
                  setNote(
                    t("Gunakan URL HTTPS publik.", "Use a public HTTPS URL."),
                  );
                  return;
                }
                const entry = {
                  doi,
                  engine: String(fd.get("engine")),
                  date: new Date().toISOString(),
                  result: String(fd.get("result")),
                  url,
                };
                save([entry, ...logs]);
                form.reset();
                setNote(t("Hasil ditambahkan.", "Result added."));
              }}
            >
              <select required name="engine" aria-label={t("Mesin", "Engine")}>
                {engines.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <select
                required
                name="result"
                defaultValue=""
                aria-label={t("Hasil", "Result")}
              >
                <option value="" disabled>
                  {t("Pilih hasil", "Select result")}
                </option>
                {results.map((x, i) => (
                  <option key={x} value={x}>
                    {tr[i]}
                  </option>
                ))}
              </select>
              <input
                name="url"
                type="url"
                placeholder={t(
                  "URL bukti publik (opsional)",
                  "Public evidence URL (optional)",
                )}
                aria-label={t("Tautan bukti", "Evidence URL")}
              />
              <button className="primary">
                {t("Catat hasil", "Log result")}
              </button>
            </form>
            <p role="status">
              {storageError
                ? t(
                    "Penyimpanan lokal tidak tersedia.",
                    "Local storage unavailable.",
                  )
                : note}
            </p>
            {logs.length > 0 && (
              <>
                <div className="raLine">
                  <h3>
                    {t("Dikutip dalam", "Cited in")}{" "}
                    {logs.filter((e) => e.result === "cited").length}/
                    {logs.length} {t("pengujian", "checks")}
                  </h3>
                  <button
                    onClick={() =>
                      download(
                        "AI-visibility.json",
                        JSON.stringify(logs, null, 2),
                      )
                    }
                  >
                    JSON ↓
                  </button>
                </div>
                {logs.map((e, i) => (
                  <div className="raProof" key={e.date}>
                    <span>
                      {e.date.slice(0, 10)} · {e.engine} ·{" "}
                      {tr[results.indexOf(e.result)]} · {e.doi}
                    </span>
                    {e.url && (
                      <a href={e.url} target="_blank" rel="noreferrer">
                        {t("Bukti", "Evidence")} ↗
                      </a>
                    )}
                    <button
                      onClick={() => save(logs.filter((_, j) => i !== j))}
                    >
                      {t("Hapus", "Remove")}
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
      </div>
      <div className="raCv">
        <h1>{author}</h1>
        <p>
          {university} · {t("Ilmu Hukum", "Law")}
        </p>
        {profiles.map(([name, value]) => (
          <span key={name}>
            {name} {value} ·{" "}
          </span>
        ))}
        <h2>{t("Pendidikan dan pengajaran", "Education and teaching")}</h2>
        {timeline.map(([y, a, b]) => <p key={y}>{y} · {id ? a : b}</p>)}
        <h2>{t("Publikasi terpilih", "Selected publications")}</h2>
        {records.map((p) => (
          <p key={p.doi}>
            {p.authors} ({p.year}). <b>{p.title}</b>. <i>{p.journal}</i>.{" "}
            {doiLink(p)}
          </p>
        ))}
      </div>
    </div>
  );
}

