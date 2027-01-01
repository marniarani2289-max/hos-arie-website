"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { directory } from "./directory";
import { author, university, records, team, metrics, doiLink, key } from "./model";
import { academicUrl, graph, expertise, timeline, readiness, regulation, parseCandidates, readCitations, type Snapshot, type Candidate } from "./knowledge";

type Lang = { id: boolean };
type CountProps = Lang & { counts: Record<string,number>; loading:boolean; stamp:string };
const historyKey = "rahrn-crossref-history-v3";
const checklistKey = "rahrn-readiness-v3";
function saveFile(name: string, body: string, contentType = "application/json") {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([body], {type:contentType}));
  link.download = name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 1500);
}
function json(name: string, value: unknown) {saveFile(name, JSON.stringify(value,null,2));}
function External({href, children}: {href:string; children:React.ReactNode}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

function IdentityGraph({id}:Lang) {
  const t = (a:string,b:string)=>id?a:b;
  const profiles = directory(id);
  const [selected, setSelected] = useState(0);
  const [name,value,url] = profiles[selected];
  return <section id="knowledge">
    <div className="raLine">
      <h2>{t("Graf identitas akademik", "Academic identity graph")}</h2>
      <button onClick={()=>json("RAHRN-Knowledge-Graph.jsonld",graph(id))}>{t("Unduh JSON-LD", "Download JSON-LD")}</button>
    </div>
    <p>{t("Pilih simpul untuk menjelajahi pengenal, tautan dan statusnya. Garis menunjukkan hubungan profil yang dicatat di situs ini, bukan bukti sinkronisasi antarlayanan.","Select a node to explore its identifier, link and status. Connections are profile associations recorded on this site, not proof of synchronization between services.")}</p>
    <div className="kgGraph raBox">
      <div className="kgGraphNodes">
        {profiles.slice(0,3).map(([n,v],i)=><button key={n} aria-pressed={selected===i} onClick={()=>setSelected(i)}><b>{n}</b><small>{v}</small></button>)}
      </div>
      <div className="kgConnector" aria-hidden="true"/>
      <div className="kgPerson"><span>{t("Peneliti","Researcher")}</span><strong>{author}</strong><small>{university}</small></div>
      <div className="kgConnector" aria-hidden="true"/>
      <div className="kgGraphNodes kgFour">
        {profiles.slice(3).map(([n,v],i)=><button key={n} aria-pressed={selected===i+3} onClick={()=>setSelected(i+3)}><b>{n}</b><small>{v}</small></button>)}
      </div>
      <div className="kgDetail" aria-live="polite">
        <div><h3>{name}</h3><span>{value}</span></div>
        <div><p>{name==="OpenAlex"?t("Kandidat profil · klaim masih menunggu. Tidak dimasukkan sebagai sameAs dalam JSON-LD.","Candidate profile · claim pending. Excluded from sameAs in JSON-LD."):name==="SINTA"?t("ID tercatat; ditampilkan sebagai nomor.","Recorded identifier; displayed as a number."):name==="Scopus Author ID"?t("Dikonfirmasi Elsevier · 1 Januari 2027.","Confirmed by Elsevier · 1 January 2027."):t("Identitas tercatat dalam profil akademik.","Identifier recorded in the academic profile.")}</p>{url&&<External href={url}>{t("Buka profil","Open profile")}</External>}</div>
      </div>
    </div>
    <div className="raPair">
      <div className="raBox"><h3>Schema.org · JSON-LD</h3><p>{t("Metadata terstruktur Person, ProfilePage dan ScholarlyArticle menghubungkan identitas, topik, DOI dan pengarang. OpenAlex yang belum diklaim tetap ditandai sebagai kandidat.","Structured Person, ProfilePage and ScholarlyArticle metadata links identities, topics, DOIs and authors. The unclaimed OpenAlex profile remains a candidate.")}</p><External href={"https://validator.schema.org/#url="+encodeURIComponent(academicUrl(id))}>{t("Validasi Schema.org","Validate Schema.org")}</External></div>
      <div className="raBox"><h3>{t("Visibilitas pencarian dan AI","Search and AI visibility")}</h3><p>{t("Periksa sinyal metadata dan catat hasil pencarian AI pada modul yang sudah tersedia. Metadata mempermudah pemahaman mesin, tidak menjamin indeksasi atau sitasi.","Check metadata signals and record AI search results in the existing module. Metadata helps machines understand the page but does not guarantee indexing or citations.")}</p><a href="#visibility">{t("Buka monitor AI","Open AI monitor")} →</a></div>
    </div>
  </section>;
}

function Discovery({id}:Lang) {
  const t = (a:string,b:string)=>id?a:b;
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Candidate[]>([]);
  const [status,setStatus] = useState<"idle"|"busy"|"ok"|"error">("idle");
  const [shortlist,setShortlist] = useState<Candidate[]>([]);
  const [storageError, setStorageError] = useState(false);
  const ctrl = useRef<AbortController|null>(null);
  useEffect(()=>{
    try {
      const raw = JSON.parse(localStorage.getItem("rahrn-doi-candidates-v3")||"[]");
      if (Array.isArray(raw)) setShortlist(raw.filter(x=>x&&typeof x.doi==="string"&&/^10\.\d{4,9}\/[^\s<>?#]+$/.test(x.doi)&&typeof x.title==="string"&&typeof x.authors==="string"&&typeof x.journal==="string"&&typeof x.year==="string"&&["orcid","name","unverified"].includes(x.match)&&typeof x.listed==="boolean").slice(0,50));
    } catch {setStorageError(true);}
    return ()=>ctrl.current?.abort();
  },[]);
  function remember(next:Candidate[]) {
    setShortlist(next);
    try {localStorage.setItem("rahrn-doi-candidates-v3",JSON.stringify(next));setStorageError(false);}
    catch {setStorageError(true);}
  }
  async function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim().slice(0,200);
    const d = key(q);
    const isDoi = /^10\.\d{4,9}\/[^\s<>?#]+$/.test(d);
    const params = new URLSearchParams({"query.author":"Hos Arie Sibarani",rows:"20",select:"DOI,title,author,issued,container-title"});
    if (q) params.set("query.bibliographic",q);
    const controller = new AbortController();
    ctrl.current?.abort(); ctrl.current=controller;
    setStatus("busy");setResults([]);
    try {
      const endpoint = isDoi ? "https://api.crossref.org/works/"+encodeURIComponent(d) : "https://api.crossref.org/works?"+params;
      const res = await fetch(endpoint,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(12000)]),referrerPolicy:"no-referrer"});
      if (!res.ok) throw Error("Crossref");
      const candidates = parseCandidates(await res.json());
      if (controller.signal.aborted) return;
      setResults(isDoi ? candidates.filter(c=>c.doi===d) : candidates.sort((a,b)=>Number(b.match==="orcid")-Number(a.match==="orcid")||Number(b.match==="name")-Number(a.match==="name")));
      setStatus("ok");
    } catch {if (!controller.signal.aborted) setStatus("error");}
  }
  const label = (c:Candidate)=>c.match==="orcid"?t("ORCID cocok","ORCID match"):c.match==="name"?t("Nama cocok · periksa identitas","Name match · verify identity"):t("Identitas belum terverifikasi","Identity unverified");
  return <section id="discovery">
    <h2>{t("Penemuan publikasi DOI","DOI discovery")}</h2>
    <div className="raBox">
      <p>{t("Cari DOI langsung atau judul karya melalui katalog Crossref. Kandidat harus ditelaah dan tidak otomatis ditambahkan ke katalog publik.","Look up a DOI or search titles in the Crossref catalogue. Candidates require review and are never automatically added to the public catalogue.")}</p>
      <form className="raFilters" onSubmit={search}>
        <input aria-label={t("DOI atau judul untuk ditemukan","DOI or title to discover")} maxLength={200} value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("Masukkan DOI atau judul (opsional)","Enter DOI or title (optional)")}/>
        <button className="primary" disabled={status==="busy"}>{status==="busy"?t("Mencari…","Searching…"):t("Cari Crossref","Search Crossref")}</button>
      </form>
      <p role="status">{status==="error"?t("Crossref tidak dapat diakses. Coba lagi nanti; hasil kosong bukan bukti tidak terindeks.","Crossref could not be reached. Try later; an empty response is not evidence of missing indexing."):status==="ok"?results.length+" "+t("hasil ditemukan","results found"):""}</p>
      {results.map(c=><div className="kgResult" key={c.doi}>
        <div><span className="kgPill">{label(c)}</span>{c.listed&&<span className="kgPill kgMuted">{t("Sudah di katalog","Already catalogued")}</span>}<h3><External href={"https://doi.org/"+c.doi}>{c.title}</External></h3><p>{c.authors} · {c.year} · {c.journal}</p><small>{c.doi}</small></div>
        <button disabled={c.listed||shortlist.some(v=>v.doi===c.doi)||shortlist.length>=50} onClick={()=>remember([c,...shortlist])}>{c.listed?t("Tercatat","Listed"):shortlist.some(v=>v.doi===c.doi)?t("Tersimpan","Saved"):t("Simpan kandidat","Save candidate")}</button>
      </div>)}
      <div className="raLine"><h3>{t("Daftar telaah pribadi","Private review shortlist")} · {shortlist.length}</h3><button disabled={!shortlist.length} onClick={()=>json("RAHRN-DOI-Candidates.json",shortlist)}>{t("Ekspor daftar","Export shortlist")}</button></div>
      <p>{t("Daftar ini hanya tersimpan di peramban, maksimum 50 kandidat.","This list stays in this browser, up to 50 candidates.")}</p>
      {storageError&&<p role="alert">{t("Penyimpanan lokal tidak tersedia.","Local storage is unavailable.")}</p>}
      {shortlist.map(c=><div className="kgResult" key={c.doi}><div><b><External href={"https://doi.org/"+c.doi}>{c.title}</External></b><p>{label(c)} · {c.doi}</p></div><button onClick={()=>remember(shortlist.filter(x=>x.doi!==c.doi))}>{t("Hapus dari daftar","Remove from list")}</button></div>)}
    </div>
  </section>;
}

