"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  let lang = location.pathname.startsWith("/id/") ? "id" : (new URLSearchParams(location.search).get("lang") === "id" ? "id" : "en");
  const T = (id,en) => lang === "id" ? id : en;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const text = (s,n=1000) => typeof s==="string" ? s.slice(0,n) : "";
  const doiKey = s => text(s,350).trim().toLowerCase().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/,"");
  const validDoi = s => /^10\.\d{4,9}\/[^\s<>"'?#]+$/.test(doiKey(s));
  const doiUrl = s => "https://doi.org/" + encodeURI(doiKey(s));
  const safeUrl = s => {try{const u = new URL(s);return u.protocol==="https:"&&!u.username&&!u.password?u.href:"";}catch{return "";}};
  const link = (url, label, external=true) => safeUrl(url) || (!external && /^\/(?!\/)/.test(url)) ? '<a href="'+esc(url)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+(external?' ↗':' →')+'</a>' : esc(label);
  const stamp = s => s ? new Date(s).toLocaleString(lang==="id"?"id-ID":"en-GB",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"})+" WIB" : "—";
  const now = () => new Date().toISOString();
  const number = n => Number.isSafeInteger(n)&&n>=0;
  const owner = n => /^hosarie.*sibarani$/i.test(n.toLowerCase().replace(/[^a-z]/g,""));
  const storeKey="rahrn-intelligence-v1";
  const emptyState=()=>({counts:{},oa:null,oaAttempt:null,crAttempt:null,saved:[],projects:[],evidence:[],watch:[],activity:[]});
  let state=emptyState(),storageOK=true,catalog=null,catalogSource="",view="overview",loading=false,discoveryLoading=false,searchResults=[],searchError="",paperQuery="",paperYear="",paperSort="year",discoveryQuery="",searchYear="",searchMode="topic";
  const langText = {
    navigation:["Ruang kerja","Workspace"],free:["Tanpa API berbayar","No paid APIs"],privateLocal:["Catatan tersimpan di perangkat ini.","Notes stay on this device."],academic:["Dasbor Akademik","Academic Dashboard"],center:["Pusat Intelijen Riset","Research Intelligence Center"],export:["Ekspor data","Export data"],heading:["Pusat Intelijen Riset Terintegrasi","Integrated Research Intelligence Center"],subtitle:["Publikasi, sitasi, penemuan literatur dan jejaring kolaborasi dalam satu ruang kerja.","Publications, citations, literature discovery and collaboration in one workspace."],refresh:["Perbarui indeks","Refresh indices"],footer:["Data terukur, sumber transparan. Bukan penetapan indeksasi resmi.","Measured data, transparent sources. Not an official indexing determination."]
  };
  const nav=[
    ["overview","01","Ringkasan","Overview"],["modules","02","Studio RAHRN","RAHRN studios"],["identity","03","Identitas akademik","Academic identities"],["publications","04","Publikasi & sitasi","Publications & citations"],["discovery","05","Penemuan literatur","Literature discovery"],["library","06","Koleksi bacaan","Reading list"],["network","07","Jejaring & topik","Network & topics"],["projects","08","Agenda riset","Research agenda"],["watch","09","Pemantauan","Monitoring"],["evidence","10","Bukti indeksasi","Indexing evidence"],["sources","11","Sumber data","Data sources"]
  ];
  const modules=[
    ["Academic Knowledge Graph","Graf publikasi, profil, CV dan kepakaran.","Publication graph, profile, CV and expertise.","/id/academic#knowledge"],
    ["Citation Intelligence","Analisis sitasi, metadata dan visibilitas publikasi.","Citation, metadata and publication visibility.","https://ai.hossibarani.com/citation"],
    ["Research Discovery & Novelty","Pencarian literatur, kebaruan dan review.","Literature discovery, novelty and review.","https://ai.hossibarani.com/discovery"],
    ["Academic Expert Network","Pakar, mentor dan potensi kolaborator.","Experts, mentors and potential collaborators.","https://ai.hossibarani.com/pakar"],
    ["Legal Intelligence","Kajian hukum, analisis putusan dan riset.","Legal research and case analysis.","https://ai.hossibarani.com/legal"],
    ["Academic Research AI","Riset akademik dan alat bantu penelaahan.","Academic research and review utilities.","https://ai.hossibarani.com/research"],
    ["Academic Forensic","Pemeriksaan naskah dan integritas melalui AI Workspace.","Manuscript and integrity checks through AI Workspace.","https://ai.hossibarani.com/"],
    ["SEO & AI Visibility","Optimasi metadata dan keterlacakan sumber.","Metadata optimisation and source discoverability.","https://ai.hossibarani.com/seo"],
    ["RAHRN Journal","Portal jurnal dan publikasi ilmiah.","Journal portal and scholarly publication.","https://journal.hossibarani.com/jmcs"],
    ["RAHRN Digital Press","Penerbitan dan pengelolaan karya.","Publishing and work management.","https://print.hossibarani.com"]
  ];
  const logoPaths={"GARUDA":"garuda.webp","SINTA":"sinta.webp","Google Scholar":"google-scholar.webp","ORCID":"orcid.webp","Scopus Author ID":"scopus.webp","Web of Science":"web-of-science.webp","OpenAlex":"openalex.webp","ResearchGate":"researchgate.svg"};
  const fields = ["OpenAlex","Crossref","ORCID","Google Scholar","GARUDA","SINTA","Scopus","Web of Science","AI visibility"];
  const stages = ["planned","reading","writing","review","submitted","published"];
  const stageLabel = s => ({planned:T("Rencana","Planned"),reading:T("Telaah","Reading"),writing:T("Penulisan","Writing"),review:T("Review","Review"),submitted:T("Dikirim","Submitted"),published:T("Terbit","Published")})[s]||s;
  const outcome = ["verified","not_found","pending","restricted"];
  const outcomeLabel = s => ({verified:T("Bukti ditemukan","Evidence found"),not_found:T("Belum ditemukan","Not found"),pending:T("Menunggu verifikasi","Pending verification"),restricted:T("Akses terbatas","Restricted access")})[s]||s;
  function read(){
    try{
      const o=JSON.parse(localStorage.getItem(storeKey)||"null");if(!o||typeof o!=="object")return;
      const arr=(a,fn)=>Array.isArray(a)?a.slice(0,200).filter(fn):[];
      state.saved=arr(o.saved,x=>x&&validDoi(x.doi)&&typeof x.title==="string"&&typeof x.authors==="string"&&typeof x.journal==="string");
      state.projects=arr(o.projects,x=>x&&typeof x.id==="string"&&typeof x.title==="string"&&stages.includes(x.stage)&&typeof x.note==="string");
      state.evidence=arr(o.evidence,x=>x&&typeof x.id==="string"&&validDoi(x.doi)&&fields.includes(x.source)&&outcome.includes(x.status)&&typeof x.note==="string"&&(!x.url||safeUrl(x.url))&&typeof x.at==="string");
      state.watch=arr(o.watch,x=>x&&typeof x.id==="string"&&typeof x.query==="string"&&typeof x.created==="string");
      state.activity=arr(o.activity,x=>x&&typeof x.label==="string"&&typeof x.at==="string").slice(0,50);
      if(o.counts&&typeof o.counts==="object") for(const [k,v] of Object.entries(o.counts)) if(validDoi(k)&&v&&number(v.count)&&typeof v.at==="string")state.counts[k]=v;
      if(o.oa&&typeof o.oa==="object"&&typeof o.oa.at==="string"&&o.oa.rows&&typeof o.oa.rows==="object"){
        const rows={};for(const[k,v]of Object.entries(o.oa.rows))if(validDoi(k)&&v&&/^https:\/\/openalex\.org\/W\d+$/.test(v.id)&&number(v.count))rows[k]=v;
        if(Object.keys(rows).length===Object.keys(o.oa.rows).length)state.oa={at:o.oa.at,rows};
      }
      for(const k of ["oaAttempt","crAttempt"])if(o[k]&&typeof o[k].at==="string"&&typeof o[k].status==="string")state[k]=o[k];
    }catch{storageOK=false;}
  }
  function save(){try{localStorage.setItem(storeKey,JSON.stringify(state));storageOK=true;}catch{storageOK=false;toast(T("Penyimpanan lokal tidak tersedia; ekspor data sebelum menutup halaman.","Local storage is unavailable; export before closing."));}}
  function log(label){state.activity.unshift({at:now(),label});state.activity=state.activity.slice(0,50);save();}
  let toastTimer;
  function toast(msg){$("toast").textContent=msg;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,4000);}
  function showNotice(msg){$("notice").textContent=msg;}
  function uid(){return crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2);}
  function download(filename, payload, type="application/json"){
    const a=document.createElement("a"),u=URL.createObjectURL(new Blob([payload],{type}));a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);
  }
  function exportData(){download("RAHRN-Intelligence-1.0.json",JSON.stringify({version:1,exportedAt:now(),catalog,source:catalogSource,workspace:state},null,2));toast(T("Ekspor siap.","Export ready."));}
  const known = () => catalog?.papers||[];
  const currentCounts=()=>known().filter(p=>number(state.counts[p.doi]?.count));
  const currentOA=()=>known().filter(p=>state.oa?.rows[p.doi]);
  const stat=(label,value,detail)=>'<div class="card stat"><span class="label">'+esc(label)+'</span><strong>'+esc(value)+'</strong><small>'+esc(detail)+'</small></div>';
  const head=(title,subtitle="",action="")=>'<div class="section-head"><div><h2>'+esc(title)+'</h2>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div>'+action+'</div>';
  const btn=(label,action,value="",cls="small")=>'<button class="'+esc(cls)+'" type="button" data-action="'+esc(action)+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';
  const pill=(s,cls="")=>'<span class="pill '+cls+'">'+esc(s)+'</span>';
  const empty=msg=>'<div class="empty">'+esc(msg)+'</div>';
  const bar=(name,n,max)=>'<div class="barrow"><span>'+esc(name)+'</span><span class="bartrack"><span class="bar" style="width:'+Math.round(max?100*n/max:0)+'%"></span></span><b>'+n+'</b></div>';
  function metrics(){const list=currentCounts(),complete=list.length===known().length&&list.length>0;
    const nums=list.map(p=>state.counts[p.doi].count).sort((a,b)=>b-a);
    return {total:complete?nums.reduce((s,n)=>s+n,0):"—",h:complete?nums.filter((n,i)=>n>=i+1).length:"—",n:list.length};}
  function overview(){const m=metrics(),years={};for(const p of known())years[p.year]=(years[p.year]||0)+1;
    return '<div class="grid stats">'+stat(T("Publikasi DOI","DOI publications"),known().length,T("Katalog akademik","Academic catalogue"))+stat(T("Sitasi Crossref","Crossref citations"),m.total,m.n+"/"+known().length+" DOI · "+T("hasil terakhir","last retrieved"))+stat("h-index Crossref",m.h,T("Koleksi DOI; data terakhir","DOI collection; last retrieved"))+stat(T("OpenAlex cocok","OpenAlex matches"),state.oa?currentOA().length:"—",state.oa?stamp(state.oa.at):T("Belum diperiksa","Not checked"))+'</div>'+
    head(T("Aktivitas riset","Research activity"),T("Data katalog dan ruang kerja lokal","Catalogue and local workspace data"))+
    '<div class="grid two"><div class="card"><h3>'+T("Publikasi per tahun","Publications by year")+'</h3>'+Object.entries(years).sort().map(([y,n])=>bar(y,n,Math.max(1,...Object.values(years)))).join("")+'</div><div class="card"><h3>'+T("Agenda & bukti","Agenda & evidence")+'</h3>'+[["projects",state.projects.length,T("Agenda riset","Research projects")],["library",state.saved.length,T("Koleksi bacaan","Saved literature")],["watch",state.watch.length,T("Topik dipantau","Watched topics")],["evidence",state.evidence.length,T("Catatan bukti","Evidence records")]].map(([v,n,label])=>'<div class="row space" style="padding:10px 0;border-bottom:1px solid #e9eeeb"><span>'+esc(label)+' · <b>'+n+'</b></span>'+btn(T("Buka","Open"),"navigate",v)+'</div>').join("")+'</div></div>'+
    head(T("Studio riset RAHRN","RAHRN research studios"),T("Terhubung melalui tautan; data setiap studio tetap terpisah.","Connected by links; each studio keeps its own data."),btn(T("Lihat semua","View all"),"navigate","modules"))+'<div class="grid">'+modules.slice(0,3).map(tile).join("")+'</div>'+
    head(T("Aktivitas terbaru","Recent activity"))+'<div class="card">'+(state.activity.length?'<ul class="feed">'+state.activity.slice(0,6).map(a=>'<li><small>'+esc(stamp(a.at))+'</small><br>'+esc(a.label)+'</li>').join("")+'</ul>':empty(T("Belum ada aktivitas pada perangkat ini.","No activity on this device.")))+'</div>';
  }
  function tile(m){const path=m[3].startsWith("/") ? (lang==="en"?m[3].replace(/^\/id/,""):m[3]):m[3];return '<div class="card tile"><h3>'+esc(m[0])+'</h3><p>'+esc(T(m[1],m[2]))+'</p>'+link(path,T("Buka studio","Open studio"),!path.startsWith("/"))+'</div>';}
  function moduleView(){return head(T("Studio dan infrastruktur RAHRN","RAHRN studios and infrastructure"),T("Navigasi terpadu; tidak menyalin data privat atau login layanan lain.","Unified navigation; no copying private data or other service logins."))+'<div class="grid">'+modules.map(tile).join("")+'</div>';}
  function identity(){return head(T("Identitas akademik","Academic identities"),catalog.author+" · "+catalog.university)+'<div class="grid">'+catalog.profiles.map(p=>{
    const detail=p.name==="OpenAlex"?T("Klaim terakhir 2 Jan 2027: pending; ORCID terhubung pada akun, belum tampil publik.","Last checked 2 Jan 2027: claim pending; ORCID linked to account, not public yet."):p.name==="ORCID"?T("ID tercatat; penautan OpenAlex pada akun terverifikasi 2 Jan 2027.","ID recorded; OpenAlex account linkage verified 2 Jan 2027."):p.name==="ResearchGate"?T("Tautan profil dari peneliti; publikasi dan metrik diperiksa di ResearchGate, bukan sinkronisasi langsung.","Profile link supplied by the researcher; publications and metrics are checked on ResearchGate, not synchronized live."):T("Pengenal dari katalog akademik; bukan sinkronisasi langsung.","Identifier from academic catalogue; not live synchronization.");
    return '<div class="card identity">'+(logoPaths[p.name]?'<img class="identity-brand" alt="" loading="lazy" src="/images/academic-identities/'+logoPaths[p.name]+'">':'')+'<h3>'+esc(p.name)+'</h3><p><b>'+esc(p.identifier)+'</b></p>'+pill(p.name==="OpenAlex"?T("Menunggu klaim","Claim pending"):T("ID tercatat","ID recorded"),p.name==="OpenAlex"?"warn":"neutral")+'<p class="muted" style="margin-top:12px">'+esc(detail)+'</p>'+(safeUrl(p.url)?link(p.url,T("Lihat profil","View profile")):"")+'</div>';}).join("")+'</div>';}
  function paperItem(p,mode){const cr=state.counts[p.doi],oa=state.oa?.rows[p.doi],saved=state.saved.some(x=>x.doi===p.doi);return '<div class="paper"><div class="data"><h3>'+link(doiUrl(p.doi),p.title)+'</h3><p>'+esc(p.authors||"—")+'</p><p>'+esc(p.journal||"—")+' · '+esc(p.year||"—")+'</p><p>'+esc(p.doi)+'</p>'+(mode==="publications"?(cr?'<small>Crossref: '+esc(stamp(cr.at))+'</small>':'<small>Crossref: '+T("belum diperiksa","not checked")+'</small>')+(oa?' · '+link(oa.id,"OpenAlex"):""):"")+'</div><div class="actions">'+(mode==="publications"?'<span class="big">'+(cr?.count??"—")+'</span><small>Crossref</small>':"")+ (mode==="library"?btn(T("Hapus dari koleksi","Remove"),"unsave",p.doi,"small danger"):btn(saved?T("Tersimpan","Saved"):T("Simpan","Save"),"save-paper",p.doi))+'</div></div>';}
  function publications(){const list=known().filter(p=>(!paperYear||p.year===paperYear)&&[p.title,p.authors,p.journal,p.doi].join(" ").toLowerCase().includes(paperQuery.toLowerCase())).sort((a,b)=>paperSort==="citations"?(state.counts[b.doi]?.count??-1)-(state.counts[a.doi]?.count??-1):Number(b.year)-Number(a.year));return head(T("Publikasi & sitasi","Publications & citations"),T("Katalog DOI terdeduplikasi. Tanda — berarti belum terverifikasi.","Deduplicated DOI catalogue. A dash means not verified."),btn("CSV","csv"))+'<div class="card"><form id="paperFilter" class="filters"><label><span>'+T("Cari judul, penulis atau DOI","Search title, author or DOI")+'</span><input name="query" value="'+esc(paperQuery)+'" placeholder="DOI / Raja Ali Haji"></label><label><span>'+T("Tahun","Year")+'</span><select name="year"><option value="">'+T("Semua","All")+'</option>'+[...new Set(known().map(p=>p.year))].sort().reverse().map(y=>'<option '+(y===paperYear?'selected':'')+'>'+esc(y)+'</option>').join("")+'</select></label><label><span>'+T("Urutkan","Sort")+'</span><select name="sort"><option value="year">'+T("Terbaru","Newest")+'</option><option value="citations" '+(paperSort==="citations"?"selected":"")+'>'+T("Sitasi","Citations")+'</option></select></label><button class="primary">'+T("Terapkan","Apply")+'</button></form><small>'+list.length+" / "+known().length+'</small>'+(list.length?list.map(p=>paperItem(p,"publications")).join(""):empty(T("Tidak ada publikasi yang cocok.","No matching publications.")))+'</div>';}
  function discovery(){return head(T("Penemuan literatur","Literature discovery"),T("Cari metadata Crossref publik. Jangan masukkan isi naskah privat atau informasi rahasia.","Search public Crossref metadata. Do not enter private manuscript content or confidential information."))+'<div class="card"><form id="discoverForm" class="filters"><label><span>'+T("Topik atau DOI","Topic or DOI")+'</span><input name="query" required maxlength="180" value="'+esc(discoveryQuery)+'" placeholder="Vicarious liability, corrective justice"></label><label><span>'+T("Jenis pencarian","Search type")+'</span><select name="mode"><option value="topic">'+T("Topik","Topic")+'</option><option value="doi" '+(searchMode==="doi"?"selected":"")+'>DOI</option></select></label><label><span>'+T("Tahun mulai (opsional)","From year (optional)")+'</span><input name="year" type="number" min="1800" max="2100" value="'+esc(searchYear)+'" placeholder="2022"></label><button class="primary" '+(discoveryLoading?"disabled":"")+'>'+T(discoveryLoading?"Mencari…":"Cari",discoveryLoading?"Searching…":"Search")+'</button></form><p class="muted">'+T("Kueri yang dikirim akan diterima Crossref. Hasil tidak otomatis menjadi karya Bapak; simpan sebagai referensi.","Submitted queries are sent to Crossref. Results are not automatically attributed to you; save as references.")+'</p>'+(searchError?'<p role="alert">'+esc(searchError)+'</p>':"")+(searchResults.length?searchResults.map(p=>paperItem(p,"results")).join(""):empty(T("Hasil penelusuran akan tampil di sini.","Search results will appear here.")))+'</div>';}
  function library(){return head(T("Koleksi bacaan","Reading list"),T("Referensi pilihan tersimpan di browser ini, bukan tambahan profil akademik.","Selected references are stored in this browser, not added to your academic profile."))+'<div class="card">'+(state.saved.length?state.saved.map(p=>paperItem(p,"library")).join(""):empty(T("Simpan hasil dari Penemuan literatur atau Publikasi.","Save results from Literature discovery or Publications.")))+'</div>';}
  function network(){const people={};for(const p of known())for(const n of new Set(p.authors.split(", ").filter(n=>!owner(n))))people[n]=(people[n]||0)+1;
    const top=Object.entries(people).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));return head(T("Jejaring dan topik riset","Research network and topics"),T("Hubungan berdasarkan katalog DOI; bukan identifikasi atau peringkat kepakaran independen.","Links from the DOI catalogue; not independent expert identification or ranking."))+'<div class="grid two"><div class="card"><h3>'+T("Rekan penulis","Co-authors")+' · '+top.length+'</h3>'+top.map(([n,v])=>bar(n,v,Math.max(1,...top.map(r=>r[1])))).join("")+'</div><div class="card"><h3>'+T("Bidang kajian terpetakan","Mapped research fields")+'</h3>'+catalog.topics.map(t=>bar(T(t.labels[0],t.labels[1]),known().filter(p=>t.dois.includes(p.doi)).length,Math.max(1,...catalog.topics.map(x=>x.dois.length)))).join("")+'<div style="margin-top:16px">'+link(lang==="id"?"/id/academic#knowledge":"/academic#knowledge",T("Buka Knowledge Graph","Open Knowledge Graph"),false)+'</div></div></div>';}
  function projects(){return head(T("Agenda riset","Research agenda"),T("Catatan lokal. Hindari menyimpan isi disertasi rahasia pada perangkat bersama.","Local notes. Avoid storing confidential dissertation content on a shared device."))+'<div class="grid two"><div class="card"><h3>'+T("Tambah agenda","Add project")+'</h3><form id="projectForm"><label class="field"><span>'+T("Judul / agenda","Title / agenda")+'</span><input name="title" maxlength="180" required placeholder="Vicarious Liability"></label><label class="field"><span>'+T("Catatan singkat","Short note")+'</span><textarea name="note" maxlength="1000"></textarea></label><button class="primary">'+T("Tambah agenda","Add project")+'</button></form></div><div class="card"><h3>'+T("Daftar agenda","Project list")+'</h3>'+(state.projects.length?state.projects.map(p=>'<div class="paper"><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.note)+'</p><label class="field"><span>'+T("Tahap","Stage")+'</span><select data-project="'+esc(p.id)+'">'+stages.map(s=>'<option value="'+s+'" '+(p.stage===s?"selected":"")+'>'+stageLabel(s)+'</option>').join("")+'</select></label></div><div class="actions">'+btn(T("Hapus","Remove"),"remove-project",p.id,"small danger")+'</div></div>').join(""):empty(T("Belum ada agenda.","No projects yet.")))+'</div></div>';}
  function watch(){return head(T("Pemantauan riset","Research monitoring"),T("Pencarian ulang manual dan status pengecekan lokal. Tidak ada cron atau API premium baru.","Manual re-search and local check status. No new cron jobs or premium APIs."))+'<div class="grid two"><div class="card"><h3>'+T("Tambah topik pantauan","Add watched topic")+'</h3><form id="watchForm"><label class="field"><span>'+T("Kata kunci publik","Public keyword")+'</span><input name="query" maxlength="180" required placeholder="Malay ethical constitutionalism"></label><button class="primary">'+T("Simpan topik","Save topic")+'</button></form><p class="muted" style="margin-top:12px">'+T("Topik tidak dikirim hingga Bapak menekan Cari ulang.","Topics are not transmitted until you click Search again.")+'</p></div><div class="card"><h3>'+T("Topik pantauan","Watched topics")+'</h3>'+(state.watch.length?state.watch.map(w=>'<div class="paper"><div><h3>'+esc(w.query)+'</h3><small>'+T("Terakhir dicari: ","Last searched: ")+esc(stamp(w.last))+'</small></div><div class="actions">'+btn(T("Cari ulang","Search again"),"run-watch",w.id)+btn(T("Hapus","Remove"),"remove-watch",w.id,"small danger")+'</div></div>').join(""):empty(T("Belum ada topik pantauan.","No watched topics.")))+'</div></div>'+head(T("Status pemutakhiran indeks","Index update status"))+'<div class="grid two">'+sourceCard("Crossref",state.crAttempt,T("Metadata DOI publik","Public DOI metadata"))+sourceCard("OpenAlex",state.oaAttempt,T("Pencocokan DOI publik tanpa kunci","Public DOI matching without a key"))+'</div>';}
  function sourceCard(name,a,description){return '<div class="card source"><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p>'+pill(a?(a.status==="ok"?T("Terbaca","Retrieved"):a.status==="partial"?T("Sebagian","Partial"):T("Tidak tersedia","Unavailable")):T("Belum dijalankan","Not run"),a?.status==="ok"?"":"warn")+'<p class="muted" style="margin-top:10px">'+esc(stamp(a?.at))+'</p></div>';}
  function evidence(){return head(T("Bukti indeksasi & visibilitas","Indexing & visibility evidence"),T("Catatan pemeriksaan manual. Status resmi harus dibuktikan pada sumbernya; tidak ada scraping Google Scholar/Scopus.","Manual verification log. Official status requires source evidence; no scraping of Google Scholar/Scopus."))+'<div class="grid two"><div class="card"><h3>'+T("Tambah bukti","Add evidence")+'</h3><form id="evidenceForm"><label class="field"><span>DOI</span><select name="doi" required>'+known().map(p=>'<option value="'+esc(p.doi)+'">'+esc(p.doi)+'</option>').join("")+'</select></label><label class="field"><span>'+T("Sumber","Source")+'</span><select name="source">'+fields.map(s=>'<option>'+esc(s)+'</option>').join("")+'</select></label><label class="field"><span>'+T("Hasil pemeriksaan","Result")+'</span><select name="status">'+outcome.map(s=>'<option value="'+s+'">'+outcomeLabel(s)+'</option>').join("")+'</select></label><label class="field"><span>'+T("URL bukti HTTPS (wajib jika ditemukan)","HTTPS evidence URL (required if found)")+'</span><input type="url" name="url" maxlength="600" placeholder="https://…"></label><label class="field"><span>'+T("Catatan","Note")+'</span><textarea name="note" maxlength="500"></textarea></label><button class="primary">'+T("Simpan bukti","Save evidence")+'</button></form></div><div class="card"><h3>'+T("Log pemeriksaan","Verification log")+'</h3>'+(state.evidence.length?state.evidence.map(e=>'<div class="paper"><div><h3>'+esc(e.source)+" · "+outcomeLabel(e.status)+'</h3><p>'+esc(e.doi)+'</p><small>'+esc(stamp(e.at))+'</small><p>'+esc(e.note)+'</p>'+(e.url?link(e.url,T("Lihat bukti","View evidence")):"")+'</div><div class="actions">'+btn(T("Hapus","Remove"),"remove-evidence",e.id,"small danger")+'</div></div>').join(""):empty(T("Belum ada catatan bukti.","No evidence records yet.")))+'</div></div>';}
  function sources(){const fixed=[["Crossref",T("Metadata dan sitasi DOI, pencarian sesuai permintaan.","DOI metadata and citations, on-demand search."),"https://api.crossref.org/","api"],["OpenAlex",T("Cek DOI publik jika akses tanpa kunci tersedia; jika ditolak, buka profil.","Public DOI check if keyless access is available; otherwise open profile."),"https://openalex.org/authors/A5034600883","api"],["ORCID",T("Tautan profil; API berautentikasi belum diaktifkan.","Profile link; authenticated API not enabled."),"https://orcid.org/0009-0000-3075-4733","link"],["ResearchGate",T("Tautan jejaring akademik; tidak mengambil metrik atau publikasi otomatis.","Academic network link; no automatic retrieval of metrics or publications."),"https://www.researchgate.net/profile/Hos-Sibarani","link"],["Scopus, Web of Science, SINTA, Scholar, GARUDA",T("Gunakan tautan identitas dan bukti pemeriksaan manual. Tidak ada akses berbayar atau pengambilan otomatis.","Use identifier links and manual evidence. No paid access or automatic scraping."),"","link"]];
    return head(T("Sumber data & batas akses","Data sources & access limits"),T("Tanpa kredensial baru, tanpa API premium, tanpa perubahan pada akun akademik.","No new credentials, premium APIs or changes to academic accounts."))+'<div class="grid two">'+fixed.map(([n,d,u,mode])=>'<div class="card source '+(mode==="link"?"warn":"")+'"><h3>'+esc(n)+'</h3>'+pill(mode==="api"?T("Sesuai permintaan","On demand"):T("Tautan/manual","Link/manual"),mode==="link"?"neutral":"")+'<p style="margin-top:10px">'+esc(d)+'</p>'+(u?link(u,T("Sumber asli","Source")):"")+'</div>').join("")+'</div>'+head(T("Katalog dan privasi","Catalogue and privacy"))+'<div class="card"><p>'+T("Katalog memakai data publik dasbor akademik RAHRN. Bila API internal tidak tersedia, salinan katalog berlabel digunakan.","Catalogue uses public RAHRN academic dashboard data. If its internal API is unavailable, a labelled catalogue snapshot is used.")+'</p><p>'+T("Catatan, koleksi, agenda dan log disimpan di localStorage. Tidak ada akun baru, sinkronisasi antarperangkat, atau akses ke naskah pribadi. Ekspor JSON secara berkala.","Notes, collections, projects and logs use localStorage. No new accounts, cross-device synchronization or access to private manuscripts. Export JSON periodically.")+'</p><p><b>'+esc(catalogSource)+'</b></p><p>'+T("Penyimpanan lokal: ","Local storage: ")+esc(storageOK?T("tersedia","available"):T("tidak tersedia","unavailable"))+'</p><button data-action="local-export" class="primary">'+T("Ekspor cadangan JSON","Export JSON backup")+'</button></div>';}
  const screens={overview,modules:moduleView,identity,publications,discovery,library,network,projects,watch,evidence,sources};
  function render(){
    document.documentElement.lang=lang;
    for(const el of document.querySelectorAll("[data-i]")){const a=langText[el.dataset.i];if(a)el.textContent=T(a[0],a[1]);}
    $("lang").textContent=lang==="id"?"EN":"ID";$("lang").setAttribute("aria-label",T("Switch to English","Ganti ke Bahasa Indonesia"));
    $("academicBack").href=lang==="id"?"/id/academic":"/academic";
    $("autonomousLink").href=(lang==="id"?"/id":"")+"/academic/intelligence/autonomous";
    $("strategicLink").href=(lang==="id"?"/id":"")+"/academic/intelligence/strategic";
    $("navigation").innerHTML=nav.map(([v,n,id,en])=>'<button type="button" data-action="navigate" data-value="'+v+'" aria-current="'+(view===v)+'">'+esc(T(id,en))+'</button>').join("");
    $("refresh").disabled=loading||!catalog;$("refresh").textContent=loading?T("Memeriksa…","Checking…"):T("Perbarui indeks","Refresh indices");
    $("export").disabled=!catalog;
    $("screen").innerHTML=catalog?screens[view]():empty(T("Memuat katalog akademik…","Loading academic catalogue…"));
    if(catalog&&!loading)showNotice(catalog.author+" · "+catalog.university+" · "+catalogSource+(storageOK?"":" · "+T("Penyimpanan lokal tidak tersedia","Local storage unavailable")));
  }
  function validateCatalogue(c){
    if(!c||c.version!==1||typeof c.author!=="string"||typeof c.university!=="string"||!Array.isArray(c.papers)||!Array.isArray(c.profiles)||!Array.isArray(c.topics)||!c.papers.length||c.papers.length>300)throw Error("catalog");
    const seen=new Set();c.papers=c.papers.filter(p=>p&&validDoi(p.doi)&&typeof p.title==="string"&&typeof p.authors==="string"&&typeof p.journal==="string"&&typeof p.year==="string").map(p=>({...p,doi:doiKey(p.doi)})).filter(p=>!seen.has(p.doi)&&seen.add(p.doi));
    if(!c.papers.length)throw Error("empty");
    c.profiles=c.profiles.filter(p=>p&&typeof p.name==="string"&&typeof p.identifier==="string"&&typeof p.url==="string");
    c.topics=c.topics.filter(t=>t&&Array.isArray(t.labels)&&t.labels.length===2&&t.labels.every(s=>typeof s==="string")&&Array.isArray(t.dois));
    return c;
  }
  async function fetchJSON(url,ms=8500){const r=await fetch(url,{signal:AbortSignal.timeout(ms),referrerPolicy:"no-referrer",credentials:url.startsWith("/")?"same-origin":"omit"});if(!r.ok)throw Object.assign(Error("HTTP "+r.status),{status:r.status});return r.json();}
  async function load(){
    try{catalog=validateCatalogue(await fetchJSON("/api/research-intelligence",4500));catalogSource="RAHRN Academic Catalogue · API";}
    catch{try{catalog=validateCatalogue(await fetchJSON("/research-intelligence/catalog.json",4500));catalogSource=T("Salinan katalog · 2 Jan 2027","Catalogue snapshot · 2 Jan 2027");}catch{showNotice(T("Katalog belum dapat dimuat. Muat ulang halaman.","Catalogue unavailable. Reload the page."));$("screen").innerHTML=empty(T("Tidak ada data yang dapat ditampilkan.","No data available."));return;}}
    render();
  }
  function mapCR(w){if(!w||!validDoi(w.DOI))return null;const title=text(w.title?.[0]);if(!title)return null;return {doi:doiKey(w.DOI),title,authors:Array.isArray(w.author)?w.author.slice(0,100).map(a=>[text(a?.given),text(a?.family)].filter(Boolean).join(" ")||text(a?.name)).filter(Boolean).join(", "):"",year:String(w.issued?.["date-parts"]?.[0]?.[0]||""),journal:text(w["container-title"]?.[0])};}
  async function runDiscovery(q,mode,year){
    if(discoveryLoading)return;discoveryQuery=q.trim();searchMode=mode;searchYear=year;searchError="";searchResults=[];
    if(!discoveryQuery||discoveryQuery.length>180 || (mode==="doi"&&!validDoi(q)) || (year&&(!/^\d{4}$/.test(year)||+year<1800||+year>2100))){searchError=T("Periksa kueri, tahun atau format DOI.","Check query, year or DOI format.");render();return;}
    discoveryLoading=true;render();
    try{const u=mode==="doi"?"https://api.crossref.org/works/"+encodeURIComponent(doiKey(q)):"https://api.crossref.org/works?"+new URLSearchParams({"query.bibliographic":q,rows:"15",select:"DOI,title,author,issued,container-title",...(year?{filter:"from-pub-date:"+year+"-01-01"}:{})});
      const data=await fetchJSON(u);const list=mode==="doi"?[data.message]:data.message?.items;if(!Array.isArray(list))throw Error("bad response");
      const seen=new Set();searchResults=list.map(mapCR).filter(p=>p&&!seen.has(p.doi)&&seen.add(p.doi));
      if(!searchResults.length)searchError=T("Tidak ada hasil metadata untuk kueri ini.","No metadata results for this query.");
      log("Crossref search · "+searchResults.length+" records");
    }catch(e){searchError=T("Crossref tidak dapat diakses saat ini. Tidak ada hasil yang dianggap terverifikasi.","Crossref is unavailable. No results were verified.")+(e.status?" HTTP "+e.status:"");}
    finally{discoveryLoading=false;render();}
  }
  async function refresh(){
    if(loading||!catalog)return;loading=true;render();let success=0;
    for(const p of known()){
      showNotice(T("Memeriksa Crossref ","Checking Crossref ")+(success+1)+"/"+known().length+" · "+p.doi);
      try{const d=await fetchJSON("https://api.crossref.org/works/"+encodeURIComponent(p.doi));
        const w=d.message;if(doiKey(w?.DOI)!==p.doi||!number(w?.["is-referenced-by-count"]))throw Error("invalid record");
        state.counts[p.doi]={count:w["is-referenced-by-count"],at:now()};success++;
      }catch(e){if([401,403,429].includes(e.status))break;}
    }
    state.crAttempt={at:now(),status:success===known().length?"ok":success?"partial":"error"};
    showNotice(T("Memeriksa OpenAlex…","Checking OpenAlex…"));
    try{const d=await fetchJSON("https://api.openalex.org/works?"+new URLSearchParams({filter:"doi:"+known().map(p=>p.doi).join("|"),select:"id,doi,cited_by_count",per_page:"100"}));
      if(!Array.isArray(d.results)||d.meta?.count!==d.results.length)throw Error("incomplete");
      const rows={};for(const w of d.results){const key=doiKey(w.doi);if(!known().some(p=>p.doi===key)||!/^https:\/\/openalex\.org\/W\d+$/.test(w.id)||!number(w.cited_by_count)||rows[key])throw Error("invalid");rows[key]={id:w.id,count:w.cited_by_count};}
      state.oa={at:now(),rows};state.oaAttempt={at:now(),status:"ok"};
    }catch{state.oaAttempt={at:now(),status:"error"};}
    loading=false;log("Index check · Crossref "+success+"/"+known().length+" · OpenAlex "+state.oaAttempt.status);render();
    toast(T("Pengecekan selesai. Lihat status sumber; data lama tetap berlabel tanggal.","Check finished. See source status; old data retains its timestamp."));
  }
  function csv(){const safe=v=>{let s=String(v??"").replace(/^[\s\u0000-\u001f]+/,"");if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const rows=[["DOI","Title","Authors","Journal","Year","Crossref citations","Checked at","OpenAlex record"],...known().map(p=>[p.doi,p.title,p.authors,p.journal,p.year,state.counts[p.doi]?.count??"",state.counts[p.doi]?.at??"",state.oa?.rows[p.doi]?.id??""])];download("RAHRN-publications.csv","\uFEFF"+rows.map(r=>r.map(safe).join(",")).join("\r\n"),"text/csv;charset=utf-8");}
  function navigate(v){if(!screens[v])return;view=v;render();$("main").scrollIntoView({block:"start"});}
  document.addEventListener("click",e=>{
    const button=e.target.closest("button[data-action]");if(!button||!catalog)return;const a=button.dataset.action,v=button.dataset.value;
    if(a==="navigate")navigate(v);
    if(a==="local-export")exportData();if(a==="csv")csv();
    if(a==="save-paper"){const p=[...known(),...searchResults].find(p=>p.doi===v);if(p&&!state.saved.some(x=>x.doi===v)){if(state.saved.length>=200)return toast(T("Koleksi penuh; ekspor dan hapus beberapa item.","Reading list full; export and remove items."));state.saved.push(p);log("Reading list · "+v);render();toast(T("Disimpan ke koleksi.","Saved to reading list."));}}
    if(a==="unsave"){state.saved=state.saved.filter(p=>p.doi!==v);save();render();}
    if(a==="remove-project"){state.projects=state.projects.filter(x=>x.id!==v);save();render();}
    if(a==="remove-evidence"){state.evidence=state.evidence.filter(x=>x.id!==v);save();render();}
    if(a==="remove-watch"){state.watch=state.watch.filter(x=>x.id!==v);save();render();}
    if(a==="run-watch"){if(discoveryLoading)return toast(T("Pencarian sedang berlangsung.","A search is in progress."));const w=state.watch.find(x=>x.id===v);if(w){w.last=now();save();view="discovery";void runDiscovery(w.query,"topic","");}}
  });
  document.addEventListener("change",e=>{const select=e.target.closest("select[data-project]");if(select){const p=state.projects.find(x=>x.id===select.dataset.project);if(p&&stages.includes(select.value)){p.stage=select.value;log("Project stage · "+select.value);render();}}});
  document.addEventListener("submit",e=>{e.preventDefault();const f=e.target,d=new FormData(f),get=k=>String(d.get(k)||"").trim();if(!catalog)return;
    if(f.id==="paperFilter"){paperQuery=get("query");paperYear=get("year");paperSort=get("sort");render();}
    if(f.id==="discoverForm")void runDiscovery(get("query"),get("mode"),get("year"));
    if(f.id==="projectForm"&&get("title")){if(state.projects.length>=200)return toast(T("Batas 200 agenda.","200 project limit."));state.projects.unshift({id:uid(),title:get("title").slice(0,180),note:get("note").slice(0,1000),stage:"planned"});log("New project");render();}
    if(f.id==="watchForm"&&get("query")){if(state.watch.length>=100)return toast(T("Batas 100 topik.","100 topic limit."));state.watch.unshift({id:uid(),query:get("query").slice(0,180),created:now()});log("Watch topic added");render();}
    if(f.id==="evidenceForm"){let url=get("url"),status=get("status");if(!known().some(p=>p.doi===get("doi"))||!fields.includes(get("source"))||!outcome.includes(status)||(url&&!safeUrl(url))||(status==="verified"&&!safeUrl(url)))return toast(T("Masukkan URL bukti HTTPS yang valid.","Enter a valid HTTPS evidence URL."));if(state.evidence.length>=200)return toast(T("Batas 200 bukti.","200 evidence limit."));state.evidence.unshift({id:uid(),doi:get("doi"),source:get("source"),status,url,note:get("note").slice(0,500),at:now()});log("Evidence logged · "+get("source"));render();}
  });
  $("lang").addEventListener("click",()=>{lang=lang==="id"?"en":"id";if(catalogSource.includes("2027"))catalogSource=T("Salinan katalog · 2 Jan 2027","Catalogue snapshot · 2 Jan 2027");render();});
  $("export").addEventListener("click",exportData);$("refresh").addEventListener("click",refresh);
  read();render();void load();
})();
