import Link from "next/link";
import { cyberLabs } from "@/lib/lexnusa/mayantara/cyber-labs";
import { coursePath, roomPath } from "@/lib/lexnusa/mayantara/course";
import LabQuiz from "./LabQuiz";

export const metadata = { title: "Laboratorium Interaktif Siber | LexNusa", description: "Praktikum keamanan siber defensif dan analisis hukum dengan LMS Mayantara." };

export default function Page() {
 return <main className="bg-slate-50 text-slate-900">
  <section className="bg-slate-950 text-white">
   <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
    <nav className="flex flex-wrap gap-5 text-sm text-teal-200"><Link href="/ai-lab">AI &amp; Digital Systems Lab</Link><Link href={coursePath}>Hukum Kejahatan Mayantara</Link></nav>
    <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">Laboratorium Interaktif Siber</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">Kerjakan tiga simulasi defensif, uji pemahaman, lalu susun laporan berbasis bukti. Mahasiswa terdaftar dapat menyimpan draf, mengirim laporan dan melihat nilai serta umpan balik dosen di LMS.</p>
    <div className="mt-7 flex flex-wrap gap-3"><Link href={roomPath} className="rounded-xl bg-teal-400 px-5 py-3 font-bold text-slate-950">Buka progres saya</Link><Link href={coursePath+"/lecturer"} className="rounded-xl border border-slate-400 px-5 py-3 font-semibold">Dasbor dosen</Link></div>
   </div>
  </section>
  <div className="mx-auto max-w-6xl space-y-8 px-6 py-10">
   <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6"><strong>Petunjuk:</strong> seluruh data dan kejadian adalah fiktif. Kuis latihan memberikan umpan balik langsung, tetapi skor kuis hanya tampil selama sesi halaman ini dan bukan nilai resmi. Progres yang tersimpan berasal dari draf dan laporan LMS; dosen memberi nilai formatif melalui rubrik 100 poin. Jangan menguji sistem nyata atau memasukkan data pribadi.</div>
   {cyberLabs.map(lab=><article key={lab.id} id={lab.id} className="scroll-mt-24 space-y-6 rounded-2xl border bg-white p-6 sm:p-8">
    <header><p className="text-sm font-semibold text-teal-800">{lab.suggested}</p><h2 className="mt-2 text-2xl font-bold">{lab.title}</h2></header>
    <div className="rounded-xl bg-slate-100 p-5 leading-7"><h3 className="mb-2 font-bold">Skenario simulasi</h3><p>{lab.case}</p></div>
    <LabQuiz questions={lab.quiz}/>
    <section className="border-t pt-6"><h3 className="text-xl font-bold">Laporan praktikum</h3><p className="mt-3 leading-7">{lab.deliverable}</p><ul className="mt-3 list-disc space-y-2 pl-5">{lab.questions.map(q=><li key={q}>{q}</li>)}</ul>
    <Link href={roomPath+"?assignment="+lab.id} className="mt-6 inline-flex rounded-xl bg-teal-900 px-5 py-3 font-bold text-white">Simpan / kirim laporan di LMS</Link></section>
   </article>)}
   <p className="text-sm text-slate-600">NULL//SEC tetap tersedia sebagai <a href="https://null-sec.info/" target="_blank" rel="noopener noreferrer" className="underline">sumber latihan eksternal</a>. Progres eksternal tidak tersinkron dengan LMS.</p>
  </div>
 </main>;
}