function Impact({id, counts, loading, stamp}:CountProps) {
  const t=(a:string,b:string)=>id?a:b;
  const [history,setHistory]=useState<Snapshot[]>([]);
  const [error,setError]=useState(false);
  useEffect(()=>{
    try {setHistory(readCitations(localStorage.getItem(historyKey)||"[]"));}
    catch {setError(true);}
  },[]);
  const full=records.every(p=>Number.isSafeInteger(counts[p.doi])&&counts[p.doi]>=0);
  useEffect(()=>{
    if (loading||!stamp||!full) return;
    const now=Date.now(),rows=Object.fromEntries(records.map(p=>[p.doi,counts[p.doi]]));
    try {
      const old=readCitations(localStorage.getItem(historyKey)||"[]");
      // One daily snapshot; repeat refreshes on the same day replace that day's observation.
      const today=new Date(now).toISOString().slice(0,10);
      const next=[{at:now,rows},...old.filter(v=>new Date(v.at).toISOString().slice(0,10)!==today)].slice(0,30);
      localStorage.setItem(historyKey,JSON.stringify(next));setHistory(next);setError(false);
    } catch {setError(true);}
  },[counts,loading,stamp,full]);
  const [total,h,i10]=full?metrics(records.map(p=>counts[p.doi])):[null,null,null];
  const previous=history.find(v=>new Date(v.at).toISOString().slice(0,10)!==new Date().toISOString().slice(0,10));
  const snapshots=[...history].reverse();
  const max=Math.max(1,...snapshots.map(v=>metrics(records.map(p=>v.rows[p.doi]))[0]));
  return <section id="impact">
    <div className="raLine"><h2>{t("Dampak riset dan riwayat sitasi","Research impact and citation history")}</h2><button disabled={!history.length} onClick={()=>json("RAHRN-Crossref-History.json",history)}>{t("Ekspor riwayat","Export history")}</button></div>
    <p>{t("Metrik Crossref dihitung hanya bila semua DOI katalog berhasil dibaca. Satu snapshot lengkap per hari (UTC) disimpan lokal, maksimum 30 hari pengamatan. Ini bukan skor SINTA atau h-index resmi Scopus.","Crossref metrics are calculated only when every catalogue DOI is retrieved. One complete snapshot per day (UTC) is stored locally, up to 30 observation days. These are not SINTA scores or official Scopus h-indices.")}</p>
    <div className="kgMetrics">
      {[[t("Karya DOI","DOI works"),records.length],[t("Rekan penulis","Co-authors"),team.length],[t("Sitasi Crossref","Crossref citations"),total??"—"],["h-index / i10",h===null?"—":h+" / "+i10]].map(([n,v])=><div className="raBox" key={n}><span>{n}</span><strong>{v}</strong></div>)}
    </div>
    <div className="raPair">
      <div className="raBox"><h3>{t("Sitasi per hari pengamatan","Citations by observation day")}</h3>
        {snapshots.length===0?<p>{loading?t("Mengambil data…","Retrieving data…"):t("Belum ada snapshot lengkap.","No complete snapshot yet.")}</p>:<div className="kgHistory">{snapshots.map(v=>{const sum=metrics(records.map(p=>v.rows[p.doi]))[0];return <div key={v.at}><time dateTime={new Date(v.at).toISOString()}>{new Date(v.at).toISOString().slice(0,10)}</time><div className="kgTrack"><span style={{width:(sum/max*100)+"%"}}/></div><b>{sum}</b></div>;})}</div>}
        {error&&<p role="alert">{t("Riwayat lokal gagal disimpan.","Local history could not be saved.")}</p>}
      </div>
      <div className="raBox"><h3>{t("Dampak per karya","Impact by publication")}</h3>
        {records.slice().sort((a,b)=>(counts[b.doi]??-1)-(counts[a.doi]??-1)).map(p=>{const n=counts[p.doi],diff=n!==undefined&&previous?n-previous.rows[p.doi]:null;return <div className="kgPaperMetric" key={p.doi}><a href={doiLink(p)}>{p.title}</a><b>{n??"—"}{diff!==null&&<small>{diff>0?"+":""}{diff} Δ</small>}</b></div>;})}
        <p>{t("Δ dibanding snapshot lengkap hari sebelumnya yang tersedia.","Δ compares with the previous available complete observation day.")}</p>
      </div>
    </div>
    <div className="raActions"><a href="#collab">{t("Jelajahi jejaring rekan penulis","Explore the co-author network")} →</a><a href="#monitor">{t("Buka monitor indeks","Open index monitor")} →</a></div>
  </section>;
}

