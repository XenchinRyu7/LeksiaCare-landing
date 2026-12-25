import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';

const STAGES = [
  { level: 1, title: 'Pengenalan', desc: 'Huruf dasar & kata dua suku kata singkat' },
  { level: 2, title: 'Pemantapan', desc: 'Mulai membedakan huruf yang mirip bentuknya' },
  { level: 3, title: 'Transisi', desc: 'Kata tiga suku kata dan spasi lebih bervariasi' },
  { level: 4, title: 'Lancar', desc: 'Kombinasi bunyi dan ejaan yang lebih menantang' },
  { level: 5, title: 'Mandiri', desc: 'Latihan penuh dengan bantuan minimal' },
];

export default function AdaptiveJourney() {
  const [startStage, setStartStage] = useState(2);
  const [accuracy, setAccuracy] = useState(86);
  const [hintsUsed, setHintsUsed] = useState(1);

  const result = useMemo(() => {
    let delta = 0;
    let headline = 'Tetap di tahap ini agar makin mantap';
    let detail =
      'Anak sudah memahami sebagian besar soal. Mengulang satu sesi lagi di tahap yang sama membantu anak lebih yakin sebelum naik.';

    if (accuracy >= 85 && hintsUsed <= 1) {
      delta = startStage < 5 ? 1 : 0;
      headline =
        startStage < 5
          ? `Naik perlahan ke Tahap ${startStage + 1}`
          : 'Tetap nyaman di Tahap 5 (Mandiri)';
      detail =
        'Jawaban anak tepat dan hampir tidak memerlukan bantuan. Sesi berikutnya memberi variasi kata yang sedikit lebih menantang agar anak tidak bosan.';
    } else if (accuracy < 60 || (accuracy < 70 && hintsUsed >= 2)) {
      delta = startStage > 1 ? -1 : 0;
      headline =
        startStage > 1
          ? `Melambat dulu ke Tahap ${startStage - 1}`
          : 'Tetap di Tahap 1 dengan pendampingan ekstra';
      detail =
        'Anak terlihat masih ragu di beberapa soal. LeksiaCare melonggarkan tingkat soal dan menambah tombol Bantuan agar anak tidak merasa tertekan.';
    }

    const nextStage = Math.max(1, Math.min(5, startStage + delta));
    const hintBudget = nextStage <= 2 ? 3 : nextStage === 3 ? 2 : 1;
    const stars = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;

    return { delta, nextStage, headline, detail, hintBudget, stars };
  }, [startStage, accuracy, hintsUsed]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="cara-belajar"
        className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 lg:py-28"
      >
        <div className="shell-wide">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand)]">
              Menyesuaikan Ritme Anak
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              Tidak terlalu mudah sampai bosan, tidak terlalu sulit sampai menyerah
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Setiap kali anak menuntaskan 15 soal, LeksiaCare otomatis menyesuaikan tahap latihan
              berikutnya berdasarkan ketepatan jawaban dan seberapa sering anak meminta bantuan.
              Geser simulasi di bawah untuk melihat perubahannya.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left controls */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-6">
                <div>
                  <span className="block text-xs font-bold text-[var(--ink-primary)]">
                    Tahap Anak Saat Ini
                  </span>
                  <div className="mt-2.5 grid grid-cols-5 gap-2">
                    {STAGES.map((s) => {
                      const active = startStage === s.level;
                      return (
                        <button
                          key={s.level}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setStartStage(s.level)}
                          className={`btn-tactile min-h-11 rounded-xl border text-sm font-bold ${
                            active
                              ? 'border-[var(--brand)] bg-[var(--brand)] text-white dark:text-[#051412]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {s.level}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="pace-accuracy" className="font-semibold text-[var(--ink-primary)]">
                      Ketepatan Jawaban Anak
                    </label>
                    <span className="font-bold text-[var(--brand)] tabular-nums">{accuracy}%</span>
                  </div>
                  <input
                    id="pace-accuracy"
                    type="range"
                    min={20}
                    max={100}
                    step={1}
                    value={accuracy}
                    onChange={(e) => setAccuracy(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full accent-[var(--brand)]"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-[var(--ink-muted)]">
                    <span>Masih banyak ragu</span>
                    <span>Sangat lancar</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="pace-hints" className="font-semibold text-[var(--ink-primary)]">
                      Pemakaian Tombol Bantuan
                    </label>
                    <span className="font-bold text-[var(--brand)] tabular-nums">
                      {hintsUsed} kali
                    </span>
                  </div>
                  <input
                    id="pace-hints"
                    type="range"
                    min={0}
                    max={3}
                    step={1}
                    value={hintsUsed}
                    onChange={(e) => setHintsUsed(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full accent-[var(--brand)]"
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-[var(--ink-muted)]">
                    <span>Mandiri (0x)</span>
                    <span>Sering butuh petunjuk (3x)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right wide 5-stage visual response */}
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-bold text-[var(--brand)]">
                  Penyesuaian Sesi Berikutnya
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                  {result.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {result.detail}
                </p>

                <div className="mt-7 grid gap-2.5 sm:grid-cols-5">
                  {STAGES.map((stage) => {
                    const isNext = stage.level === result.nextStage;
                    return (
                      <div
                        key={stage.level}
                        className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                      >
                        {isNext && (
                          <motion.span
                            layoutId="adaptive-stage-highlight"
                            transition={{ type: 'spring', duration: 0.42, bounce: 0.18 }}
                            className="absolute inset-0 rounded-2xl border-2 border-[var(--brand)] bg-[var(--brand-soft)]"
                          />
                        )}
                        <div className="relative z-10">
                          <p className="text-xs font-bold text-[var(--brand)]">
                            Tahap {stage.level}
                          </p>
                          <p className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                            {stage.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 grid gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Jatah Tombol Bantuan Berikutnya</p>
                  <p className="mt-1 text-xl font-bold text-[var(--ink-primary)] tabular-nums">
                    {result.hintBudget} kali bantuan per sesi
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Apresiasi Akhir Sesi Anak</p>
                  <p className="mt-1 text-xl font-bold text-[var(--ink-primary)] tabular-nums">
                    {result.stars} dari 3 Bintang ({result.stars >= 2 ? 'Lanjut Peta Berikutnya' : 'Ulangi Santai'})
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
