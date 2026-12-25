import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CloseIcon, OfflineShieldIcon, ReportSheetIcon } from './Icons';

const EXAMPLE_CSV_ROWS = [
  { name: 'Ahmad', age: 7, visualStage: 'Tahap 1 (Level 1)', fonoStage: 'Tahap 1 (Level 1)', accuracy: '84%', avgTime: '3,6 detik', sessions: 6 },
  { name: 'Fitri', age: 8, visualStage: 'Tahap 2 (Level 2)', fonoStage: 'Tahap 2 (Level 2)', accuracy: '78%', avgTime: '4,1 detik', sessions: 4 },
];

export default function ParentMonitoringSection() {
  const [pdfOpen, setPdfOpen] = useState(false);
  const [csvNotice, setCsvNotice] = useState(false);

  useEffect(() => {
    if (!pdfOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPdfOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pdfOpen]);

  const downloadSampleCsv = () => {
    const csv = [
      'Profil,Usia,Jalur_Visual,Jalur_Fonologis,Ketepatan,Rata_Waktu,Jumlah_Sesi',
      ...EXAMPLE_CSV_ROWS.map(
        (p) =>
          `"${p.name}",${p.age},"${p.visualStage}","${p.fonoStage}",${p.accuracy},"${p.avgTime}",${p.sessions}`
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contoh-rapor-leksiacare.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setCsvNotice(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="rapor-anak"
        className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-28"
      >
        <div className="shell-wide grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand)]">
              Untuk Orang Tua, Guru & Terapis
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Satu perangkat untuk banyak anak, lengkap dengan rapor siap cetak
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Setiap anak punya profil dan peta level sendiri. Orang tua atau guru bisa memantau
              perkembangan jalur Visual maupun Fonologis kapan saja, lalu mengekspornya ke Excel
              atau PDF untuk bahan diskusi bersama sekolah atau terapis.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-[var(--ink-primary)]">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                <span>Profil terpisah untuk kakak-adik atau beberapa murid di satu tablet.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                <span>Rekap otomatis ketepatan jawaban, kecepatan membaca, dan perkembangan tahap.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                <span>Seluruh catatan tetap tersimpan pribadi di perangkat tanpa akun daring.</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] dark:text-[#051412]"
              >
                <ReportSheetIcon className="h-4 w-4" />
                <span>Lihat Contoh Rapor PDF</span>
              </button>
              <button
                type="button"
                onClick={downloadSampleCsv}
                className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <span>Unduh Contoh Excel (CSV)</span>
              </button>
            </div>

            {csvNotice && (
              <p role="status" className="mt-3 text-xs font-semibold text-[var(--brand)]">
                Contoh rapor Excel (CSV) berhasil diunduh ke perangkat Anda.
              </p>
            )}
          </div>

          {/* Right: REAL Settings Dashboard screenshot from the app */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 sm:p-4">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black">
                <img
                  src="/images/screenshots/02-settings-dashboard.webp"
                  alt="Tangkapan layar asli menu Settings dan pemantauan profil anak di aplikasi LeksiaCare dengan tombol Export To PDF dan Export To Excel"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[var(--ink-muted)]">
                <span>Tangkapan layar asli menu Pengaturan & Ekspor di LeksiaCare</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--brand)]">
                  <OfflineShieldIcon className="h-3.5 w-3.5" />
                  Tersimpan lokal di perangkat
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Centered PDF Preview Modal */}
        <AnimatePresence>
          {pdfOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => setPdfOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="pdf-preview-heading"
                initial={{ opacity: 0, transform: 'scale(0.95)' }}
                animate={{ opacity: 1, transform: 'scale(1)' }}
                exit={{ opacity: 0, transform: 'scale(0.95)' }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <p className="text-xs font-bold text-[var(--brand)]">Contoh Rapor Siap Cetak</p>
                    <h3 id="pdf-preview-heading" className="mt-1 text-xl font-bold text-[var(--ink-primary)]">
                      Laporan Latihan Membaca LeksiaCare
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPdfOpen(false)}
                    aria-label="Tutup contoh rapor"
                    className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <CloseIcon className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Saat orang tua menekan Export To PDF di aplikasi, LeksiaCare menyusun ringkasan
                  rapi seperti tabel di bawah agar mudah dibagikan ke guru kelas atau terapis anak.
                </p>

                <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Profil (Contoh)</th>
                        <th className="px-3.5 py-2.5 font-semibold">Visual</th>
                        <th className="px-3.5 py-2.5 font-semibold">Fonologis</th>
                        <th className="px-3.5 py-2.5 font-semibold">Ketepatan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {EXAMPLE_CSV_ROWS.map((row) => (
                        <tr key={row.name}>
                          <td className="px-3.5 py-2.5 font-semibold text-[var(--ink-primary)]">
                            {row.name}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--ink-secondary)]">{row.visualStage}</td>
                          <td className="px-3.5 py-2.5 text-[var(--ink-secondary)]">{row.fonoStage}</td>
                          <td className="px-3.5 py-2.5 font-bold text-[var(--brand)] tabular-nums">
                            {row.accuracy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setPdfOpen(false)}
                    className="btn-tactile min-h-11 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#051412]"
                  >
                    Tutup Pratinjau
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