function Expertise({id,counts}:Lang&{counts:Record<string,number>}) {
  const t=(a:string,b:string)=>id?a:b;
  const [active,setActive]=useState(expertise[0].id);
  const group=expertise.find(f=>f.id===active)!;
  return <section id="expertise"><h2>{t("Peta bidang kepakaran","Research expertise map")}</h2><p>{t("Pengelompokan editorial berdasarkan judul dalam katalog DOI, bukan klasifikasi resmi atau penilaian kompetensi.","Editorial grouping based on titles in the DOI catalogue, not an official classification or competency assessment.")}</p>
    <div className="raPair kgTopicPair"><div className="raBox kgTopicList">{expertise.map(f=><button key={f.id} aria-pressed={f.id===active} onClick={()=>setActive(f.id)}><span>{f.labels[id?0:1]}</span><b>{f.papers.length}</b></button>)}</div>
    <div className="raBox" aria-live="polite"><h3>{group.labels[id?0:1]}</h3><p>{group.papers.length} DOI · {t("Sitasi Crossref","Crossref citations")} {group.papers.every(p=>counts[p.doi]!==undefined)?group.papers.reduce((s,p)=>s+counts[p.doi],0):"—"}</p>{group.papers.map(p=><div key={p.doi} className="kgPaperMetric"><External href={doiLink(p)}>{p.title}</External><b>{p.year}</b></div>)}</div></div>
  </section>;
}

