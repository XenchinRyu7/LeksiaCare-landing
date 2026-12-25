import { useEffect, useState, type SubmitEvent } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { COMMUNITY_TOPICS, STARTER_THREADS, type CommunityThread } from '@data/community';
import { SITE } from '@data/site';

const STORAGE_KEY = 'leksiacare_community_drafts_v1';

export default function CommunityBoard() {
  const [selectedTopic, setSelectedTopic] = useState<(typeof COMMUNITY_TOPICS)[number]>('Semua');
  const [threads, setThreads] = useState<CommunityThread[]>(STARTER_THREADS);

  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('Orang Tua');
  const [topic, setTopic] = useState<CommunityThread['topic']>('Usulan Fitur');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [formState, setFormState] = useState<'idle' | 'error' | 'saved'>('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as CommunityThread[];
      if (Array.isArray(saved) && saved.length > 0) {
        setThreads([...saved, ...STARTER_THREADS]);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const visibleThreads =
    selectedTopic === 'Semua'
      ? threads
      : threads.filter((t) => t.topic === selectedTopic);

  const handleCreatePost = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText('');

    if (authorName.trim().length < 2 || title.trim().length < 6 || summary.trim().length < 15) {
      setFormState('error');
      setErrorText(
        'Mohon lengkapi nama (min. 2 huruf), judul topik (min. 6 huruf), dan isi catatan (min. 15 huruf).'
      );
      return;
    }

    const newThread: CommunityThread = {
      id: `local-${Date.now()}`,
      topic,
      title: title.trim(),
      summary: summary.trim(),
      authorLabel: authorName.trim(),
      roleLabel: role,
      updatedLabel: 'Baru saja',
      statusNote: 'Catatan Anda',
    };

    setThreads((prev) => [newThread, ...prev]);

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as CommunityThread[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newThread, ...existing]));
    } catch {
      // Ignore storage errors
    }

    setAuthorName('');
    setTitle('');
    setSummary('');
    setFormState('saved');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter topik komunitas">
            {COMMUNITY_TOPICS.map((item) => {
              const active = selectedTopic === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(item)}
                  className={`btn-tactile relative min-h-10 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                    active
                      ? 'text-white dark:text-[#051412]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="community-topic-pill"
                      transition={{ type: 'spring', duration: 0.34, bounce: 0.14 }}
                      className="absolute inset-0 rounded-xl bg-[var(--brand)]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>

          {visibleThreads.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center">
              <p className="text-lg font-bold text-[var(--ink-primary)]">
                Belum ada diskusi pada topik ini
              </p>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Tulis pengalaman atau usulan Anda lewat formulir di samping.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleThreads.map((thread) => (
                <article
                  key={thread.id}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-[var(--brand-soft)] px-2.5 py-1 font-semibold text-[var(--brand)]">
                      {thread.topic}
                    </span>
                    <span className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-semibold text-[var(--ink-secondary)]">
                      {thread.statusNote}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[var(--ink-primary)]">
                    {thread.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {thread.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--ink-muted)]">
                    <span>
                      <strong className="font-semibold text-[var(--ink-primary)]">
                        {thread.authorLabel}
                      </strong>{' '}
                      · {thread.roleLabel}
                    </span>
                    <span>{thread.updatedLabel}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-xs font-bold text-[var(--brand)]">Bagikan Masukan</p>
          <h2 className="mt-1 text-2xl font-bold text-[var(--ink-primary)]">
            Tulis Cerita atau Usulan Anda
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Masukan dari orang tua, guru, dan terapis membantu kami menjadikan LeksiaCare makin
            nyaman dipakai anak-anak.
          </p>

          <form onSubmit={handleCreatePost} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="comm-name" className="block text-xs font-semibold text-[var(--ink-primary)]">
                Nama / Inisial Anda
              </label>
              <input
                id="comm-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Contoh: Ibu Nadia"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="comm-role" className="block text-xs font-semibold text-[var(--ink-primary)]">
                  Peran
                </label>
                <select
                  id="comm-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                >
                  <option value="Orang Tua">Orang Tua</option>
                  <option value="Guru SD / Guru Pendamping">Guru SD / Guru Pendamping</option>
                  <option value="Terapis / Psikolog">Terapis / Psikolog</option>
                  <option value="Penguji Android">Penguji Android</option>
                </select>
              </div>

              <div>
                <label htmlFor="comm-topic" className="block text-xs font-semibold text-[var(--ink-primary)]">
                  Topik
                </label>
                <select
                  id="comm-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as CommunityThread['topic'])}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                >
                  <option value="Usulan Fitur">Usulan Fitur</option>
                  <option value="Pengalaman Rumah">Pengalaman Rumah</option>
                  <option value="Ruang Guru & Terapis">Ruang Guru & Terapis</option>
                  <option value="Uji Coba Android">Uji Coba Android</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="comm-title" className="block text-xs font-semibold text-[var(--ink-primary)]">
                Judul Topik
              </label>
              <input
                id="comm-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Tambahan kosakata hewan untuk tahap awal"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div>
              <label htmlFor="comm-body" className="block text-xs font-semibold text-[var(--ink-primary)]">
                Isi Catatan atau Pengalaman
              </label>
              <textarea
                id="comm-body"
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Ceritakan pengalaman mendampingi anak atau saran fitur yang Anda butuhkan..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            {formState === 'error' && errorText && (
              <p
                role="alert"
                className="rounded-xl border border-[#e05242]/40 bg-[#e05242]/10 px-3.5 py-2 text-xs font-semibold text-[#d94436] dark:text-[#ff9386]"
              >
                {errorText}
              </p>
            )}

            {formState === 'saved' && (
              <p
                role="status"
                className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--brand)]"
              >
                Catatan Anda sudah ditambahkan ke papan diskusi.
              </p>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="btn-tactile min-h-11 flex-1 rounded-xl bg-[var(--brand)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--brand-hover)] dark:text-[#051412]"
              >
                Kirim ke Papan Diskusi
              </button>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent('Masukan Komunitas LeksiaCare')}`}
                className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Email Pengembang
              </a>
            </div>
          </form>
        </aside>
      </div>
    </MotionConfig>
  );
}
