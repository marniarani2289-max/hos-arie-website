import Link from "next/link";

export default function KanStudyLink() {
  return <section id="belajar-kan-pf" aria-labelledby="kan-study-title" className="my-10 rounded-2xl border border-teal-200 bg-teal-50 p-6 text-slate-900 md:p-10">
    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-800">Belajar mandiri • 14 hari</p>
    <h2 id="kan-study-title" className="text-2xl font-semibold md:text-3xl">Persiapan KAN PF Provinsi Kepri</h2>
    <p className="mt-4 max-w-3xl leading-7">36 slide tentang regulasi SPMI dan SPME, kompetensi guru dan kepala sekolah, serta tindak lanjut akreditasi. Dilengkapi catatan belajar, latihan wawancara, dan sumber resmi oleh Dr. Hos Arie Sibarani.</p>
    <Link href="/belajar/kan-pf-kepri" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800">Buka materi 36 slide →</Link>
    <p className="mt-4 text-sm text-slate-600">Bisa dibaca langsung tanpa login. Bahan latihan, bukan kisi-kisi resmi seleksi.</p>
  </section>;
}
