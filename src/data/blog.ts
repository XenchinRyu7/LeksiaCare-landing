export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Fonologis' | 'Visual' | 'Panduan Orang Tua' | 'Cerita Produk';
  publishedAt: string;
  isoDate: string;
  readingTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_CATEGORIES = [
  'Semua',
  'Fonologis',
  'Visual',
  'Panduan Orang Tua',
  'Cerita Produk',
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'memahami-jalur-fonologis-dan-visual-pada-anak-disleksia',
    title: 'Mengapa Anak Disleksia Perlu Latihan Bunyi dan Penglihatan Sekaligus',
    excerpt:
      'Kesulitan membaca tidak selalu datang dari satu penyebab saja. Kenali perbedaan latihan bunyi suku kata dan latihan pengenalan huruf agar pendampingan di rumah lebih tepat.',
    category: 'Fonologis',
    publishedAt: '22 Desember 2026',
    isoDate: '2026-12-22',
    readingTime: '5 menit baca',
    author: 'Tim Edukasi LeksiaCare',
    coverImage: '/images/screenshots/07-fonologis-blending.webp',
    coverAlt: 'Tangkapan layar asli permainan Dengar Bunyi jalur Fonologis di LeksiaCare',
    keyTakeaways: [
      'Latihan bunyi (fonologis) melatih anak merangkai dan memecah suku kata sebelum membaca kalimat panjang.',
      'Latihan visual membantu mata membedakan huruf yang sering tertukar seperti b, d, p, dan q.',
      'Memadukan keduanya dalam sesi singkat membuat anak lebih nyaman dan tidak mudah jenuh.',
    ],
    sections: [
      {
        heading: 'Anak pintar bercerita, tetapi masih tersendat saat membaca?',
        paragraphs: [
          'Banyak orang tua bingung ketika anaknya sangat lancar berbicara dan punya imajinasi luas, tetapi kesulitan saat diminta mengeja kalimat sederhana di buku sekolah. Disleksia bukanlah tanda kurangnya kecerdasan, melainkan perbedaan cara anak menghubungkan bentuk huruf dengan bunyi.',
          'Karena itu, pendampingan membaca yang efektif biasanya melatih dua hal secara berdampingan: kepekaan telinga terhadap bunyi suku kata serta ketelitian mata mengenali huruf dan jarak spasi.',
        ],
      },
      {
        heading: 'Mulai dari bunyi suku kata yang akrab di telinga',
        paragraphs: [
          'Bahasa Indonesia memiliki pola suku kata yang sangat teratur. Lewat permainan dengar dan cocokkan, anak mendengar potongan bunyi seperti KA - ME - RA lalu memilih gambar benda yang sesuai tanpa terbebani teks yang panjang.',
          'Setelah terbiasa mendengar, anak diajak melakukan langkah sebaliknya: melihat gambar benda lalu menyusun potongan suku kata ke kotak urutan. Gerakan tangan saat menyusun balok membantu ingatan anak bekerja lebih baik.',
        ],
      },
      {
        heading: 'Mengurangi kebingungan huruf cermin dan teks yang terasa rapat',
        paragraphs: [
          'Di jalur Visual, anak berlatih membedakan huruf yang bentuknya mirip seperti b dan d dalam ukuran besar dan bersih. Anak juga diajak memilih penulisan kata dengan spasi yang benar agar terbiasa mengenali batas kata secara utuh.',
        ],
      },
    ],
  },
  {
    slug: 'menyesuaikan-tingkat-soal-sesuai-ritme-anak',
    title: 'Kenapa LeksiaCare Menyesuaikan Tingkat Soal di Setiap Sesi Bermain',
    excerpt:
      'Setiap anak belajar dengan kecepatan berbeda. Begini cara LeksiaCare menjaga agar soal tidak terasa terlalu mudah hingga membosankan, tetapi juga tidak terlalu sulit hingga membuat anak menyerah.',
    category: 'Cerita Produk',
    publishedAt: '20 Desember 2026',
    isoDate: '2026-12-20',
    readingTime: '4 menit baca',
    author: 'Saeful Rohman',
    coverImage: '/images/screenshots/04-level-map.webp',
    coverAlt: 'Tangkapan layar asli peta level bertahap di LeksiaCare',
    keyTakeaways: [
      'Soal yang sama untuk semua anak sering membuat sebagian anak cepat bosan dan sebagian lain tertekan.',
      'LeksiaCare membaca ketepatan, kecepatan menjawab, dan penggunaan tombol bantuan di tiap 15 soal.',
      'Semua penyesuaian berjalan langsung di perangkat tanpa internet dan tanpa mengirim data anak ke mana pun.',
    ],
    sections: [
      {
        heading: 'Menjaga anak tetap berada di zona belajar yang nyaman',
        paragraphs: [
          'Banyak aplikasi belajar memberi urutan soal yang kaku dari awal sampai akhir. Padahal hari ini anak mungkin sedang bersemangat, sementara besok ia sedang lelah sepulang sekolah.',
          'Di LeksiaCare, tujuan utamanya adalah menjaga rasa percaya diri anak. Ketika anak menjawab dengan lancar dan jarang memakai tombol bantuan, tantangan naik perlahan ke tahap berikutnya. Sebaliknya, jika anak banyak ragu, sesi berikutnya melambat dan memberi jatah bantuan lebih banyak.',
        ],
      },
      {
        heading: 'Cukup 5 tahap yang terukur, tanpa membuat anak merasa dinilai',
        paragraphs: [
          'Anak tidak pernah melihat angka rapor yang menakutkan saat bermain. Yang ia rasakan hanyalah permainan tebak huruf, dengar suara, dan menyusun balok yang terasa pas dengan kemampuannya hari itu. Sementara orang tua tetap bisa melihat riwayat perkembangannya di halaman Pengaturan.',
        ],
      },
    ],
  },
  {
    slug: 'rutinitas-latihan-membaca-15-menit-tanpa-drama-di-rumah',
    title: 'Rutinitas Latihan Membaca 10 Menit di Rumah Tanpa Drama dan Air Mata',
    excerpt:
      'Kunci kemajuan membaca anak bukanlah belajar berjam-jam, melainkan kebiasaan singkat yang hangat, konsisten, dan bebas rasa malu.',
    category: 'Panduan Orang Tua',
    publishedAt: '18 Desember 2026',
    isoDate: '2026-12-18',
    readingTime: '5 menit baca',
    author: 'Tim Edukasi LeksiaCare',
    coverImage: '/images/screenshots/01-homescreen.webp',
    coverAlt: 'Tangkapan layar asli Layar Utama aplikasi LeksiaCare',
    keyTakeaways: [
      'Cukup satu sesi (15 soal) per hari saat anak masih segar, bukan saat sudah mengantuk.',
      'Apresiasi keberanian anak mencoba dan memakai tombol Bantuan, bukan hanya skor bintang.',
      'Simpan dan cetak rapor berkala untuk membantu komunikasi dengan guru kelas atau terapis.',
    ],
    sections: [
      {
        heading: 'Lebih baik 10 menit setiap hari daripada 1 jam sekali seminggu',
        paragraphs: [
          'Bagi anak dengan kesulitan membaca, mengeja huruf membutuhkan tenaga pikiran yang jauh lebih besar dibanding teman sebayanya. Memaksa anak berlatih terlalu lama justru bisa membuat mereka takut setiap kali melihat buku atau aplikasi belajar.',
          'Karena itu, satu sesi di LeksiaCare dirancang singkat berisi 15 soal yang bisa selesai dalam 8 sampai 12 menit. Setelah mendapat bintang dan pujian, biarkan anak menutup layar dengan perasaan bangga.',
        ],
      },
      {
        heading: 'Temani di sampingnya tanpa langsung mengambil alih layar',
        paragraphs: [
          'Pada beberapa hari pertama, duduklah di samping anak saat panduan jari muncul di layar. Saat anak tampak ragu, beri jeda beberapa detik sebelum menyarankan tombol Bantuan. Anak belajar bahwa meminta petunjuk adalah hal yang wajar dalam proses belajar.',
        ],
      },
    ],
  },
  {
    slug: 'mengatasi-visual-crowding-dan-kebingungan-huruf-cermin',
    title: 'Kenapa Teks Terlalu Rapat Membuat Anak Sering Melompati Baris Saat Membaca',
    excerpt:
      'Penjelasan sederhana tentang huruf yang tampak saling berimpitan dan bagaimana latihan spasi kata serta huruf besar membantu mata anak lebih rileks.',
    category: 'Visual',
    publishedAt: '15 Desember 2026',
    isoDate: '2026-12-15',
    readingTime: '4 menit baca',
    author: 'Tim Edukasi LeksiaCare',
    coverImage: '/images/screenshots/06-visual-spacing.webp',
    coverAlt: 'Tangkapan layar asli permainan Spasi Kata di aplikasi LeksiaCare',
    keyTakeaways: [
      'Jarak huruf dan baris yang terlalu rapat membuat pembaca pemula lebih mudah salah menebak kata.',
      'Latihan mengenali spasi kata melatih mata menangkap bentuk kata secara utuh.',
      'Ukuran huruf besar dengan latar bersih mengurangi rasa cepat lelah pada mata anak.',
    ],
    sections: [
      {
        heading: 'Saat huruf terasa saling berdesakan di halaman',
        paragraphs: [
          'Sebagian anak dengan hambatan visual mengeluhkan huruf di buku cetak terasa menumpuk atau bergerak. Akibatnya, mereka sering hanya melihat huruf depan dan belakang lalu menebak isi katanya.',
          'Di rumah maupun di kelas, memberi jarak spasi lebih lega dan memilih ukuran huruf besar sangat membantu mengurangi beban mata anak saat mulai berlatih.',
        ],
      },
      {
        heading: 'Berlatih santai lewat permainan Spasi Kata dan Tebak Huruf',
        paragraphs: [
          'LeksiaCare menghadirkan permainan Spasi Kata yang mengajak anak memilih susunan kata paling rapi dari beberapa pilihan, dipadukan dengan Tebak Huruf berukuran besar. Guru bahkan bisa memakai satu tablet untuk banyak profil murid secara bergantian tanpa mencampur progres mereka.',
        ],
      },
    ],
  },
];
