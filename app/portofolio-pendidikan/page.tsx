import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./portfolio.module.css";
import QualityAssuranceLesson from "@/app/components/education/QualityAssuranceLesson";
import EducationQualityLesson from "@/app/components/education/EducationQualityLesson";
import KanStudyLink from "@/app/components/education/KanStudyLink";

const title = "Portofolio Pendidikan dan Penjaminan Mutu";
const description = "Riwayat pendidikan, pengalaman asesor BAN-S/M, pengembangan SIMAKS, pengajaran, dan publikasi Dr. Hos Arie Rhamadhan Sibarani.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/portofolio-pendidikan" },
  openGraph: { title, description, url: "/portofolio-pendidikan", locale: "id_ID", type: "website", images: [{ url: "/hos-arie.jpg", alt: "Dr. Hos Arie Sibarani" }] },
  twitter: { card: "summary", title, description, images: ["/hos-arie.jpg"] },
};

const navigation = [
  ["Profil", "profil"], ["Kontribusi KAN PF", "kontribusi-kan-pf"], ["Pengalaman", "pengalaman"], ["Pengajaran", "pengajaran"],
  ["Karya unggulan", "karya"], ["Video & materi", "panduan-penjaminan-mutu"], ["Publikasi", "publikasi"], ["Kepemimpinan", "kepemimpinan"],
] as const;
const education = [
  { year: "2025", degree: "Doktor Ilmu Syariah", institution: "Universitas Islam Negeri Sulthan Thaha Saifuddin Jambi" },
  { year: "2009", degree: "Magister Ilmu Hukum", institution: "Universitas Lampung" },
  { year: "2005", degree: "Sarjana Ilmu Hukum", institution: "Universitas Lampung" },
];
const roles = [
  { period: "2022–sekarang", title: "Penugasan di KGTK", place: "Kantor Guru dan Tenaga Kependidikan Provinsi Kepulauan Riau", text: "Pengabdian dalam pengembangan kompetensi guru dan tenaga kependidikan, kemitraan pendidikan, serta penguatan tata kelola program." },
  { period: "April 2026–sekarang", title: "Penelaah Teknis Kebijakan", place: "Kantor Guru dan Tenaga Kependidikan Provinsi Kepulauan Riau", text: "Penelaahan data dan bahan kebijakan, koordinasi kemitraan, serta pemantauan dan evaluasi program sesuai bidang penugasan." },
  { period: "1 November 2025–6 April 2026", title: "Kepala Kantor", place: "Kantor Guru dan Tenaga Kependidikan Provinsi Kepulauan Riau", text: "Perencanaan dan evaluasi program pengembangan kompetensi guru dan tenaga kependidikan, koordinasi kemitraan, serta pengelolaan sumber daya kantor." },
  { period: "1 Desember 2024–1 November 2025", title: "Pelaksana Tugas (Plt.) Kepala Kantor", place: "Kantor Guru dan Tenaga Kependidikan Provinsi Kepulauan Riau", text: "Pelaksanaan tugas kepemimpinan kantor, koordinasi program pengembangan kompetensi guru dan tenaga kependidikan, serta pengelolaan kegiatan kelembagaan." },
  { period: "2023–2025", title: "Bendahara", place: "Unit kerja guru dan tenaga kependidikan di Kepulauan Riau", text: "Pengelolaan dan penatausahaan keuangan serta penyusunan laporan pertanggungjawaban untuk mendukung pelaksanaan program." },
  { period: "2018–2022", title: "Asesor BAN-S/M", place: "Provinsi Kepulauan Riau", text: "Penelaahan dokumen, pengamatan dan wawancara saat visitasi, pencocokan bukti, serta penyusunan penilaian akreditasi sekolah dan madrasah." },
  { period: "2015–2022", title: "Penjaminan Mutu Pendidikan", place: "LPMP/BPMP Provinsi Kepulauan Riau", text: "Pengalaman dalam kemitraan dan fasilitasi mutu pendidikan, termasuk koordinasi kerja sama dengan sekolah model." },
];
const courses = [
  { title: "Manajemen Kepemimpinan Strategis", level: "Pascasarjana • Magister Pendidikan", institution: "Universitas Riau Kepulauan, Batam", text: "Pengembangan ruang pembelajaran daring, bahan ajar, tulisan akademik, dan video mengenai kepemimpinan strategis serta peningkatan mutu pendidikan.", href: "/kelas/manajemen-kepemimpinan-strategis", label: "Buka ruang belajar" },
  { title: "Politik Hukum Pidana", level: "Sarjana • Ilmu Hukum", institution: "Universitas Maritim Raja Ali Haji", text: "RPS, bahan ajar, tulisan akademik, dan video pembelajaran mengenai kebijakan hukum pidana, pemidanaan, serta pendekatan keadilan restoratif.", href: "/kuliah/modul.html?course=pol", label: "Buka materi perkuliahan" },
  { title: "Hukum Kejahatan Mayantara", level: "Sarjana • Ilmu Hukum", institution: "Universitas Maritim Raja Ali Haji", text: "Materi perkuliahan dan video tentang kejahatan siber, atribusi pertanggungjawaban hukum digital, serta pembuktian elektronik.", href: "/kuliah/modul.html?course=may", label: "Buka materi perkuliahan" },
];
const publications = [
  { title: "Enhancing Deep Learning Facilitator Competence through Blended Training: An Action Research Insight from Hinterland Area of Indonesia", type: "Artikel jurnal • 2026", publisher: "Jurnal Akuntabilitas Manajemen Pendidikan", href: "https://doi.org/10.21831/jamp.v14i1.89501" },
  { title: "Improving Teacher Competence in Implementing Deep Learning through Synchronous and Asynchronous Training with the Assistance of LMS in Tanjungpinang City", type: "Artikel jurnal • 2026", publisher: "Sustainable Innovation in Community Service", href: "https://ejournal.unrika.ac.id/index.php/STICOS/id/article/view/14" },
  { title: "Kepemimpinan Transformasional", type: "Buku • 2025", publisher: "Global Aksara Pers", href: "https://jurnal.globalaksarapers.com/index.php/repository/article/view/206" },
];

