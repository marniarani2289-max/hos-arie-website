import { BookOpen, Download } from "lucide-react";
import styles from "./classroom.module.css";

const presentation = "/materials/adaptasi-praktik-baik-sekolah-dr-hos-arie-sibarani.pdf";
const article = "/materials/artikel-akademik-adaptasi-praktik-baik-sekolah-dr-hos-arie-sibarani.pdf";
const chapters = [
  ["00:00", 0, "Pembukaan"],
  ["01:18", 78, "Mengapa copy-paste program berisiko?"],
  ["02:16", 136, "Adaptasi: akar dan pot"],
  ["03:41", 221, "Menilai kesiapan sekolah"],
  ["05:03", 303, "Tiga pertanyaan sebelum PDSA"],
  ["06:23", 383, "Siklus PDSA dan contoh penerapan"],
  ["08:46", 526, "Mengukur hasil, proses, dan dampak sampingan"],
  ["09:36", 576, "Membaca data secara kritis"],
  ["10:18", 618, "Empat pilihan keputusan"],
  ["10:54", 654, "Membangun memori institusi"],
  ["12:27", 747, "Refleksi penutup"],
] as const;

export default function ScalingLesson() {
  return (
    <section id="adaptasi-praktik-baik" aria-labelledby="adaptasi-title" className={styles.section}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>MATERI LANJUTAN · ADAPTASI DAN PERLUASAN</p><h2 id="adaptasi-title">Cara Tepat Mengadaptasi Program Unggulan Sekolah</h2></div>
        <a href="https://youtu.be/gtZh_5KzrwI" target="_blank" rel="noopener noreferrer">Buka di YouTube</a>
      </div>
      <p className={styles.intro}>Program yang berhasil di satu sekolah perlu diuji kembali ketika konteksnya berubah. Pelajari cara menjaga fungsi inti, menilai kesiapan sekolah penerima, dan menggunakan siklus PDSA sebelum memutuskan perluasan.</p>
      <p className={styles.author}>Dr. Hos Arie Sibarani · Video 13:08 · Subtitle bahasa Indonesia · Presentasi 15 halaman · Artikel akademik 9 halaman</p>
      <div className={styles.videoGrid}>
        <div className={styles.video}>
          <iframe src="https://www.youtube-nocookie.com/embed/gtZh_5KzrwI?rel=0&hl=id" title="Cara Tepat Mengadaptasi Program Unggulan Sekolah — Dr. Hos Arie Sibarani" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        </div>
        <aside className={styles.watchGuide}>
          <BookOpen size={26} aria-hidden="true" /><h3>Sambil menonton</h3>
          <ol>
            <li>Bedakan fungsi inti praktik dengan bentuk pelaksanaan melalui analogi akar dan pot.</li>
            <li>Tentukan kebutuhan murid, kapasitas guru, kewenangan, dan risiko yang perlu diperiksa.</li>
            <li>Rancang uji PDSA kecil beserta ukuran hasil, proses, dan dampak sampingannya.</li>
          </ol>
          <p className={styles.small}>Jika pemutar tidak tampil, gunakan tautan Buka di YouTube.</p>
        </aside>
      </div>
      <div className={styles.actions}>
        <a className={styles.primary} href={presentation} download="Adaptasi_Praktik_Baik_Sekolah_Dr_Hos_Arie_Sibarani.pdf"><Download size={18} aria-hidden="true" /> Unduh presentasi PDF · 15 halaman</a>
        <a className={styles.secondary} href={presentation} target="_blank" rel="noopener noreferrer">Buka PDF di tab baru</a>
      </div>
      <details className={styles.pdf}>
        <summary>Baca presentasi di halaman ini</summary>
        <p>Memperluas Praktik Baik di Sekolah: Kapan Diperluas, Diuji, atau Ditunda?</p>
        <iframe src={`${presentation}#view=FitH`} title="Presentasi Adaptasi dan Perluasan Praktik Baik Sekolah — 15 halaman" loading="lazy" />
        <p className={styles.small}>Jika pratinjau tidak tampil, gunakan tautan Buka PDF atau Unduh presentasi PDF.</p>
      </details>
      <div id="artikel-adaptasi-praktik-baik" className={styles.rubric}>
        <p className={styles.eyebrow}>BACAAN AKADEMIK PENDAMPING</p>
        <h3>Adaptasi dan Perluasan Praktik Baik Sekolah</h3>
        <p>Kerangka Keputusan Berbasis Bukti dan Siklus PDSA</p>
        <p className={styles.small}>Dr. Hos Arie Sibarani · Artikel konseptual · PDF 9 halaman</p>
        <p>Perdalam pemahaman tentang fungsi inti praktik, kesiapan sekolah, pengujian melalui PDSA, serta keputusan perluasan. Dilengkapi dua tabel analisis, catatan kaki, dan daftar pustaka.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={article} download="Artikel_Akademik_Adaptasi_Praktik_Baik_Sekolah_Dr_Hos_Arie_Sibarani.pdf"><Download size={18} aria-hidden="true" /> Unduh artikel akademik PDF</a>
          <a className={styles.secondary} href={article} target="_blank" rel="noopener noreferrer">Buka artikel di tab baru</a>
        </div>
        <details className={styles.pdf}>
          <summary>Baca artikel akademik di halaman ini</summary>
          <iframe src={`${article}#view=FitH`} title="Artikel akademik Adaptasi dan Perluasan Praktik Baik Sekolah — Dr. Hos Arie Sibarani — 9 halaman" loading="lazy" />
          <p className={styles.small}>Jika pratinjau tidak tampil, gunakan tombol Buka artikel di tab baru atau Unduh artikel akademik PDF.</p>
        </details>
      </div>
      <details className={styles.rubric}>
        <summary>Penanda bab video</summary>
        <p className={styles.small}>Setiap tautan membuka bagian terkait di YouTube.</p>
        <ol>{chapters.map(([time, seconds, title]) => <li key={time}><a href={`https://www.youtube.com/watch?v=gtZh_5KzrwI&t=${seconds}s`} target="_blank" rel="noopener noreferrer">{time} — {title}</a></li>)}</ol>
      </details>
      <p className={styles.small}>Contoh sekolah dan uji coba dalam pembahasan bersifat hipotetis. Keputusan perluasan perlu didukung bukti sesuai konteks; mempertahankan fungsi inti saja belum menjamin keberhasilan di sekolah penerima.</p>
      <div className={styles.prompt}><strong>Refleksi penutup diskusi</strong><p>Jika praktik baik hanya berjalan ketika penggagasnya hadir, lalu berhenti ketika ia pergi, apakah itu benar-benar sebuah sistem yang hebat? Tentukan pengetahuan, keputusan, dan dukungan yang perlu diwariskan agar manfaatnya tetap berjalan.</p></div>
    </section>
  );
}