function QRCard({id}:Lang) {
  const t=(a:string,b:string)=>id?a:b;
  const canvas=useRef<HTMLCanvasElement>(null);
  const [status,setStatus]=useState<"busy"|"ok"|"error">("busy");
  const url=academicUrl(id);
  useEffect(()=>{
    let active=true;
    setStatus("busy");
    import("qrcode").then(async ({default:QRCode})=>{
      if (!active||!canvas.current) return;
      await QRCode.toCanvas(canvas.current,url,{width:220,margin:4,errorCorrectionLevel:"M",color:{dark:"#0a293b",light:"#ffffff"}});
      if(active)setStatus("ok");
    }).catch(()=>{if(active)setStatus("error");});
    return ()=>{active=false;};
  },[url]);
  function downloadQR(){
    if(!canvas.current||status!=="ok")return;
    const a=document.createElement("a");a.href=canvas.current.toDataURL("image/png");a.download="RAHRN-Academic-QR.png";a.click();
  }
  return <div className="kgCard raBox">
    <div><h3>{t("Kartu akademik QR","Academic QR card")}</h3><strong>{author}, S.H., M.H.</strong><p>{university}</p><p>ORCID · 0009-0000-3075-4733</p><a href={url}>{url}</a><div className="raActions"><button onClick={downloadQR} disabled={status!=="ok"}>{t("Unduh QR PNG","Download QR PNG")}</button><button onClick={()=>saveFile("Hos-Arie-Sibarani.vcf",["BEGIN:VCARD","VERSION:3.0","N:Sibarani;Hos Arie Rhamadhan;;;","FN:Dr. Hos Arie Rhamadhan Sibarani","ORG:"+university,"URL:"+url,"END:VCARD",""].join("\r\n"),"text/vcard;charset=utf-8")}>{t("Unduh vCard","Download vCard")}</button></div></div>
    <div className="kgQR"><canvas ref={canvas} role="img" aria-label={t("Kode QR menuju profil akademik","QR code to the academic profile")}/>{status==="error"&&<p role="status">{t("QR tidak dapat dibuat. Gunakan tautan profil.","QR unavailable. Use the profile link.")}</p>}</div>
  </div>;
}
function AcademicCV({id}:Lang) {
 const t=(a:string,b:string)=>id?a:b;
 return <section id="academic-cv"><div className="raLine"><h2>{t("CV digital dan lini masa","Digital academic CV and timeline")}</h2><button className="primary" onClick={()=>window.print()}>{t("Cetak CV / PDF","Print CV / PDF")}</button></div>
   <p>{t("Riwayat berdasarkan informasi profil akademik peneliti; tahun mengajar tidak menyatakan status dosen tetap.","History based on the researcher's academic profile; teaching years do not establish permanent lecturer status.")}</p>
   <div className="raPair"><div className="raBox kgTimeline"><h3>{t("Pendidikan dan pengajaran","Education and teaching")}</h3>{timeline.map(([year,a,b])=><div key={year}><time>{year}</time><span>{id?a:b}</span></div>)}</div>
   <QRCard id={id}/></div>
   <div className="raActions"><a href="#works">{t("Daftar publikasi dan DOI","Publication and DOI list")} →</a><a href="#profiles">{t("Profil akademik","Academic profiles")} →</a><a href="#expertise">{t("Bidang kepakaran","Research expertise")} →</a></div>
 </section>;
}

