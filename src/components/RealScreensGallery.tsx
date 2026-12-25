import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CloseIcon } from './Icons';

interface AppScreenItem {
  id: string;
  label: string;
  tag: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

const APP_SCREENS: AppScreenItem[] = [
  {
    id: 'home',
    label: 'Layar Utama',
    tag: 'Beranda',
    title: 'Tampilan pembuka yang ramah anak dan mudah dikenali',
    caption:
      'Tombol besar dan kontras jelas memudahkan anak atau orang tua memilih mulai profil baru, melanjutkan latihan, atau membuka menu Pengaturan di pojok kanan atas.',
    src: '/images/screenshots/01-homescreen.webp',
    alt: 'Tangkapan layar asli Layar Utama aplikasi LeksiaCare dengan judul LEKSIACARE dan tombol New Game, Continue, dan Exit Game',
  },
  {
    id: 'choose',
    label: 'Pilih Jalur',
    tag: 'Navigasi',
    title: 'Sapaan personal dan pilihan jalur Fonologis atau Visual',
    caption:
      'Setiap anak disapa dengan namanya sendiri lalu memilih ingin berlatih lewat jalur pendengaran (Fonologis) atau jalur penglihatan (Visual).',
    src: '/images/screenshots/03-choose-mode.webp',
    alt: 'Tangkapan layar asli halaman Pilih Jalur LeksiaCare menampilkan sapaan nama anak dan pilihan Fonologis serta Visual',
  },
  {
    id: 'map',
    label: 'Peta Level',
    tag: 'Progres',
    title: 'Peta perjalanan bertahap dari Level 1 sampai 10',
    caption:
      'Anak melihat kemajuan belajarnya dalam bentuk peta level yang terbuka satu per satu saat sesi selesai dengan baik.',
    src: '/images/screenshots/04-level-map.webp',
    alt: 'Tangkapan layar asli Peta Level LeksiaCare dengan urutan node level 1 sampai 5',
  },
  {
    id: 'letter',
    label: 'Tebak Huruf',
    tag: 'Jalur Visual',
    title: 'Membedakan huruf cermin berukuran besar (p, q, d, b)',
    caption:
      'Satu huruf fokus ditampilkan besar di sisi kiri bersama 4 pilihan huruf di sisi kanan, lengkap dengan bar progres 15 soal dan tombol Bantuan.',
    src: '/images/screenshots/05-visual-letter.webp',
    alt: 'Tangkapan layar asli permainan Tebak Huruf LeksiaCare menampilkan huruf fokus p dan empat pilihan q, p, d, b',
  },
  {
    id: 'spacing',
    label: 'Spasi Kata',
    tag: 'Jalur Visual',
    title: 'Melatih mata mengenali jarak spasi kata yang utuh',
    caption:
      'Anak membandingkan kata target dengan tiga pilihan penulisan spasi agar terbiasa membaca kata tanpa terasa berdempetan.',
    src: '/images/screenshots/06-visual-spacing.webp',
    alt: 'Tangkapan layar asli permainan Spasi Kata LeksiaCare dengan kata target pintu dan tiga pilihan spasi',
  },
  {
    id: 'blending',
    label: 'Dengar Bunyi',
    tag: 'Jalur Fonologis',
    title: 'Mendengarkan potongan suku kata lalu memilih gambarnya',
    caption:
      'Tombol speaker memutar bunyi suku kata seperti MA-TA yang bisa diulang kapan saja, lalu anak memilih satu dari empat ilustrasi benda.',
    src: '/images/screenshots/07-fonologis-blending.webp',
    alt: 'Tangkapan layar asli permainan Dengar Bunyi LeksiaCare menampilkan potongan suku kata MA-TA dan empat kartu gambar benda',
  },
  {
    id: 'segmenting',
    label: 'Susun Suku Kata',
    tag: 'Jalur Fonologis',
    title: 'Menyusun balok suku kata sesuai gambar benda',
    caption:
      'Anak melihat gambar benda, mendengarkan tiap balok suku kata (BO, TA, LA), lalu menyeretnya ke kotak urutan dan menekan tombol Periksa.',
    src: '/images/screenshots/08-fonologis-segmenting.webp',
    alt: 'Tangkapan layar asli permainan Susun Suku Kata LeksiaCare menampilkan gambar bola, kotak urutan, dan balok suku kata BO, TA, LA',
  },
  {
    id: 'settings',
    label: 'Rapor Orang Tua',
    tag: 'Pemantauan',
    title: 'Ringkasan semua profil anak beserta tombol ekspor PDF & Excel',
    caption:
      'Orang tua dan guru dapat memantau perkembangan tiap anak dalam satu layar dan langsung mengekspor rapor ke PDF maupun Excel.',
    src: '/images/screenshots/02-settings-dashboard.webp',
    alt: 'Tangkapan layar asli jendela Settings dan ringkasan profil anak di LeksiaCare dengan tombol Export To PDF dan Export To Excel',
  },
];

export default function RealScreensGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = APP_SCREENS[activeIdx];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % APP_SCREENS.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + APP_SCREENS.length) % APP_SCREENS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="tampilan-asli"
        className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 lg:py-28"
      >
        <div className="shell-wide">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand)]">
                Tangkapan Layar Asli Aplikasi
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
                Lihat langsung seluruh layar LeksiaCare
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Diambil langsung dari aplikasi LeksiaCare tanpa rekayasa mockup. Klik layar mana saja
              untuk memperbesar detail tampilannya.
            </p>
          </div>

          {/* Interactive pill tab bar */}
          <div
            role="tablist"
            aria-label="Pilih tangkapan layar aplikasi LeksiaCare"
            className="mt-10 flex flex-wrap gap-2"
          >
            {APP_SCREENS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`btn-tactile relative min-h-10 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm ${
                    selected
                      ? 'text-white dark:text-[#051412]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="real-screen-pill"
                      transition={{ type: 'spring', duration: 0.36, bounce: 0.14 }}
                      className="absolute inset-0 rounded-xl bg-[var(--brand)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Wide showcase stage */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Perbesar gambar ${current.label}`}
                className="btn-tactile group relative block w-full overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#0b1112] text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.65)]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      width={1280}
                      height={720}
                      initial={{ opacity: 0, transform: 'scale(0.985)' }}
                      animate={{ opacity: 1, transform: 'scale(1)' }}
                      exit={{ opacity: 0, transform: 'scale(0.985)' }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <span className="absolute bottom-4 right-4 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  Klik untuk perbesar
                </span>
              </button>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="rounded-md bg-[var(--brand-soft)] px-2.5 py-1 font-bold text-[var(--brand)]">
                    {current.tag}
                  </span>
                  <span className="font-semibold text-[var(--ink-muted)] tabular-nums">
                    Layar {activeIdx + 1} dari {APP_SCREENS.length}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-bold leading-snug text-[var(--ink-primary)] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {current.caption}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i - 1 + APP_SCREENS.length) % APP_SCREENS.length)}
                  className="btn-tactile min-h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  Layar Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % APP_SCREENS.length)}
                  className="btn-tactile min-h-11 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--brand-hover)] dark:text-[#051412]"
                >
                  Layar Berikutnya
                </button>
              </div>
            </div>
          </div>

          {/* Compact filmstrip thumbnails */}
          <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-8">
            {APP_SCREENS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Tampilkan layar ${item.label}`}
                  aria-current={selected ? 'true' : undefined}
                  className={`btn-tactile overflow-hidden rounded-xl border-2 bg-[var(--bg-elevated)] transition-opacity ${
                    selected
                      ? 'border-[var(--brand)] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt=""
                    width={320}
                    height={180}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Fullscreen Lightbox Modal (centered scale 0.95 -> 1, Escape closable) */}
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Tampilan penuh ${current.label}`}
                initial={{ opacity: 0, transform: 'scale(0.95)' }}
                animate={{ opacity: 1, transform: 'scale(1)' }}
                exit={{ opacity: 0, transform: 'scale(0.95)' }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-[#0a1011]"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                  <div>
                    <p className="text-xs font-bold text-[#35d6c5]">{current.tag}</p>
                    <p className="text-sm font-bold text-white">{current.label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Tutup tampilan penuh"
                    className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10"
                  >
                    <CloseIcon className="h-5 w-5" />
                  </button>
                </div>
                <img
                  src={current.src}
                  alt={current.alt}
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full object-contain bg-black"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
