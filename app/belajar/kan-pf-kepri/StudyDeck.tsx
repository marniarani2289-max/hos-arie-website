"use client";

import { useEffect, useState } from "react";
import material from "./material.json";
import styles from "./study.module.css";

type Slide = {
  type: string; title: string; tag?: string; subtitle?: string; bottom?: string;
  notes?: string[]; src?: string[]; sourceKeys?: string[];
  headers?: string[]; rows?: string[][]; items?: (string | string[])[];
  leftTitle?: string; left?: string[]; rightTitle?: string; right?: string[];
};
const slides: Slide[] = material.slides;
const sources: Record<string, string[]> = material.sources;
const days = [4, 6, 8, 10, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30];

function SourceLinks({ keysList }: { keysList: string[] }) {
  return <ul className={styles.sources}>{keysList.map(key => sources[key] && <li key={key}><a href={sources[key][1]} target="_blank" rel="noopener noreferrer">{sources[key][0]} ↗</a></li>)}</ul>;
}

function SlideContent({ slide }: { slide: Slide }) {
  if (slide.type === "cover") return <div className={styles.cover}><p>{slide.subtitle}</p><strong>14 hari belajar</strong><p>Dr. Hos Arie Sibarani</p><p>9 Desember 2026</p></div>;
  if (slide.type === "table") return <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={`Tabel: ${slide.title}`}><table><thead><tr>{slide.headers?.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{slide.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
  if (slide.type === "columns") return <div className={styles.columns}>{[[slide.leftTitle, slide.left], [slide.rightTitle, slide.right]].map(([title, points], i) => <section key={i}><h3>{title as string}</h3><ol>{(points as string[])?.map(point => <li key={point}>{point}</li>)}</ol></section>)}</div>;
  if (slide.type === "sources") return <SourceLinks keysList={slide.sourceKeys || []} />;
  return <ol className={slide.type === "steps" ? styles.steps : styles.list}>{slide.items?.map((item, i) => <li key={i}>{Array.isArray(item) ? slide.type === "steps" ? <><strong>{item[0]}</strong><span>{item[1]}</span></> : item[1] : item}</li>)}</ol>;
}

export default function StudyDeck() {
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false);
  useEffect(() => {
    const readHash = () => {
      const match = /^#slide-(\d+)$/.exec(window.location.hash);
      if (match) setActive(Math.min(slides.length - 1, Math.max(0, Number(match[1]) - 1)));
    };
    const frame = requestAnimationFrame(readHash);
    window.addEventListener("hashchange", readHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", readHash); };
  }, []);
  const go = (index: number) => {
    const next = Math.min(slides.length - 1, Math.max(0, index));
    setActive(next);
    window.history.replaceState(null, "", `#slide-${next + 1}`);
    if (all) document.getElementById(`slide-${next + 1}`)?.scrollIntoView({ block: "start" });
  };
  return <section id="materi" className={styles.workspace} aria-label="Presentasi persiapan KAN PF">
    <div className={styles.toolbar}>
      <label htmlFor="kan-slide">Pilih slide<select id="kan-slide" value={active} onChange={e => go(Number(e.target.value))}>{slides.map((slide, i) => <option value={i} key={i}>{i + 1}. {slide.title.replace(/\n/g, " ")}</option>)}</select></label>
      <button type="button" aria-pressed={all} onClick={() => setAll(!all)}>{all ? "Tampilkan satu slide" : "Baca semua slide"}</button>
    </div>
    <nav className={styles.days} aria-label="Jadwal belajar 14 hari"><span>Langsung ke:</span>{days.map((index, i) => <button type="button" key={i} onClick={() => go(index)} aria-label={`Materi hari ${i + 1}`}>Hari {i + 1}</button>)}<button type="button" onClick={() => go(34)}>Rujukan</button></nav>
    <div className={styles.controls}>
      <button type="button" onClick={() => go(active - 1)} disabled={active === 0}>← Sebelumnya</button>
      <p role="status" aria-live="polite">Slide {active + 1} dari {slides.length}</p>
      <button type="button" onClick={() => go(active + 1)} disabled={active === slides.length - 1}>Berikutnya →</button>
    </div>
    <div className={styles.slides} tabIndex={0} aria-label="Materi slide. Gunakan panah kiri atau kanan untuk berpindah." onKeyDown={e => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(active + (e.key === "ArrowRight" ? 1 : -1)); }
    }}>
      {slides.map((slide, i) => <article id={`slide-${i + 1}`} key={i} className={styles.slide} hidden={!all && active !== i} aria-labelledby={`slide-title-${i + 1}`}>
        <div className={styles.canvas}>
          <p className={styles.eyebrow}>{slide.tag || "Materi belajar"} <span>{String(i + 1).padStart(2, "0")} / 36</span></p>
          <h2 id={`slide-title-${i + 1}`}>{slide.title}</h2>
          <SlideContent slide={slide}/>
          {slide.bottom && <p className={styles.takeaway}>{slide.bottom}</p>}
          <p className={styles.author}>Dr. Hos Arie Sibarani</p>
        </div>
        <details className={styles.notes}>
          <summary>Catatan belajar dan sumber</summary>
          {slide.notes?.map((note, n) => <p key={n}>{note}</p>)}
          {!!slide.src?.length && <SourceLinks keysList={slide.src}/>}
        </details>
      </article>)}
    </div>
    <div className={styles.controls}>
      <button type="button" onClick={() => go(active - 1)} disabled={active === 0}>← Sebelumnya</button>
      <a href="#materi">Kembali ke pilihan slide ↑</a>
      <button type="button" onClick={() => go(active + 1)} disabled={active === slides.length - 1}>Berikutnya →</button>
    </div>
  </section>;
}
