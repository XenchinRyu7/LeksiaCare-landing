import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useInView } from 'motion/react';
import { PRODUCT_MODES, type ProductMode } from '@data/site';
import { CheckIcon, SoundWaveIcon } from './Icons';

const LETTER_QUESTIONS = [
  { target: 'b', options: ['d', 'b', 'p', 'q'] },
  { target: 'p', options: ['q', 'b', 'p', 'd'] },
  { target: 'm', options: ['n', 'w', 'm', 'u'] },
];

const SPACING_QUESTIONS = [
  { word: 'BUKU', correct: 'BUKU', options: ['BU  KU', 'BUKU', 'B  UKU'] },
  { word: 'BOLA', correct: 'BOLA', options: ['BOL  A', 'B  OLA', 'BOLA'] },
  { word: 'MEJA', correct: 'MEJA', options: ['MEJA', 'ME  JA', 'M  EJA'] },
];

const BLENDING_QUESTIONS = [
  {
    syllables: ['KA', 'ME', 'RA'],
    spoken: 'ka, me, ra',
    correct: 'Kamera',
    options: [
      { label: 'Kamera', hint: 'Alat untuk memotret' },
      { label: 'Sepeda', hint: 'Kendaraan roda dua' },
      { label: 'Lampu', hint: 'Penerang ruangan' },
    ],
  },
  {
    syllables: ['BO', 'LA'],
    spoken: 'bo, la',
    correct: 'Bola',
    options: [
      { label: 'Buku', hint: 'Tempat membaca cerita' },
      { label: 'Bola', hint: 'Mainan bundar' },
      { label: 'Meja', hint: 'Alas belajar di kelas' },
    ],
  },
];

const SEGMENTING_QUESTIONS = [
  {
    wordLabel: 'Kamera',
    answer: ['KA', 'ME', 'RA'],
    pool: ['RA', 'KA', 'ME'],
  },
  {
    wordLabel: 'Sepatu',
    answer: ['SE', 'PA', 'TU'],
    pool: ['TU', 'SE', 'PA'],
  },
];

