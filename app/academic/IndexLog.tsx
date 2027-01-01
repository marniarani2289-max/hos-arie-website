"use client";
import { useEffect, useState } from "react";
import { validLink } from "./model";
type Check = { date: string; source: string; state: string; url: string };
const sources = ["Scopus", "Web of Science", "SINTA", "GARUDA", "DOAJ"];
export default function IndexLog({ doi, id }: { doi: string; id: boolean }) {
  const storage = "rahrn-index-" + doi;
  const [checks, set] = useState<Check[]>([]);
  const [error, warn] = useState("");
  const t = (a: string, b: string) => (id ? a : b);
  const labels = [
    t("Tercakup", "Covered"),
    t("Tidak tercakup", "Not covered"),
    t("Perlu konfirmasi", "Unclear"),
  ];
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem(storage) || "[]");
      if (Array.isArray(a))
        set(
          a.filter(
            (v) =>
              v &&
              validLink(v.url) &&
              typeof v.date === "string" &&
              sources.includes(v.source) &&
              ["0", "1", "2"].includes(v.state),
          ),
        );
    } catch {
      warn(t("Riwayat tidak terbaca", "History unavailable"));
    }
  }, [storage, id]);
  return (
    <details>
      <summary>
        {t(
          "Cek indeks jurnal atau prosiding",
          "Check journal or proceedings coverage",
        )}{" "}
        · {checks.length}
      </summary>
      <p>
        {t(
          "Periksa cakupan sumber untuk tahun artikel ini. Simpan tautan bukti di peramban ini saja.",
          "Check source coverage for the publication year. Evidence stays in this browser.",
        )}
      </p>
      <div className="raLinks">
        <a
          href="https://www.scopus.com/sources"
          target="_blank"
          rel="noreferrer"
        >
          Scopus Sources ↗
        </a>
        <a href="https://mjl.clarivate.com/" target="_blank" rel="noreferrer">
          Master Journal List ↗
        </a>
        <a
          href="https://sinta.kemdiktisaintek.go.id/journals"
          target="_blank"
          rel="noreferrer"
        >
          SINTA ↗
        </a>
        <a href="https://doaj.org/" target="_blank" rel="noreferrer">
          DOAJ ↗
        </a>
      </div>
      <form
        className="raFilters"
        onSubmit={(e) => {
          e.preventDefault();
          const el = e.currentTarget,
            fd = new FormData(el),
            url = String(fd.get("url")).trim();
          if (!validLink(url)) {
            warn(t("Gunakan alamat HTTPS.", "Use an HTTPS address."));
            return;
          }
          const next = [
            {
              url,
              source: String(fd.get("source")),
              state: String(fd.get("state")),
              date: new Date().toISOString(),
            },
            ...checks,
          ];
          try {
            localStorage.setItem(storage, JSON.stringify(next));
            set(next);
            warn("");
            el.reset();
          } catch {
            warn(t("Gagal menyimpan.", "Unable to save."));
          }
        }}
      >
        <select aria-label={t("Indeks", "Index")} name="source">
          {sources.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          name="state"
          required
          defaultValue=""
          aria-label={t("Cakupan", "Coverage")}
        >
          <option disabled value="">
            {t("Status", "Status")}
          </option>
          {labels.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
        <input
          required
          name="url"
          type="url"
          placeholder={t("URL bukti", "Evidence URL")}
          aria-label={t("URL bukti", "Evidence URL")}
        />
        <button>{t("Simpan", "Save")}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {checks.map((c) => (
        <p key={c.date}>
          <a href={c.url} target="_blank" rel="noreferrer">
            {c.date.slice(0, 10)} · {c.source} · {labels[+c.state]} ↗
          </a>
        </p>
      ))}
    </details>
  );
}
