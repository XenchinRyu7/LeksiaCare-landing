import { useState, type SubmitEvent } from 'react';
import { SITE } from '@data/site';
import { CheckIcon } from './Icons';

export default function ClosedTestingForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Orang Tua');
  const [device, setDevice] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setErrorMsg('Mohon isi nama Anda minimal 2 huruf.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg('Mohon masukkan email akun Google Play yang valid (contoh: nama@gmail.com).');
      return;
    }

    setStatus('submitting');

    window.setTimeout(() => {
      try {
        const key = 'leksiacare_beta_registrations';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.push({
          name: trimmedName,
          email: trimmedEmail,
          role,
          device: device.trim(),
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing));
      } catch {
        // Ignore storage write errors
      }
      setStatus('success');
    }, 280);
  };

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Daftar Uji Coba LeksiaCare Android`
  )}&body=${encodeURIComponent(
    `Halo tim LeksiaCare,\n\nSaya ingin bergabung ke uji coba tertutup Android di Google Play.\nNama: ${name || '-'}\nEmail Google Play: ${email || '-'}\nPeran: ${role}\nPerangkat Android: ${device || '-'}\n`
  )}`;

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-soft)] p-6"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-white dark:text-[#051412]">
            <CheckIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[var(--ink-primary)]">
              Pendaftaran siap dikirim untuk {email}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Klik tombol di bawah untuk mengirim konfirmasi email akun Google Play Anda agar kami
              segera mengirimkan tautan unduhan uji coba resmi dari Play Store.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={mailtoHref}
                className="btn-tactile inline-flex min-h-11 items-center rounded-xl bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#051412]"
              >
                Kirim Konfirmasi via Email
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setName('');
                  setEmail('');
                  setDevice('');
                }}
                className="btn-tactile min-h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)]"
              >
                Daftarkan Email Lain
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="beta-name" className="block text-xs font-semibold text-[var(--ink-primary)]">
            Nama Lengkap
          </label>
          <input
            id="beta-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Ibu Rina / Pak Budi"
            className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div>
          <label htmlFor="beta-email" className="block text-xs font-semibold text-[var(--ink-primary)]">
            Email Akun Google Play (Android)
          </label>
          <input
            id="beta-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="akun.playstore@gmail.com"
            className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="beta-role" className="block text-xs font-semibold text-[var(--ink-primary)]">
            Peran Pendamping
          </label>
          <select
            id="beta-role"
            name="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)]"
          >
            <option value="Orang Tua">Orang Tua</option>
            <option value="Guru SD / Guru Pendamping">Guru SD / Guru Pendamping</option>
            <option value="Terapis / Psikolog">Terapis / Psikolog</option>
            <option value="Penguji Umum">Penguji Umum Android</option>
          </select>
        </div>

        <div>
          <label htmlFor="beta-device" className="block text-xs font-semibold text-[var(--ink-primary)]">
            HP atau Tablet Android (Opsional)
          </label>
          <input
            id="beta-device"
            name="device"
            type="text"
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            placeholder="Contoh: Samsung A54 / Redmi Pad"
            className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>
      </div>

      {status === 'error' && errorMsg && (
        <p
          role="alert"
          className="rounded-xl border border-[#e05242]/40 bg-[#e05242]/10 px-4 py-2.5 text-xs font-semibold text-[#d94436] dark:text-[#ff9386]"
        >
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-tactile inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--brand-hover)] disabled:opacity-60 dark:text-[#051412]"
        >
          {status === 'submitting' ? 'Menyiapkan Pendaftaran...' : 'Daftar Uji Coba Android'}
        </button>

        <p className="text-xs text-[var(--ink-muted)]">Gratis · Tanpa Iklan · Bisa Offline</p>
      </div>
    </form>
  );
}
