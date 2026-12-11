import { BookOpen, Download, ExternalLink } from "lucide-react";
import styles from "./QualityAssuranceLesson.module.css";

const pdf = "/materials/panduan-penjaminan-mutu-pendidikan-dr-hos-arie-sibarani.pdf";

export default function EducationQualityLesson() {
  return (
    <section id="panduan-penjaminan-mutu" aria-labelledby="panduan-penjaminan-mutu-title" className={styles.lesson} lang="id">
      <header className={styles.header}>
        <p className={styles.eyebrow}>VIDEO &amp; PRESENTASI · MUTU PENDIDIKAN</p>
        <h2 id="panduan-penjaminan-mutu-title">Akreditasi Bagus, Murid Maju?</h2>
        <p className={styles.intro}>Memahami penjaminan mutu pendidikan: standar, akreditasi, dan perbaikan berkelanjutan. Pelajari hubungan SPMI dan SPME, peran guru dan kepala sekolah, serta cara menindaklanjuti hasil akreditasi untuk mendukung kemajuan murid.</p>
        <p className={styles.author}>Dr. Hos Arie Sibarani · 20 menit 56 detik · Subtitle bahasa Indonesia</p>
      </header>
      <div className={styles.grid}>
        <div>
          <div className={styles.video}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/LdisWY4m65Y?rel=0&hl=id&cc_lang_pref=id"
              title="Akreditasi Bagus, Murid Maju? Memahami SPMI, SPME dan Mutu Sekolah — Dr. Hos Arie Sibarani"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a className={styles.youtube} href="https://youtu.be/LdisWY4m65Y" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={17} aria-hidden="true" /> Buka di YouTube
          </a>
        </div>
        <aside className={styles.material}>
          <BookOpen size={28} aria-hidden="true" />
          <h3>Panduan Penjaminan Mutu Pendidikan</h3>
          <p>Presentasi 15 halaman tentang Standar Nasional Pendidikan, SPMI dan SPME, akreditasi, kompetensi guru dan kepala sekolah, serta contoh rencana tindak lanjut berbasis bukti.</p>
          <a className={styles.download} href={pdf} download="Panduan_Penjaminan_Mutu_Pendidikan_Dr_Hos_Arie_Sibarani.pdf">
            <Download size={18} aria-hidden="true" /> Unduh materi PDF
          </a>
          <p className={styles.meta}>PDF · 15 halaman · 6,3 MB</p>
          <a className={styles.openPdf} href={pdf} target="_blank" rel="noopener noreferrer">Buka PDF di tab baru</a>
        </aside>
      </div>
      <details className={styles.preview}>
        <summary>Baca presentasi di halaman ini</summary>
        <p>Jika pratinjau tidak tampil, gunakan tombol unduh atau buka PDF di tab baru.</p>
        <iframe src={`${pdf}#view=FitH`} title="Presentasi Panduan Penjaminan Mutu Pendidikan — Dr. Hos Arie Sibarani" loading="lazy" />
      </details>
    </section>
  );
}
