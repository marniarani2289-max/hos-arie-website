"use client";
import { useEffect, useRef, useState } from "react";
const widths = [320, 360, 375, 390, 430, 768];
export default function Preview() {
  const [id, setId] = useState(true),
    [rows, setRows] = useState<string[]>([]),
    [busy, setBusy] = useState(false),
    [ready, setReady] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    function check() {
      const doc = frame?.contentDocument;
      if (!doc?.querySelector(".rah #works")) return;
      // Overlay scrolling on touch screens does not reduce layout width.
      doc.documentElement.style.setProperty(
        "scrollbar-width",
        "none",
        "important",
      );
      setReady(true);
    }
    frame.addEventListener("load", check);
    check();
    return () => frame.removeEventListener("load", check);
  }, [id]);
  async function run() {
    const el = ref.current;
    if (!el || busy) return;
    setRows([]);
    setBusy(true);
    try {
      const doc = el.contentDocument;
      if (!doc || !doc.querySelector(".rah #works")) throw Error();
      await doc.fonts.ready;
      const more = Array.from(doc.querySelectorAll("details"));
      const saved = more.map((node) => node.open);
      more.forEach((n) => (n.open = true));
      try {
        for (const width of widths) {
          el.style.width = width + "px";
          await new Promise((r) => setTimeout(r, 220));
          const gutter = width - doc.documentElement.clientWidth;
          if (gutter > 0) el.style.width = width + gutter + "px";
          const view = doc.documentElement.clientWidth;
          const overflow = Array.from(
            doc.querySelectorAll<HTMLElement>(
              ".rah :is(h1,h2,h3,button,input,select,textarea,summary,svg,article,p,li,a,section,.raLedger>div,.raBox,.raStats)",
            ),
          ).filter((n) => {
            const b = n.getBoundingClientRect();
            return (
              b.width > 0 &&
              (b.left < -1 ||
                b.right > view + 1 ||
                (!n.matches("select,input,textarea,svg") &&
                  n.scrollWidth > n.clientWidth + 2 &&
                  n.clientWidth > 0))
            );
          });
          const issues = overflow
            .slice(0, 3)
            .map(
              (n) =>
                n.tagName + " " + (n.className || n.innerText?.slice(0, 18)),
            )
            .join(" / ");
          const ok =
            overflow.length === 0 &&
            doc.documentElement.scrollWidth <= view + 1 &&
            view === width;
          setRows((prev) => [
            ...prev,
            width + " px · " + (ok ? "OK" : "CHECK " + view + " " + issues),
          ]);
        }
      } finally {
        el.style.width = "390px";
        more.forEach((n, i) => (n.open = saved[i]));
      }
    } catch {
      setRows(["Page unavailable / Halaman tidak tersedia"]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="rah">
      <div className="raWrap raBody">
        <h1>RAHRN · Mobile</h1>
        <p>
          {id
            ? "Uji lebar layar dan potensi luapan konten. Semua panel perincian dibuka selama pengujian."
            : "Check viewport widths and content overflow. All disclosure panels open during testing."}
        </p>
        <div className="raActions">
          <button
            disabled={busy}
            onClick={() => {
              setReady(false);
              setRows([]);
              setId(!id);
            }}
          >
            {id ? "English" : "Bahasa Indonesia"}
          </button>
          <button className="primary" disabled={!ready || busy} onClick={run}>
            {id ? "Uji 6 ukuran" : "Test 6 sizes"}
          </button>
        </div>
        <div role="status">
          {rows.map((r) => (
            <p key={r}>{r}</p>
          ))}
        </div>
        <div style={{ overflowX: "auto", marginTop: 16 }}>
          <iframe
            key={String(id)}

            ref={ref}
            title="RAHRN Dashboard"
            src={id ? "/id/academic" : "/academic"}
            style={{
              width: 390,
              height: 765,
              maxWidth: "none",
              border: 0,
              display: "block",
            }}
          />
        </div>
      </div>
    </div>
  );
}
