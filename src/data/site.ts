export interface NavItem {
  label: string;
  href: string;
}

export interface ProductMode {
  id: 'letter' | 'spacing' | 'blending' | 'segmenting';
  category: 'Visual' | 'Fonologis';
  name: string;
  shortLabel: string;
  summary: string;
  childAction: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  name: 'LeksiaCare',
  tagline: 'Game Terapi Membaca untuk Anak Disleksia',
  packageId: 'com.saefulrdevs.leksiacare',
  version: '1.0.0',
  developer: 'Saeful Rohman (saefulrdevs)',
  email: 'saefulrdevs@gmail.com',
  domain: 'https://leksiacare.saefulrohman.dev',
  updatedAt: '24 Desember 2026',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Mode Latihan', href: '/#coba-langsung' },
  { label: 'Cara Belajar', href: '/#cara-belajar' },
  { label: 'Blog', href: '/blog' },
  { label: 'Komunitas', href: '/community' },
  { label: 'Uji Coba', href: '/beta' },
];

export const PRODUCT_MODES: ProductMode[] = [
  {
    id: 'letter',
    category: 'Visual',
    name: 'Tebak Bentuk Huruf',
    shortLabel: 'Tebak Huruf',
    summary:
      'Membantu anak membedakan huruf yang bentuknya mirip seperti b, d, p, dan q dengan ukuran huruf besar dan kontras yang nyaman di mata.',
    childAction: 'Anak melihat satu huruf besar lalu memilih pasangan yang tepat dari 4 pilihan.',
    image: '/images/screenshots/05-visual-letter.webp',
    imageAlt: 'Tangkapan layar asli mode Tebak Huruf di aplikasi LeksiaCare',
  },
  {
    id: 'spacing',
    category: 'Visual',
    name: 'Kenali Spasi Kata',
    shortLabel: 'Spasi Kata',
    summary:
      'Melatih mata anak melihat batas spasi yang benar agar huruf tidak terasa menumpuk atau terpotong saat membaca buku pelajaran.',
    childAction: 'Anak membandingkan susunan kata utuh dengan variasi spasi yang keliru.',
    image: '/images/screenshots/06-visual-spacing.webp',
    imageAlt: 'Tangkapan layar asli mode Spasi Kata di aplikasi LeksiaCare',
  },
  {
    id: 'blending',
    category: 'Fonologis',
    name: 'Dengar & Gabungkan Bunyi',
    shortLabel: 'Dengar Bunyi',
    summary:
      'Melatih kepekaan telinga anak merangkai potongan bunyi suku kata menjadi sebuah kata benda yang familiar di kehidupan sehari-hari.',
    childAction: 'Anak mendengarkan suara suku kata lalu mengetuk gambar benda yang cocok.',
    image: '/images/screenshots/07-fonologis-blending.webp',
    imageAlt: 'Tangkapan layar asli mode Dengar Bunyi di aplikasi LeksiaCare',
  },
  {
    id: 'segmenting',
    category: 'Fonologis',
    name: 'Susun Balok Suku Kata',
    shortLabel: 'Susun Suku Kata',
    summary:
      'Mengajak anak memecah kata menjadi potongan suku kata dan menyusunnya kembali lewat gerakan sentuh yang seru dan mudah diingat.',
    childAction: 'Anak memilih atau menyeret balok suku kata ke kotak urutan hingga membentuk kata.',
    image: '/images/screenshots/08-fonologis-segmenting.webp',
    imageAlt: 'Tangkapan layar asli mode Susun Suku Kata di aplikasi LeksiaCare',
  },
];

export const PRODUCT_PILLARS = [
  { label: '4 Mode Latihan', detail: 'Huruf, spasi kata, bunyi, dan susun suku kata' },
  { label: '15 Soal per Sesi', detail: 'Durasi singkat 10 menit agar anak tidak kelelahan' },
  { label: '5 Tahap Kesulitan', detail: 'Otomatis naik atau turun mengikuti kemampuan anak' },
  { label: 'Usia 6 sampai 12 Tahun', detail: 'Bisa menyimpan banyak profil anak di satu perangkat' },
  { label: '100% Offline & Bebas Iklan', detail: 'Aman dimainkan tanpa internet dan tanpa tautan keluar' },
] as const;

export const FAQS: FaqItem[] = [
  {
    question: 'Apakah anak perlu koneksi internet untuk bermain LeksiaCare?',
    answer:
      'Tidak perlu. Semua suara suku kata, gambar latihan, dan catatan progres sudah ada langsung di dalam aplikasi. Anak bisa berlatih di rumah, di sekolah, atau di perjalanan tanpa iklan dan tanpa risiko membuka tautan asing.',
  },
  {
    question: 'Apakah LeksiaCare bisa menggantikan psikolog atau terapis wicara?',
    answer:
      'Tidak. LeksiaCare adalah teman latihan membaca harian di rumah atau di ruang kelas, bukan alat diagnosis medis. Untuk pemeriksaan menyeluruh, orang tua tetap disarankan berkonsultasi dengan psikolog pendidikan atau terapis tumbuh kembang.',
  },
  {
    question: 'Bagaimana aplikasi tahu kapan soal harus lebih mudah atau lebih menantang?',
    answer:
      'Setiap anak menuntaskan satu sesi berisi 15 soal, LeksiaCare melihat ketepatan jawaban, kecepatan menjawab, serta seberapa sering anak memakai tombol Bantuan. Dari sana, sesi berikutnya otomatis menyesuaikan: naik pelan saat anak sudah lancar, atau melambat bila anak masih ragu.',
  },
  {
    question: 'Bagaimana orang tua dan guru melihat perkembangan anak?',
    answer:
      'Cukup buka menu Pengaturan di halaman utama aplikasi. Orang tua atau guru bisa melihat progres setiap anak secara terpisah dan mengekspor rapor ke Excel atau PDF untuk bahan diskusi bersama sekolah atau terapis.',
  },
  {
    question: 'Bagaimana cara mencoba LeksiaCare sekarang di Android?',
    answer:
      'Saat ini LeksiaCare sedang dalam tahap Uji Coba Tertutup (Closed Testing) di Google Play sebelum dibuka untuk umum. Anda bisa mendaftarkan email akun Google Play Anda secara gratis di halaman Uji Coba.',
  },
];
