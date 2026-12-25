export interface CommunityThread {
  id: string;
  topic: 'Pengalaman Rumah' | 'Usulan Fitur' | 'Ruang Guru & Terapis' | 'Uji Coba Android';
  title: string;
  summary: string;
  authorLabel: string;
  roleLabel: string;
  updatedLabel: string;
  statusNote: string;
}

export const COMMUNITY_TOPICS = [
  'Semua',
  'Pengalaman Rumah',
  'Ruang Guru & Terapis',
  'Usulan Fitur',
  'Uji Coba Android',
] as const;

export const STARTER_THREADS: CommunityThread[] = [
  {
    id: 'thread-closed-testing-v1',
    topic: 'Uji Coba Android',
    title: 'Pembukaan Uji Coba Tertutup LeksiaCare v1.0.0 di Google Play',
    summary:
      'Kami mengajak orang tua, guru SD, mahasiswa pendidikan, dan terapis untuk mencoba LeksiaCare v1.0.0 di Android selama 14 hari. Kami sangat menantikan masukan soal kejelasan suara suku kata, ukuran tombol di berbagai layar HP/tablet, dan kemudahan membaca rapor.',
    authorLabel: 'Saeful Rohman',
    roleLabel: 'Pembuat LeksiaCare',
    updatedLabel: '24 Desember 2026',
    statusNote: 'Pendaftaran dibuka',
  },
  {
    id: 'thread-audio-kosakata',
    topic: 'Usulan Fitur',
    title: 'Usulan Penambahan Kata & Gambar Baru untuk Anak Usia 6 sampai 12 Tahun',
    summary:
      'Punya daftar kata bahasa Indonesia sehari-hari yang sering dilatih di rumah atau ruang terapi? Tulis usulan kata dan temanya di sini supaya bisa kami masukkan ke pembaruan berikutnya.',
    authorLabel: 'Tim Konten LeksiaCare',
    roleLabel: 'Diskusi Terbuka',
    updatedLabel: '22 Desember 2026',
    statusNote: 'Menerima usulan kata',
  },
  {
    id: 'thread-pendampingan-rumah',
    topic: 'Pengalaman Rumah',
    title: 'Berbagi Tips Mendampingi Anak Berlatih 10 Menit Sehari Tanpa Stres',
    summary:
      'Ruang saling berbagi cerita antar orang tua: kapan waktu terbaik anak bermain, bagaimana menyemangati anak saat salah pilih huruf, dan cara membuat latihan membaca terasa seperti waktu bermain bersama.',
    authorLabel: 'Panduan Komunitas',
    roleLabel: 'Topik Pendampingan',
    updatedLabel: '20 Desember 2026',
    statusNote: 'Topik aktif',
  },
  {
    id: 'thread-format-laporan',
    topic: 'Ruang Guru & Terapis',
    title: 'Masukan Format Rapor Excel & PDF untuk Keperluan Guru dan Terapis',
    summary:
      'Rapor saat ini sudah merangkum profil anak, tahap latihan Visual & Fonologis, ketepatan jawaban, kecepatan menjawab, serta jumlah bantuan. Beri tahu kami informasi tambahan apa lagi yang paling membantu catatan asesmen Anda.',
    authorLabel: 'Saeful Rohman',
    roleLabel: 'Pembuat LeksiaCare',
    updatedLabel: '18 Desember 2026',
    statusNote: 'Menerima masukan',
  },
];