const priorities = [
  {
    title: "Akses antarpulau",
    action: "LPMP Kepri pernah mencatat keterbatasan jadwal kapal antarpulau. Saya akan mengusulkan agar tim memeriksa rute dan jadwal terkini serta menyiapkan jadwal cadangan bersama asesor sebelum visitasi.",
    measure: "Bandingkan persentase sasaran yang terlayani dan ketepatan waktu per kabupaten/kota. Catat penyebab setiap penundaan.",
    source: "Renstra LPMP Kepri 2020–2024, akses transportasi (PDF)",
    href: "https://bpmpkepri.kemendikdasmen.go.id/storage/dokumen/01.%20RENCANA%20STRATEGIS%20LPMP%20KEPRI%202020-2024.pdf#page=22",
  },
  {
    title: "Konsistensi penilaian",
    action: "Saat bertugas sebagai asesor BAN-S/M, saya mencocokkan dokumen dengan hasil pengamatan dan wawancara. Saya akan mengusulkan latihan bersama agar asesor dapat membahas perbedaan penilaian atas bukti yang sama dengan identitas sekolah disamarkan.",
    measure: "Bandingkan tingkat kesepakatan antarasesor sebelum dan sesudah latihan pada kasus yang setara.",
    source: "F2.L.2 · Ringkasan bukti penugasan 2020",
    href: "#bukti-asesor",
  },
  {
    title: "Manfaat bagi sekolah",
    action: "Dalam materi “Akreditasi Bagus, Murid Maju?”, saya membahas tindak lanjut hasil akreditasi. Saya akan mengusulkan telaah sampel laporan untuk melihat apakah guru dapat mengenali temuan, bukti, dan praktik yang perlu diperbaiki.",
    measure: "Hitung proporsi laporan dengan temuan yang jelas dan didukung bukti. Bila data tersedia, periksa tindak lanjut sekolah bersama pihak pembina.",
    source: "Video dan PDF penjaminan mutu",
    href: "#panduan-penjaminan-mutu",
  },
];

