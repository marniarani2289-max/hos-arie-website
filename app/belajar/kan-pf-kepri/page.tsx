import type { Metadata } from "next";
import Link from "next/link";
import StudyDeck from "./StudyDeck";
import styles from "./study.module.css";

const title = "Persiapan KAN PF Kepri: SPMI, SPME dan Kompetensi GTK";
const description = "Program belajar mandiri 14 hari oleh Dr. Hos Arie Sibarani: 36 slide, regulasi penjaminan mutu, kompetensi guru dan kepala sekolah, latihan kasus, serta rencana tindak lanjut.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/belajar/kan-pf-kepri" },
  openGraph: { title, description, url: "/belajar/kan-pf-kepri", type: "website", locale: "id_ID" },
};

export default function KanStudyPage() {
  return <main className={styles.page} lang="id">
    <header className={styles.intro}>
      <Link href="/portofolio-pendidikan">← Portofolio pendidikan</Link>
      <p className={styles.eyebrow}>Ruang belajar • Dr. Hos Arie Sibarani</p>
      <h1>Persiapan KAN PF<br/>Provinsi Kepulauan Riau</h1>
      <p className={styles.lead}>SPMI, SPME, serta pengembangan kompetensi guru dan kepala sekolah. Pelajari regulasi, uji bukti, dan latih jawaban melalui kasus yang dekat dengan pendidikan kepulauan.</p>
      <p className={styles.meta}>36 slide · 14 hari · 30 menit per hari · Ditelaah 9 Desember 2026</p>
      <p className={styles.disclaimer}>Bahan belajar mandiri, bukan kisi-kisi resmi seleksi. Kasus dan angka target merupakan simulasi latihan.</p>
      <a href="#materi" className={styles.start}>Mulai belajar ↓</a>
    </header>
    <StudyDeck />
    <section className={styles.related} aria-label="Materi terkait">
      <h2>Lanjutkan pembelajaran</h2>
      <p>Materi lain, video, dan karya pendidikan tersedia di hossibarani.com.</p>
      <div><Link href="/simak">SIMAKS dan akreditasi →</Link><Link href="/kelas/manajemen-kepemimpinan-strategis">Kelas Manajemen Kepemimpinan Strategis →</Link><Link href="/portofolio-pendidikan#penjaminan-mutu">Video penjaminan mutu →</Link></div>
    </section>
  </main>;
}
