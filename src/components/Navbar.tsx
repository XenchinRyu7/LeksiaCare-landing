import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { NAV_ITEMS, SITE } from '@data/site';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface NavbarProps {
  currentPath: string;
  transparentNav?: boolean;
}

export default function Navbar({ currentPath, transparentNav = false }: NavbarProps) {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('leksia-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  };

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const overlayHero = transparentNav && !scrolled && !menuOpen;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`${
          transparentNav ? 'fixed inset-x-0 top-0' : 'sticky top-0'
        } z-50 border-b transition-colors duration-200 ${
          overlayHero
            ? 'border-transparent bg-gradient-to-b from-black/55 to-transparent'
            : 'border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_88%,transparent)] backdrop-blur-md'
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          className="shell-wide flex items-center justify-between gap-4 py-3.5"
        >
          <a href="/" className="btn-tactile flex items-center gap-3 rounded-xl py-1 pr-2">
            <img
              src="/images/leksiacare-icon-512.png"
              alt="Logo LeksiaCare"
              width={38}
              height={38}
              className="h-9.5 w-9.5 rounded-xl border border-white/15 object-cover"
            />
            <span
              className={`text-lg font-bold tracking-tight ${
                overlayHero ? 'text-white' : 'text-[var(--ink-primary)]'
              }`}
            >
              {SITE.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`btn-tactile relative inline-flex min-h-11 items-center rounded-lg px-3.5 py-2 text-sm font-medium ${
                      overlayHero
                        ? 'text-white/85 hover:bg-white/10 hover:text-white'
                        : active
                          ? 'text-[var(--brand)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {active && !overlayHero && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={{ type: 'spring', duration: 0.36, bounce: 0.14 }}
                        className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-[var(--brand)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
              aria-pressed={isDark}
              className={`btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                overlayHero
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            <a
              href="/beta"
              className="btn-tactile hidden min-h-11 items-center justify-center rounded-xl bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] dark:text-[#051412] sm:inline-flex"
            >
              Coba di Android
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className={`btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-xl border md:hidden ${
                overlayHero
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
              }`}
            >
              {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, transform: 'translateY(-8px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(-8px)' }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`btn-tactile flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium ${
                        isActive(item.href)
                          ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                          : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href="/beta"
                  onClick={() => setMenuOpen(false)}
                  className="btn-tactile flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#051412]"
                >
                  Daftar Uji Coba Android
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
