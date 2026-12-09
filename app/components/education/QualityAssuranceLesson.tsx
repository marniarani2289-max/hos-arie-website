import { BookOpen, Download, ExternalLink } from "lucide-react";
import styles from "./QualityAssuranceLesson.module.css";

const pdf = "/materials/cetak-biru-penjaminan-mutu-sekolah-dr-hos-arie-sibarani.pdf";

export default function QualityAssuranceLesson() {
  return (
    <section id="penjaminan-mutu" aria-labelledby="penjaminan-mutu-title" className={styles.lesson} lang="id">
      <header className={styles.header}>
        <p className={styles.eyebrow}>VIDEO &amp; PRESENTASI · TINDAK LANJUT AKREDITASI</p>
        <h2 id="penjaminan-mutu-title">Cetak Biru Penjaminan Mutu Sekolah</h2>
        <p className={styles.intro}>Setelah akreditasi, apa yang perlu berubah? Pelajari cara menghubungkan rekomendasi dengan prioritas perbaikan, rencana tindak lanjut, dan bukti perubahan pembelajaran.</p>
        <p className={styles.author}>Dr. Hos Arie Sibarani · 16 menit 18 detik · Subtitle bahasa Indonesia</p>
      </header>
      <div className={styles.grid}>
        <div>
          <div className={styles.video}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/7qvTix0e99U?rel=0&hl=id&cc_lang_pref=id"
              title="Cetak Biru Penjaminan Mutu Sekolah — Dr. Hos Arie Sibarani"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a className={styles.youtube} href="https://youtu.be/7qvTix0e99U" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={17} aria-hidden="true" /> Buka di YouTube
          </a>
        </div>
        <aside className={styles.material}>
          <BookOpen size={28} aria-hidden="true" />
          <h3>Materi pendamping</h3>
          <p>Presentasi 15 halaman tentang SPMI, penggunaan data, tiga lapis bukti, rencana tindak lanjut 90 hari, dan pemanfaatan SIMAKS.</p>
          <a className={styles.download} href={pdf} download="Cetak_Biru_Penjaminan_Mutu_Sekolah_Dr_Hos_Arie_Sibarani.pdf">
            <Download size={18} aria-hidden="true" /> Unduh materi PDF
          </a>
          <p className={styles.meta}>PDF · 4,6 MB</p>
          <a className={styles.openPdf} href={pdf} target="_blank" rel="noopener noreferrer">Buka PDF di tab baru</a>
        </aside>
      </div>
      <details className={styles.preview}>
        <summary>Baca presentasi di halaman ini</summary>
        <p>Jika pratinjau tidak tampil, gunakan tombol unduh atau buka PDF di tab baru.</p>
        <iframe src={`${pdf}#view=FitH`} title="Presentasi Cetak Biru Penjaminan Mutu Sekolah" loading="lazy" />
      </details>
    </section>
  );
}
