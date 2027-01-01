"use client";
import { useEffect, useState } from "react";
import { Radio, RefreshCw } from "lucide-react";
import { records, key, type Paper } from "./model";
import {
  assess,
  cacheKey,
  oaQuery,
  originEngine,
  parseOA,
  readHistory,
  type Snapshot,
} from "./evidence";

export function Monitor({
  id,
  counts,
  loading,
}: {
  id: boolean;
  counts: Record<string, number>;
  loading: boolean;
}) {
  const t = (a: string, b: string) => (id ? a : b);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [status, setStatus] = useState<"busy" | "ok" | "error">("busy");
  const [blocked, setBlocked] = useState(false);
  const [tick, setTick] = useState(0);
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    const ctrl = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let active = true;
    async function run(force: boolean) {
      let past: Snapshot[] = [];
      try {
        past = readHistory(localStorage.getItem(cacheKey) || "[]");
        if (past.length) setHistory(past);
      } catch {
        setBlocked(true);
      }
      const age = past[0] ? Date.now() - past[0].at : Infinity;
      if (!force && age < 86400000) {
        setStatus("ok");
        timer = setTimeout(() => run(true), 86400000 - age);
        return;
      }
      setStatus("busy");
      try {
        const response = await fetch(oaQuery, {
          signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(15000)]),
          referrerPolicy: "no-referrer",
          cache: "no-store",
        });
        if (!response.ok) throw Error();
        const result = parseOA(await response.json());
        if (!active) return;
        const next = [result, ...past].slice(0, 30);
        setHistory(next);
        setStatus("ok");
        try {
          localStorage.setItem(cacheKey, JSON.stringify(next));
          setBlocked(false);
        } catch {
          setBlocked(true);
        }
      } catch {
        if (active) setStatus("error");
      }
      if (active) timer = setTimeout(() => run(true), 86400000);
    }
    void run(tick > 0);
    return () => {
      active = false;
      ctrl.abort();
      clearTimeout(timer);
    };
  }, [tick]);
  const [now, old] = history;
  const count = now ? Object.keys(now.rows).length : "—";
  const changed = (d: string) =>
    Boolean(old && JSON.stringify(old.rows[d]) !== JSON.stringify(now.rows[d]));
  const format = (v: Snapshot) =>
    new Date(v.at).toLocaleString(id ? "id-ID" : "en-GB");
  const selected = records.filter(
    (p) =>
      filter === "all" ||
      (filter === "changed" ? changed(key(p.doi)) : !now?.rows[key(p.doi)]),
  );
  return (
    <section id="monitor">
      <div className="raLine">
        <h2>
          <Radio />
          {t("Pemantauan indeks", "Index monitor")}
        </h2>
        <button disabled={status === "busy"} onClick={() => setTick(tick + 1)}>
          <RefreshCw />
          {t("Periksa OpenAlex", "Check OpenAlex")}
        </button>
      </div>
      <p>
        {t(
          "Crossref diperiksa saat halaman dibuka. OpenAlex diperiksa setiap 24 jam saat dasbor aktif atau saat dibuka kembali setelah jeda tersebut. Riwayat 30 pemeriksaan terakhir tersimpan di peramban ini.",
          "Crossref runs on page load. OpenAlex runs every 24 hours while open or on the next visit after that interval. This browser stores the last 30 checks.",
        )}
      </p>
      <div className="raWatch">
        <div>
          <b>Crossref</b>
          <strong>
            {Object.keys(counts).length}/{records.length}
          </strong>
          <small>{t("DOI terbaca", "DOIs retrieved")}</small>
        </div>
        <div>
          <b>OpenAlex</b>
          <strong>
            {count}/{records.length}
          </strong>
          <small>{t("DOI cocok", "DOI matches")}</small>
        </div>
        <div>
          <b>DOAJ</b>
          <strong>
            {now
              ? new Set(
                  Object.values(now.rows)
                    .filter((v) => v.doaj && v.venue)
                    .map((v) => v.venue),
                ).size
              : "—"}
          </strong>
          <small>
            {t("Jurnal ditandai OpenAlex", "Journals flagged by OpenAlex")}
          </small>
        </div>
      </div>
      <p role="status">
        {status === "busy"
          ? t("Memeriksa OpenAlex…", "Checking OpenAlex…")
          : status === "error"
            ? t(
                "OpenAlex tidak merespons dengan data lengkap. Hasil terakhir dipertahankan jika tersedia.",
                "OpenAlex did not return complete data. Prior results are retained when available.",
              )
            : ""}{" "}
        {now && t("Hasil terakhir", "Last result") + " · " + format(now)}{" "}
        {blocked &&
          t("Penyimpanan lokal tidak tersedia.", "Local storage unavailable.")}
      </p>
      <div className="raActions">
        {[
          ["all", t("Semua", "All")],
          ["missing", t("Belum cocok", "Unmatched")],
          [
            "changed",
            t("Perubahan", "Changes") +
              " · " +
              (old ? records.filter((p) => changed(key(p.doi))).length : "—"),
          ],
        ].map(([v, label]) => (
          <button
            key={v}
            disabled={v === "changed" ? !old : v === "missing" && !now}
            aria-pressed={filter === v}
            onClick={() => setFilter(v)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="raLedger">
        {selected.map((p) => {
          const d = key(p.doi),
            match = now?.rows[d],
            prev = old?.rows[d];
          return (
            <div key={d}>
              <div>
                <b>{p.journal.split(" :")[0]}</b>
                <small>
                  {p.year} · {d}
                </small>
              </div>
              <a
                href={"https://api.crossref.org/works/" + d}
                target="_blank"
                rel="noreferrer"
              >
                Crossref{" "}
                {counts[p.doi] !== undefined ? "✓" : loading ? "…" : "—"}
              </a>
              {match ? (
                <a href={match.work} target="_blank" rel="noreferrer">
                  OpenAlex ↗
                </a>
              ) : (
                <span>
                  {now ? t("Belum cocok", "Unmatched") : "OpenAlex —"}
                </span>
              )}
              <span>
                DOAJ{" "}
                {match?.doaj === true
                  ? "✓"
                  : match?.doaj === false
                    ? t("tanpa tanda", "unflagged")
                    : "—"}
              </span>
              {changed(d) && (
                <small className="raDelta">
                  {t("Sebelumnya", "Previous")} ·{" "}
                  {prev
                    ? prev.work.split("/").pop() +
                      " · " +
                      prev.venue +
                      " · DOAJ " +
                      (prev.doaj === true
                        ? "✓"
                        : prev.doaj === false
                          ? "×"
                          : "—")
                    : "—"}{" "}
                  →{" "}
                  {match
                    ? match.work.split("/").pop() + " · " + match.venue
                    : "—"}
                </small>
              )}
            </div>
          );
        })}
      </div>
      {!selected.length && (
        <p>
          {t(
            "Tidak ada hasil untuk filter ini.",
            "No results for this filter.",
          )}
        </p>
      )}
      <p>
        {t(
          "DOAJ mengikuti penanda jurnal dari OpenAlex. Tanda — berarti belum diketahui. Pencocokan ini tidak membuktikan indeksasi Scopus, SINTA, atau Web of Science.",
          "DOAJ reflects the journal flag supplied by OpenAlex. A dash means unknown. These checks do not establish Scopus, SINTA or Web of Science coverage.",
        )}
      </p>
      <details>
        <summary>
          {t("Riwayat OpenAlex", "OpenAlex history")} · {history.length}
        </summary>
        {history.map((v) => (
          <p key={v.at}>
            {format(v)} · {Object.keys(v.rows).length}/{records.length} DOI
          </p>
        ))}
      </details>
    </section>
  );
}

export function Signals({ id, paper }: { id: boolean; paper: Paper }) {
  const t = (a: string, b: string) => (id ? a : b);
  const [origin, setOrigin] = useState(""),
    [text, setText] = useState(""),
    [ready, setReady] = useState<string[]>([]);
  useEffect(() => {
    setOrigin(originEngine(document.referrer));
    const data = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
    ).flatMap((s) => {
      try {
        const parsed = JSON.parse(s.textContent || "");
        return Array.isArray(parsed?.hasPart) ? parsed.hasPart : [];
      } catch {
        return [];
      }
    });
    setReady(
      records
        .filter((p) =>
          data.some(
            (a) =>
              a?.["@type"] === "ScholarlyArticle" &&
              a.identifier === p.doi &&
              a.name === p.title &&
              a.url === "https://doi.org/" + p.doi,
          ),
        )
        .map((p) => p.doi),
    );
  }, []);
  const hit = assess(text, paper);
  return (
    <div className="raBox raSignals">
      <h3>{t("Sinyal otomatis", "Automatic signals")}</h3>
      <p>
        {t(
          "Artikel dengan metadata Schema.org yang cocok",
          "Articles with matching Schema.org metadata",
        )}{" "}
        ·{" "}
        <b>
          {ready.length}/{records.length}
        </b>
      </p>
      <p>
        {t("Asal kunjungan ini", "This visit came from")} ·{" "}
        <b>
          {origin ||
            t(
              "Tidak ada rujukan AI yang terdeteksi",
              "No AI referrer detected",
            )}
        </b>
      </p>
      <p>
        {t(
          "Asal kunjungan hanya terbaca bila peramban mengirimkannya. Metadata dan kunjungan tidak dihitung sebagai kutipan AI.",
          "Referrers are only available when sent by the browser. Neither metadata nor referrals count as AI citations.",
        )}
      </p>
      <label>
        {t(
          "Periksa jawaban AI untuk DOI terpilih",
          "Check an AI answer for the selected DOI",
        )}{" "}
        · {paper.doi}
        <textarea
          maxLength={50000}
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t(
            "Tempel jawaban publik di sini. Teks diproses lokal tanpa disimpan.",
            "Paste a public answer. The text stays local and is not saved.",
          )}
        />
      </label>
      {text.trim() && (
        <p role="status">
          {hit === "doi"
            ? t(
                "DOI persis ditemukan. Periksa konteks sebelum mencatat kutipan.",
                "Exact DOI found. Check the context before logging a citation.",
              )
            : hit === "title"
              ? t(
                  "Judul cocok tanpa DOI yang sesuai.",
                  "Title matched without a matching DOI.",
                )
              : t(
                  "DOI dan judul lengkap tidak ditemukan.",
                  "No matching DOI or full title found.",
                )}
        </p>
      )}
    </div>
  );
}
