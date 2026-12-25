import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '@data/blog';

export default function BlogExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'Semua' || article.category === selectedCategory;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        <div className="flex flex-col gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter kategori artikel">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn-tactile relative min-h-10 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                    active
                      ? 'text-white dark:text-[#051412]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      transition={{ type: 'spring', duration: 0.34, bounce: 0.14 }}
                      className="absolute inset-0 rounded-xl bg-[var(--brand)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full sm:max-w-xs">
            <label htmlFor="blog-search" className="block text-xs font-semibold text-[var(--ink-primary)]">
              Cari Topik Bacaan
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Misal: bunyi, spasi, rutinitas..."
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-14 text-center">
            <p className="text-xl font-bold text-[var(--ink-primary)]">
              Belum ada artikel yang cocok dengan pencarian Anda
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Coba kata kunci lain atau tampilkan semua kategori artikel.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setQuery('');
              }}
              className="btn-tactile mt-4 min-h-11 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white dark:text-[#051412]"
            >
              Tampilkan Semua Artikel
            </button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filtered.map((article, idx) => (
              <article
                key={article.slug}
                className={`card-lift flex flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${
                  idx === 0 && selectedCategory === 'Semua' && !query
                    ? 'lg:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
                }`}
              >
                <div
                  className={`aspect-[16/9] overflow-hidden bg-[var(--bg-subtle)] ${
                    idx === 0 && selectedCategory === 'Semua' && !query
                      ? 'lg:col-span-6 lg:aspect-auto lg:h-full'
                      : ''
                  }`}
                >
                  <img
                    src={article.coverImage}
                    alt={article.coverAlt}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    idx === 0 && selectedCategory === 'Semua' && !query ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-[var(--brand-soft)] px-2.5 py-1 font-semibold text-[var(--brand)]">
                        {article.category}
                      </span>
                      <span className="text-[var(--ink-muted)]">{article.publishedAt}</span>
                      <span className="text-[var(--ink-muted)]">· {article.readingTime}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                      <a href={`/blog/${article.slug}`} className="hover:text-[var(--brand)]">
                        {article.title}
                      </a>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {article.author}
                    </span>
                    <a
                      href={`/blog/${article.slug}`}
                      className="btn-tactile inline-flex min-h-10 items-center rounded-lg px-3 py-1.5 text-xs font-bold text-[var(--brand)] hover:bg-[var(--brand-soft)]"
                    >
                      Baca Artikel
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