export default function InteractiveGameStage() {
  const [activeId, setActiveId] = useState<ProductMode['id']>('letter');
  const [qIndex, setQIndex] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [solvedCount, setSolvedCount] = useState(0);
  const [pickedSyllables, setPickedSyllables] = useState<string[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, margin: '-80px' });

  const activeMode = PRODUCT_MODES.find((m) => m.id === activeId) ?? PRODUCT_MODES[0];
  const letterQ = LETTER_QUESTIONS[qIndex % LETTER_QUESTIONS.length];
  const spacingQ = SPACING_QUESTIONS[qIndex % SPACING_QUESTIONS.length];
  const blendingQ = BLENDING_QUESTIONS[qIndex % BLENDING_QUESTIONS.length];
  const segQ = SEGMENTING_QUESTIONS[qIndex % SEGMENTING_QUESTIONS.length];

  const selectMode = (id: ProductMode['id']) => {
    setActiveId(id);
    setQIndex(0);
    setFeedback('idle');
    setPickedSyllables([]);
    setIsSpeaking(false);
  };

  const playSyllables = useCallback((syllables: string[], spoken: string) => {
    setIsSpeaking(true);
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(spoken);
        utter.lang = 'id-ID';
        utter.rate = 0.78;
        utter.onend = () => setIsSpeaking(false);
        utter.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utter);
        return;
      }
    } catch {
      // Fallback chime
    }
    window.setTimeout(() => setIsSpeaking(false), syllables.length * 260 + 200);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const answerChoice = (correct: boolean) => {
    setFeedback(correct ? 'correct' : 'wrong');
    if (correct) setSolvedCount((n) => n + 1);
  };

  const goNext = () => {
    setQIndex((n) => n + 1);
    setFeedback('idle');
    setPickedSyllables([]);
  };

  const toggleSyllable = (syl: string) => {
    if (feedback === 'correct') return;
    setFeedback('idle');
    setPickedSyllables((prev) =>
      prev.includes(syl) ? prev.filter((item) => item !== syl) : [...prev, syl]
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="coba-langsung" className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-28">
        <div className="shell-wide">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand)]">
                Empat Mode dalam Satu Aplikasi
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
                Coba langsung cara anak bermain di LeksiaCare
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Pilih salah satu dari 4 jenis latihan di bawah ini dan mainkan langsung dari layar
              Anda untuk merasakan pengalaman belajarnya.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left vertical interactive mode switcher */}
            <div
              role="tablist"
              aria-label="Pilih mode permainan LeksiaCare"
              className="flex flex-col gap-2.5 lg:col-span-4"
            >
              {PRODUCT_MODES.map((mode, idx) => {
                const selected = mode.id === activeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectMode(mode.id)}
                    className={`btn-tactile relative rounded-2xl border p-5 text-left transition-colors ${
                      selected
                        ? 'border-[var(--brand-border)] bg-[var(--bg-surface)]'
                        : 'border-[var(--border-subtle)] bg-transparent hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="stage-active-indicator"
                        transition={{ type: 'spring', duration: 0.38, bounce: 0.16 }}
                        className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-[var(--brand)]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[var(--brand)]">
                        0{idx + 1} · Jalur {mode.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-lg font-bold text-[var(--ink-primary)]">
                      {mode.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {mode.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right wide landscape tablet playground stage */}
            <div ref={stageRef} className="lg:col-span-8">
              <div
                className={`relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#0b1516] p-6 sm:p-8 ${
                  isInView ? 'clip-reveal-visible' : 'clip-reveal-hidden'
                }`}
              >
                {/* Live scene backdrop matching selected mode */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMode.id}
                    src={activeMode.image}
                    alt={activeMode.imageAlt}
                    width={1280}
                    height={720}
                    initial={{ opacity: 0, transform: 'scale(1.04)' }}
                    animate={{ opacity: 0.28, transform: 'scale(1)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#081213]/85 via-[#081213]/75 to-[#081213]/92" />

                {/* Top stage status */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                  <div>
                    <p className="text-xs font-bold text-[#35d6c5]">
                      Jalur {activeMode.category} · {activeMode.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/70">{activeMode.childAction}</p>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-bold text-white tabular-nums">
                    Benar: {solvedCount}
                  </div>
                </div>

                {/* Playable center canvas */}
                <div className="relative z-10 my-auto py-7">
                  <AnimatePresence mode="wait">
                    {activeId === 'letter' && (
                      <motion.div
                        key={`letter-${qIndex}`}
                        initial={{ opacity: 0, transform: 'scale(0.96)' }}
                        animate={{ opacity: 1, transform: 'scale(1)' }}
                        exit={{ opacity: 0, transform: 'scale(0.96)' }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="grid items-center gap-6 sm:grid-cols-12"
                      >
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#23c4b3]/45 bg-[#23c4b3]/12 py-8 sm:col-span-5">
                          <span className="text-xs font-semibold text-white/70">Huruf Sasaran</span>
                          <span className="mt-2 text-8xl font-bold leading-none text-white">
                            {letterQ.target}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:col-span-7">
                          {letterQ.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => answerChoice(opt === letterQ.target)}
                              className="btn-tactile flex h-24 items-center justify-center rounded-2xl border border-white/15 bg-white/8 text-4xl font-bold text-white hover:border-[#23c4b3] hover:bg-[#23c4b3]/20"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeId === 'spacing' && (
                      <motion.div
                        key={`spacing-${qIndex}`}
                        initial={{ opacity: 0, transform: 'scale(0.96)' }}
                        animate={{ opacity: 1, transform: 'scale(1)' }}
                        exit={{ opacity: 0, transform: 'scale(0.96)' }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="space-y-5"
                      >
                        <div className="rounded-2xl border border-[#23c4b3]/45 bg-[#23c4b3]/12 px-6 py-6 text-center">
                          <p className="text-xs font-semibold text-white/70">
                            Pilih susunan spasi yang tepat untuk kata:
                          </p>
                          <p className="mt-2 text-4xl font-bold tracking-widest text-white">
                            {spacingQ.word}
                          </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {spacingQ.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => answerChoice(opt === spacingQ.correct)}
                              className="btn-tactile min-h-18 rounded-2xl border border-white/15 bg-white/8 px-4 py-4 text-xl font-bold whitespace-pre text-white hover:border-[#23c4b3] hover:bg-[#23c4b3]/20"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeId === 'blending' && (
                      <motion.div
                        key={`blending-${qIndex}`}
                        initial={{ opacity: 0, transform: 'scale(0.96)' }}
                        animate={{ opacity: 1, transform: 'scale(1)' }}
                        exit={{ opacity: 0, transform: 'scale(0.96)' }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/8 px-5 py-4">
                          <div className="flex items-center gap-2.5">
                            {blendingQ.syllables.map((s) => (
                              <span
                                key={s}
                                className="rounded-xl bg-[#23c4b3]/20 px-4 py-2 text-lg font-bold text-[#35d6c5]"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => playSyllables(blendingQ.syllables, blendingQ.spoken)}
                            className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#23c4b3] px-4 py-2 text-xs font-bold text-[#051412]"
                          >
                            <SoundWaveIcon className="h-4 w-4" />
                            <span>{isSpeaking ? 'Memutar Suara...' : 'Dengarkan Suku Kata'}</span>
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {blendingQ.options.map((opt) => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => answerChoice(opt.label === blendingQ.correct)}
                              className="btn-tactile flex min-h-22 flex-col items-start justify-center rounded-2xl border border-white/15 bg-white/8 px-5 py-4 text-left hover:border-[#23c4b3] hover:bg-[#23c4b3]/20"
                            >
                              <span className="text-base font-bold text-white">{opt.label}</span>
                              <span className="mt-1 text-xs text-white/65">{opt.hint}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeId === 'segmenting' && (
                      <motion.div
                        key={`segmenting-${qIndex}`}
                        initial={{ opacity: 0, transform: 'scale(0.96)' }}
                        animate={{ opacity: 1, transform: 'scale(1)' }}
                        exit={{ opacity: 0, transform: 'scale(0.96)' }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="space-y-5"
                      >
                        <p className="text-sm font-medium text-white/85">
                          Susun potongan suku kata berikut menjadi kata{' '}
                          <strong className="text-[#35d6c5]">{segQ.wordLabel}</strong>:
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          {segQ.answer.map((_, slotIdx) => {
                            const filled = pickedSyllables[slotIdx];
                            return (
                              <button
                                key={slotIdx}
                                type="button"
                                disabled={!filled}
                                onClick={() => filled && toggleSyllable(filled)}
                                className={`btn-tactile flex h-18 items-center justify-center rounded-2xl border-2 text-xl font-bold ${
                                  filled
                                    ? 'border-[#23c4b3] bg-[#23c4b3]/20 text-white'
                                    : 'border-dashed border-white/25 bg-white/5 text-white/45'
                                }`}
                              >
                                {filled ?? `Kotak ${slotIdx + 1}`}
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-2.5">
                            {segQ.pool.map((syl) => {
                              const used = pickedSyllables.includes(syl);
                              return (
                                <button
                                  key={syl}
                                  type="button"
                                  disabled={used}
                                  onClick={() => toggleSyllable(syl)}
                                  className={`btn-tactile min-h-12 min-w-20 rounded-xl border px-4 py-2 text-base font-bold ${
                                    used
                                      ? 'border-white/10 bg-white/5 text-white/30'
                                      : 'border-white/25 bg-white/12 text-white hover:border-[#23c4b3]'
                                  }`}
                                >
                                  {syl}
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setPickedSyllables([]);
                                setFeedback('idle');
                              }}
                              className="btn-tactile min-h-11 rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-white/85 hover:bg-white/10"
                            >
                              Ulangi
                            </button>
                            <button
                              type="button"
                              disabled={pickedSyllables.length !== segQ.answer.length}
                              onClick={() =>
                                answerChoice(pickedSyllables.join('-') === segQ.answer.join('-'))
                              }
                              className="btn-tactile min-h-11 rounded-xl bg-[#23c4b3] px-5 py-2 text-xs font-bold text-[#051412] disabled:opacity-40"
                            >
                              Periksa Jawaban
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom instant feedback bar */}
                <div
                  aria-live="polite"
                  className="relative z-10 flex min-h-12 flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4"
                >
                  {feedback === 'idle' && (
                    <p className="text-xs text-white/65">
                      Ketuk jawaban di layar untuk mencoba umpan balik permainan.
                    </p>
                  )}
                  {feedback === 'correct' && (
                    <>
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#35d6c5]">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#23c4b3] text-[#051412]">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        Hebat, jawaban tepat!
                      </p>
                      <button
                        type="button"
                        onClick={goNext}
                        className="btn-tactile min-h-10 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#081213]"
                      >
                        Lanjut Soal Berikutnya
                      </button>
                    </>
                  )}
                  {feedback === 'wrong' && (
                    <p className="text-sm font-semibold text-[#ff9386]">
                      Belum tepat. Coba perhatikan pelan-pelan lalu pilih lagi.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