type ReadinessState = Record<string,"missing"|"review"|"collected">;
function Readiness({id}:Lang) {
  const t=(a:string,b:string)=>id?a:b;
  const [state,setState]=useState<ReadinessState>({});
  const [error,setError]=useState(false);
  useEffect(()=>{
    try {const a=JSON.parse(localStorage.getItem(checklistKey)||"{}");if(a&&typeof a==="object")setState(Object.fromEntries(readiness.flatMap(([k])=>["missing","review","collected"].includes(a[k])?[[k,a[k]]]:[])));}
    catch {setError(true);}
  },[]);
  const completed=readiness.filter(([k])=>state[k]==="collected").length;
  return <section id="professorship"><h2>{t("Persiapan portofolio Guru Besar","Professorship preparation")}</h2>
    <div className="raBox">
      <div className="raLine"><h3>{t("Kelengkapan dokumen pribadi","Personal document checklist")}</h3><b>{completed}/{readiness.length} {t("terkumpul","collected")}</b></div>
      <progress max={readiness.length} value={completed} aria-label={t("Dokumen terkumpul","Documents collected")}/>
      <p>{t("Acuan awal: Kepmendiktisaintek 39/M/KEP/2026 (diperiksa 1 Januari 2027). Ini alat persiapan, bukan penetapan kelayakan, hitung angka kredit, atau pengganti penilaian resmi. Konfirmasikan regulasi terbaru, jalur dan pengecualian kepada UMRAH/otoritas terkait. Pengalaman mengajar tidak otomatis sama dengan masa kerja dosen tetap.","Starting reference: Ministerial Decision 39/M/KEP/2026 (checked 1 January 2027). This is a preparation tool, not an eligibility determination, credit calculator or substitute for formal assessment. Confirm current rules, pathway and exceptions with UMRAH/the competent authority. Teaching experience does not automatically equal permanent lecturer service.")}</p>
      <p><External href={regulation}>{t("Rujukan resmi JDIH LLDIKTI","Official LLDIKTI legal reference")}</External> · <External href="https://sister.kemdiktisaintek.go.id/">{t("SISTER","SISTER")}</External></p>
      <p>{t("Status diisi sendiri dan hanya tersimpan di perangkat ini. Tidak ada dokumen pribadi yang diunggah.","Statuses are self-reported and stored only on this device. No personal documents are uploaded.")}</p>
      {readiness.map(([k,a,b])=><label className="kgChecklist" key={k}><span>{id?a:b}</span><select aria-label={id?a:b} value={state[k]||"missing"} onChange={e=>{const next={...state,[k]:e.target.value as ReadinessState[string]};setState(next);try{localStorage.setItem(checklistKey,JSON.stringify(next));setError(false);}catch{setError(true);}}}><option value="missing">{t("Belum dicatat","Not recorded")}</option><option value="review">{t("Perlu telaah","Needs review")}</option><option value="collected">{t("Dokumen terkumpul","Document collected")}</option></select></label>)}
      {error&&<p role="alert">{t("Penyimpanan lokal gagal.","Local storage failed.")}</p>}
      <div className="raActions"><button onClick={()=>json("RAHRN-Professorship-Checklist.json",{reference:regulation,checkedAt:"2027-01-01",items:readiness.map(([k,a,b])=>({item:id?a:b,status:state[k]||"missing"})),purpose:"document-preparation-only"})}>{t("Ekspor checklist","Export checklist")}</button></div>
    </div>
  </section>;
}

export default function KnowledgeStudio(props:CountProps) {
  return <><IdentityGraph id={props.id}/><Discovery id={props.id}/><Impact {...props}/><Expertise id={props.id} counts={props.counts}/><AcademicCV id={props.id}/><Readiness id={props.id}/></>;
}
