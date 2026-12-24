/* Original fictional defensive exercises for LexNusa Mayantara. */
export const cyberLabs = [
  {
    "id": "lab-access",
    "title": "Lab 1 · Risiko dan autentikasi",
    "suggested": "Praktikum formatif · 30 menit",
    "case": "Simulasi fiktif: Portal kelas Pesisir mencatat akun staf masuk pada 09.02 melalui perangkat baru. Pada 09.04 alamat pemulihan akun berubah. Akses terakhir yang dikonfirmasi staf terjadi kemarin. Tidak ada bukti siapa yang mengoperasikan perangkat baru.",
    "deliverable": "Buat laporan 300–500 kata: matriks risiko, fakta dan dugaan, batas izin akses, bukti tambahan yang diperlukan, serta rekomendasi perlindungan akun. Cantumkan sumber primer yang relevan dan refleksi latihan.",
    "questions": [
      "Apa perbedaan autentikasi berhasil dengan bukti identitas pelaku?",
      "Bagaimana mengurangi risiko tanpa menghapus bukti?",
      "Jelaskan kaitan fakta dengan unsur hukum dan batas kesimpulannya."
    ],
    "quiz": [
      {
        "prompt": "Apa kesimpulan yang paling kuat dari catatan tersebut?",
        "options": [
          "Staf pasti melakukan perubahan",
          "Akun digunakan; identitas pengguna belum terbukti",
          "Perangkat baru pasti milik penyerang"
        ],
        "correct": 1,
        "explanation": "Keberhasilan autentikasi membuktikan penggunaan akun, bukan otomatis identitas orang yang menggunakannya."
      },
      {
        "prompt": "Kontrol apa yang paling langsung mengurangi risiko penyalahgunaan kata sandi?",
        "options": [
          "Autentikasi multifaktor dan peninjauan sesi",
          "Menghapus seluruh log",
          "Membagikan satu akun untuk semua staf"
        ],
        "correct": 0,
        "explanation": "MFA dan peninjauan sesi mengurangi risiko; log tetap perlu dijaga."
      },
      {
        "prompt": "Tindakan awal apa yang proporsional?",
        "options": [
          "Menuduh staf di media sosial",
          "Membuka akun orang lain untuk membuktikan dugaan",
          "Amankan akun secara sah dan dokumentasikan catatan akses"
        ],
        "correct": 2,
        "explanation": "Pengamanan resmi dan pencatatan memungkinkan pemeriksaan berbasis bukti tanpa menyimpulkan identitas terlalu dini."
      }
    ]
  },
  {
    "id": "lab-evidence",
    "title": "Lab 2 · Analisis log dan forensik digital",
    "suggested": "Praktikum formatif · 35 menit",
    "case": "Simulasi fiktif: catatan A menunjukkan ekspor 12 berkas pada 10.20 WIB; catatan B menunjukkan perubahan hak akses pada 03.18 UTC; tangkapan layar C diterima melalui pesan pada 10.45 WIB. Asal tangkapan layar dan zona waktu perangkat belum diverifikasi. Catatan A dan B adalah salinan latihan.",
    "deliverable": "Buat laporan 300–500 kata berupa kronologi dengan zona waktu, register bukti A–C, relevansi, keterbatasan, pengamanan integritas, dan analisis hukum singkat. Cantumkan sumber primer dan refleksi.",
    "questions": [
      "Bagaimana membandingkan kedua zona waktu?",
      "Apa fungsi dokumentasi integritas dan rantai penguasaan bukti?",
      "Apa yang belum dapat disimpulkan tentang pelaku dan legalitas tindakan?"
    ],
    "quiz": [
      {
        "prompt": "Dengan konversi UTC+7, kapan peristiwa B terjadi?",
        "options": [
          "03.18 WIB",
          "17.18 WIB",
          "10.18 WIB"
        ],
        "correct": 2,
        "explanation": "03.18 UTC setara 10.18 WIB. Ketepatan jam sumber tetap perlu diperiksa."
      },
      {
        "prompt": "Manakah cara menjaga integritas salinan bukti?",
        "options": [
          "Catat asal, waktu, pemegang, dan hash salinan",
          "Ubah catatan agar sesuai dugaan",
          "Buang dokumen asli setelah melihat tangkapan layar"
        ],
        "correct": 0,
        "explanation": "Catatan penguasaan dan hash membantu mendeteksi perubahan serta mendokumentasikan penanganan."
      },
      {
        "prompt": "Apa batas bukti berupa tangkapan layar C?",
        "options": [
          "Pasti membuktikan pelaku",
          "Perlu validasi sumber, konteks, dan keutuhan",
          "Tidak pernah memiliki relevansi"
        ],
        "correct": 1,
        "explanation": "Tangkapan layar bisa relevan, tetapi konteks, asal, dan integritas perlu dinilai."
      }
    ]
  },
  {
    "id": "lab-response",
    "title": "Lab 3 · Kerentanan dan respons insiden",
    "suggested": "Praktikum formatif · 35 menit",
    "case": "Simulasi fiktif: inventaris aplikasi akademik memuat komponen X yang belum diperbarui, laporan pelanggan mengenai pesan pembayaran palsu, dan catatan akses aplikasi yang belum lengkap. Tim belum menemukan bukti bahwa kelemahan komponen X benar-benar dimanfaatkan.",
    "deliverable": "Buat laporan 300–500 kata: prioritaskan risiko, pisahkan kerentanan dan insiden, susun rencana penanganan defensif, bukti yang perlu dijaga, hak pihak terkait, dan kaitan dengan hukum. Cantumkan sumber primer dan refleksi.",
    "questions": [
      "Apa perbedaan kelemahan dan bukti eksploitasi?",
      "Apa urutan tindakan defensif yang proporsional?",
      "Bagaimana menilai kaitan kausal dan pertanggungjawaban tanpa mengabaikan alternatif?"
    ],
    "quiz": [
      {
        "prompt": "Apa yang terbukti oleh inventaris komponen X?",
        "options": [
          "Ada kelemahan yang perlu dievaluasi, belum tentu terjadi eksploitasi",
          "Seluruh data pasti bocor",
          "Penyedia komponen pasti bertanggung jawab pidana"
        ],
        "correct": 0,
        "explanation": "Inventaris menunjukkan risiko teknis, bukan bukti eksploitasi atau kesalahan pidana."
      },
      {
        "prompt": "Langkah awal tim yang paling tepat?",
        "options": [
          "Publikasikan identitas terduga",
          "Dokumentasikan laporan, amankan bukti, dan nilai cakupan insiden",
          "Hapus semua cadangan"
        ],
        "correct": 1,
        "explanation": "Triage, pelindungan bukti, dan penilaian cakupan mendukung respons yang tepat."
      },
      {
        "prompt": "Bagaimana menyusun prioritas perbaikan?",
        "options": [
          "Hanya dari nama komponen",
          "Urutkan berdasarkan popularitas aplikasi",
          "Nilai paparan, dampak, bukti insiden, dan kebutuhan layanan"
        ],
        "correct": 2,
        "explanation": "Prioritas mempertimbangkan risiko aktual, dampak dan konteks aset."
      }
    ]
  }
] as const;
export const cyberLabPath = '/lexnusa/mayantara/praktikum-siber';