function ContributionPlan() {
  return (
    <section id="kontribusi-kan-pf" aria-labelledby="kontribusi-title" className={`${styles.container} ${styles.section}`}>
      <div className="grid items-start gap-7 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div>
          <p className={styles.eyebrow}>Usulan pribadi • KAN PF Provinsi Kepulauan Riau</p>
          <h2 id="kontribusi-title" className={styles.heading2}>Akreditasi yang berdampak bagi sekolah di kepulauan</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8">
            Jika terpilih, saya ingin membantu agar sekolah di pulau kecil mendapat layanan akreditasi yang setara dan umpan balik yang dapat digunakan guru di kelas.
          </p>
          <p className="mt-3 font-semibold text-slate-700">Dr. Hos Arie Sibarani</p>
        </div>
        <aside className="border-l-4 border-amber-400 bg-amber-50 px-5 py-6 leading-7">
          <h3 className="text-xl font-semibold text-slate-900">Ruang tugas provinsi</h3>
          <p className="my-3">Komite Akreditasi Nasional Pendidikan Formal (KAN PF) Provinsi bertanggung jawab kepada BSANP. Komite provinsi membantu KAN PF melaksanakan akreditasi dan berkoordinasi dengan asesor sesuai pedoman Ketua KAN PF. KAN PF menetapkan status dan peringkat akreditasi pendidikan formal.</p>
          <a className={styles.textLink} href="https://bsanp.go.id/rujukan/permen-14-tahun-2026">Permendikdasmen No. 14 Tahun 2026</a>
          <p className="mt-1 text-sm text-slate-700">Pasal 24–27, 54, dan 62</p>
        </aside>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {priorities.map((item, i) => (
          <article key={item.href} className="flex flex-col border-t border-slate-300 pt-5 leading-7">
            <p className={styles.meta}>Prioritas 0{i + 1}</p>
            <h3 className={styles.heading3}>{item.title}</h3>
            <p className="mt-3">{item.action}</p>
            <p className="mt-4 mb-5"><strong className="block text-amber-900">Cara mengukur</strong>{item.measure}</p>
            <a className={`${styles.textLink} mt-auto self-start`} href={item.href}>{item.source}</a>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-slate-900 p-6 text-white md:p-9">
        <p className="mb-3 text-sm font-semibold tracking-widest text-amber-300 uppercase">Contoh penerapan • Nalar kritis</p>
        <h3 className="text-2xl leading-tight font-semibold md:text-3xl">Jika temuan yang sama berulang, apa yang perlu diperiksa?</h3>
        <div className="mt-5 grid gap-5 leading-7 text-slate-100 md:grid-cols-2 md:gap-10">
          <p>Misalnya, murid sudah berani berpendapat tetapi masih kesulitan menunjukkan bukti. Saya akan mengajak asesor menelaah apakah laporan menjelaskan kesulitan itu melalui contoh tugas, hasil kerja murid, dan pengamatan di kelas.</p>
          <p>Sekolah dapat meminta murid membandingkan dua sumber dan menjelaskan pilihannya. Guru lalu membandingkan karya awal dan karya berikutnya dengan rubrik yang sama. Jika belum ada kemajuan, sekolah dapat meninjau kembali tugas dan pendampingan guru.</p>
        </div>
      </div>

      <details className={styles.disclosure}>
        <summary>Digitalisasi, integritas, dan pemetaan mutu</summary>
        <div className="max-w-4xl leading-7">
          <p>Dalam mengembangkan <Link href="/simak" className={styles.textLink}>SIMAKS (F2.L.1)</Link>, saya merancang cara menelusuri bukti dan penanggung jawab tiap indikator. Saya ingin membawa pengalaman itu ke dalam usulan pemantauan hambatan melalui sistem resmi. SIMAKS adalah karya pribadi dan penggunaannya di lingkungan lembaga memerlukan persetujuan.</p>
          <p>Untuk menjaga independensi, saya akan menyatakan potensi konflik kepentingan dan tidak ikut mengambil keputusan terkait aplikasi saya. Saya akan menjaga kerahasiaan data akreditasi dan hanya mengolahnya melalui sistem resmi sesuai hak akses.</p>
          <p>Dengan izin dan sesuai penugasan, saya akan mengusulkan pemetaan temuan berulang dalam bentuk agregat yang melindungi identitas sekolah dan murid. Melalui jalur resmi, hasilnya dapat membantu BPMP, KGTK, dinas pendidikan, dan pihak terkait memilih prioritas pendampingan serta berbagi praktik baik.</p>
          <p><a href="#pengalaman" className={styles.textLink}>Riwayat penugasan</a> · <a href="#penjaminan-mutu" className={styles.textLink}>Materi budaya mutu sekolah</a></p>
        </div>
      </details>
      <details className={styles.disclosure}>
        <summary>Usulan kerja 100 hari pertama dan hasil yang diharapkan</summary>
        <p>Saya akan mengajukan tahapan ini untuk dibahas bersama komite sesuai pedoman dan penugasan.</p>
        <dl className="mt-4 grid gap-4 leading-7 sm:grid-cols-[auto_1fr]">
          <dt className="font-semibold text-amber-900">Hari 1–30</dt>
          <dd>Menelaah pedoman dan data awal untuk menyusun peta risiko akses, penundaan, dan kesenjangan layanan antarwilayah.</dd>
          <dt className="font-semibold text-amber-900">Hari 31–60</dt>
          <dd>Membahas rute bersama asesor, menyusun pilihan jadwal cadangan, dan menyiapkan contoh kasus untuk latihan penilaian.</dd>
          <dt className="font-semibold text-amber-900">Hari 61–90</dt>
          <dd>Menguji rancangan pemantauan dengan data simulasi. Menyepakati cara menghitung indikator dan menentukan target berdasarkan kondisi awal.</dd>
          <dt className="font-semibold text-amber-900">Hari 91–100</dt>
          <dd>Menyampaikan hasil uji dan usulan perbaikan kepada komite untuk menentukan langkah berikutnya, penanggung jawab, dan waktu peninjauan.</dd>
        </dl>
      </details>
    </section>
  );
}

export default function EducationPortfolio() {
  return <div className={styles.page} lang="id">
    <a href="#profil" className={styles.skip}>Langsung ke isi portofolio</a>
    <section className={styles.hero} aria-labelledby="portfolio-title">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div>
          <Link href="/karier" className={styles.back}>Karier / Portofolio pendidikan</Link>
          <p className={styles.eyebrow}>Dr. Hos Arie Rhamadhan Sibarani, S.H., M.H.</p>
          <h1 id="portfolio-title" className={styles.heading1}>Pendidikan,<br/>akreditasi, dan<br/>penjaminan mutu.</h1>
          <p className={styles.lead}>Pengalaman sebagai pendidik dan asesor, dipadukan dengan pengembangan sistem digital untuk mendukung mutu pendidikan di wilayah kepulauan.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#karya" className={styles.primary}>Jelajahi karya unggulan</a>
            <a href="#kontribusi-kan-pf" className="font-semibold text-amber-200 underline underline-offset-4 hover:text-white">Baca usulan kontribusi KAN PF</a>
          </div>
          <p className={styles.heroNote}>SIMAKS • Pengalaman asesor BAN-S/M • Pembelajaran daring</p>
        </div>
        <figure className={styles.portrait}>
          <Image src="/hos-arie.jpg" alt="Dr. Hos Arie Sibarani" width={560} height={680} priority className={styles.photo}/>
          <figcaption><strong>Keilmuan yang diterapkan.</strong><span>Pengajaran, pengembangan sistem, dan pengalaman lapangan.</span></figcaption>
        </figure>
      </div>
    </section>
    <nav className={styles.sectionNav} aria-label="Bagian portofolio"><div className={styles.container}>{navigation.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div></nav>

    <section id="profil" className={`${styles.container} ${styles.section}`} aria-labelledby="profile-title">
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Profil profesional</p><h2 id="profile-title" className={styles.heading2}>Dari ruang belajar<br/>ke penguatan mutu.</h2></div>
      <div className={styles.twoColumns}>
        <div className={styles.body}><p>Dr. Hos Arie Sibarani memiliki pengalaman dalam pengajaran, akreditasi sekolah dan madrasah, kemitraan pendidikan, serta pengembangan perangkat pembelajaran digital. Mengajar sebagai dosen sejak 2007, dengan latar pendidikan hukum dan ilmu syariah.</p><p>Pengalaman sebagai asesor BAN-S/M dan dalam penjaminan mutu pendidikan menjadi dasar pengembangan SIMAKS. Fokus kontribusinya adalah membantu pengelolaan bukti, pembagian tanggung jawab, dan tindak lanjut perbaikan secara lebih tertata.</p><p>Portofolio ini menghimpun pengalaman profesional, hasil pengembangan, serta publikasi yang berkaitan dengan pendidikan dan kepemimpinan.</p></div>
        <div className={styles.education}>{education.map(item => <article key={item.year}><p className={styles.meta}>{item.year}</p><h3 className={styles.heading3}>{item.degree}</h3><p>{item.institution}</p></article>)}</div>
      </div>
    </section>

    <ContributionPlan />

    <section id="pengalaman" className={styles.surface} aria-labelledby="experience-title"><div className={`${styles.container} ${styles.section}`}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Pengalaman profesional</p><h2 id="experience-title" className={styles.heading2}>Penugasan dan tanggung jawab.</h2></div>
      <div className={styles.roleList}>{roles.map(role => <article key={role.title} className={styles.role}><p className={styles.meta}>{role.period}</p><div><h3 className={styles.heading3}>{role.title}</h3><p className={styles.place}>{role.place}</p><p>{role.text}</p></div></article>)}</div>
    </div></section>

    <section id="pengajaran" className={`${styles.container} ${styles.section}`} aria-labelledby="teaching-title">
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Pengajaran • 2026</p><h2 id="teaching-title" className={styles.heading2}>Materi yang dapat dipelajari kembali.</h2><p className={styles.body}>Ruang belajar menghubungkan perkuliahan dengan bahan ajar, kajian kasus, dan video pembelajaran.</p></div>
      <div className={styles.courseGrid}>{courses.map(course => <article key={course.title} className={styles.course}><p className={styles.meta}>{course.level}</p><h3 className={styles.heading3}>{course.title}</h3><p className={styles.place}>{course.institution}</p><p>{course.text}</p><Link href={course.href} className={styles.textLink}>{course.label}</Link></article>)}</div>
      <div className={styles.callout}><h3 className={styles.heading3}>Strategi Kepemimpinan Pendidikan</h3><p>Pengalaman pengajaran pada jenjang Pascasarjana tahun 2026, dengan pembahasan kepemimpinan, perencanaan strategis, dan perbaikan pengelolaan lembaga pendidikan.</p></div>
    </section>

    <section id="karya" className={styles.surface} aria-labelledby="work-title"><div className={`${styles.container} ${styles.section}`}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Pengalaman unggulan</p><h2 id="work-title" className={styles.heading2}>Karya dan kontribusi yang terdokumentasi.</h2></div>
      <article className={styles.feature}>
        <div><p className={styles.meta}>F2.L.1 • Pengembangan sistem • 2026</p><h3 className={styles.featureTitle}>SIMAKS</h3><p className={styles.place}>Sistem Monitoring Akreditasi Sekolah</p><p>Dirancang agar tim sekolah dapat mengetahui bukti yang tersedia, dokumen yang perlu dilengkapi, dan penanggung jawab setiap indikator.</p><div className={styles.actions}><Link href="/simak" className={styles.primary}>Kenali SIMAKS</Link><a href="https://simaks.hossibarani.com" className={styles.textLink}>Buka aplikasi</a></div></div>
        <dl className={styles.details}><div><dt>Peran</dt><dd>Pengembang aplikasi dan perancang alur kerja persiapan akreditasi.</dd></div><div><dt>Tindakan</dt><dd>Mengembangkan pencatatan instrumen dan indikator, pembagian tugas, unggah bukti, serta pemantauan status verifikasi.</dd></div><div><dt>Luaran</dt><dd>Aplikasi dengan matriks kemajuan untuk melihat status bukti per indikator dan kebutuhan tindak lanjut.</dd></div></dl>
      </article>
      <article id="bukti-asesor" className={`${styles.feature} scroll-mt-28`}>
        <div><p className={styles.meta}>F2.L.2 • Pengalaman asesor • 2018–2022</p><h3 className={styles.featureTitle}>Visitasi dan penilaian berbasis bukti.</h3><p>Pelaksanaan akreditasi sekolah dan madrasah di Kepulauan Riau melalui telaah dokumen, pengamatan, wawancara, serta pembahasan temuan bersama rekan asesor.</p><p className={styles.note}>Dokumentasi yang ditelaah untuk ringkasan ini berasal dari penugasan tahun 2020.</p></div>
        <div><ul className={styles.evidenceList}><li><strong>1 laporan individu</strong><span>Visitasi SMP Pelita Nusantara Tanjungpinang, sebanyak 6 halaman.</span></li><li><strong>1 rekapitulasi nilai akhir</strong><span>Mencantumkan Hos Arie Rhamadhan Sibarani sebagai Asesor I.</span></li><li><strong>2 pakta integritas</strong><span>Penugasan di SMP Pelita Nusantara dan SDN 007 Ranai Darat pada November 2020.</span></li></ul><details className={styles.disclosure}><summary>Kontribusi dalam proses penilaian</summary><p>Menyusun penilaian butir instrumen dan kesimpulan hasil visitasi, mencatat dasar bukti, serta berkontribusi dalam rekapitulasi nilai akhir. Pakta integritas mendokumentasikan komitmen terhadap objektivitas dan integritas pelaksanaan tugas.</p></details></div>
      </article>
    </div></section>

    <div className={styles.container}>
      <KanStudyLink />
      <EducationQualityLesson />
      <QualityAssuranceLesson />
      <div className={styles.callout}>
        <h3 className={styles.heading3}>Portofolio karya pembelajaran digital</h3>
        <p>Video dan presentasi ini mendokumentasikan pengembangan materi pembelajaran oleh Dr. Hos Arie Sibarani tentang penjaminan mutu dan tindak lanjut hasil akreditasi. Karya ini menghubungkan pengalaman asesor, kepemimpinan pendidikan, dan pemanfaatan SIMAKS untuk mendukung perbaikan berbasis bukti.</p>
        <div className={styles.actions}>
          <Link href="/kelas/manajemen-kepemimpinan-strategis#penjaminan-mutu" className={styles.textLink}>Materi lanjutan di kelas Manajemen Kepemimpinan Strategis</Link>
          <Link href="/simak#penjaminan-mutu" className={styles.textLink}>Pelajari penerapan bersama SIMAKS</Link>
        </div>
      </div>
    </div>

    <section className={`${styles.container} ${styles.section}`} aria-labelledby="development-title">
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Pengembangan kompetensi</p><h2 id="development-title" className={styles.heading2}>Pendampingan dan kepemimpinan pendidikan.</h2></div>
      <div className={styles.twoColumns}><article className={styles.course}><p className={styles.meta}>Penanggung jawab • 2026</p><h3 className={styles.heading3}>Diklat Bakal Calon Kepala Sekolah</h3><p className={styles.place}>Kantor Guru dan Tenaga Kependidikan Provinsi Kepulauan Riau</p><p>Koordinasi perencanaan, pelaksanaan, dan evaluasi kegiatan, termasuk kerja sama dengan fasilitator, peserta, dan pihak terkait.</p></article><article className={styles.course}><p className={styles.meta}>Peserta pelatihan • 2026</p><h3 className={styles.heading3}>Coaching dan Mentoring</h3><p className={styles.place}>Pusat Pengembangan Sumber Daya Manusia Kemendikdasmen</p><p>Penguatan kompetensi pendampingan dan pengembangan ruang belajar Coaching dan Mentoring berbasis bukti di hossibarani.com.</p><Link href="/coaching-mentoring" className={styles.textLink}>Buka ruang coaching dan mentoring</Link></article></div>
      <div className={styles.callout}><h3 className={styles.heading3}>Literasi digital untuk akreditasi</h3><p>Menguasai Sispena untuk penelaahan data dan dokumen serta pengisian penilaian akreditasi. Mengembangkan dan mengoperasikan SIMAKS untuk pengelolaan indikator, bukti, tugas, dan kemajuan kesiapan sekolah.</p></div>
    </section>

    <section id="publikasi" className={styles.surface} aria-labelledby="publications-title"><div className={`${styles.container} ${styles.section}`}>
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Publikasi terpilih</p><h2 id="publications-title" className={styles.heading2}>Pelatihan guru dan kepemimpinan.</h2></div>
      <div className={styles.publications}>{publications.map(item => <article key={item.href}><p className={styles.meta}>{item.type} • Penulis kedua</p><h3 className={styles.heading3}><a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a></h3><p>{item.publisher}</p><a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Lihat publikasi di penerbit</a></article>)}</div>
      <Link href="/publications" className={styles.secondary}>Lihat publikasi lainnya</Link>
    </div></section>

    <section id="kepemimpinan" className={`${styles.container} ${styles.section}`} aria-labelledby="leadership-title">
      <div className={styles.sectionIntro}><p className={styles.eyebrow}>Organisasi dan profesi</p><h2 id="leadership-title" className={styles.heading2}>Pengabdian melalui kelembagaan.</h2></div>
      <div className={styles.twoColumns}><article className={styles.course}><h3 className={styles.heading3}>Hizbul Wathan Kepulauan Riau</h3><p>Ketua Kwartir Wilayah Gerakan Kepanduan Hizbul Wathan Provinsi Kepulauan Riau.</p><Link href="/hw-kepri" className={styles.textLink}>Buka profil organisasi</Link></article><article className={styles.course}><h3 className={styles.heading3}>Persatuan Islam Kepulauan Riau</h3><p>Bendahara Pimpinan Wilayah Persatuan Islam Kepulauan Riau.</p><Link href="/persis-kepri" className={styles.textLink}>Buka profil organisasi</Link></article></div>
      <div className={styles.callout}><h3 className={styles.heading3}>Pendidikan dan sertifikasi profesi advokat</h3><p>Tanda lulus Ujian Calon Advokat Kongres Advokat Indonesia tahun 2009 dan sertifikat Diklat Khusus Profesi Advokat tahun 2010 di Batam, sesuai dokumen sertifikat.</p></div>
      <div className={styles.callout}><h3 className={styles.heading3}>Penghargaan karya tulis</h3><p>Juara 1 kategori wartawan dalam lomba karya tulis yang diselenggarakan Mahkamah Konstitusi Republik Indonesia.</p></div>
    </section>
    <section className={styles.closing}><div className={styles.container}><p className={styles.eyebrow}>Ruang kolaborasi</p><h2 className={styles.heading2}>Menata bukti.<br/>Menguatkan pembelajaran.</h2><p>Diskusi mengenai pengajaran, kepemimpinan pendidikan, dan pengembangan sistem pendukung penjaminan mutu.</p><Link href="/contact" className={styles.primary}>Hubungi untuk kolaborasi</Link><p className={styles.note}>Portofolio diperbarui 14 Desember 2026.</p></div></section>
  </div>;
}
