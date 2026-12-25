import { useRef } from 'react';
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PRODUCT_PILLARS } from '@data/site';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // GPU-accelerated parallax via transform string
  const bgTransform = useTransform(
    scrollYProgress,
    [0, 1],
    ['translateY(0%) scale(1.03)', 'translateY(14%) scale(1.08)']
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        className="relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#071112]"
      >
        {/* Full-bleed illustrated LeksiaCare world with scroll parallax */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { transform: bgTransform }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/scene-homescreen.webp"
            alt="Ilustrasi dunia belajar LeksiaCare"
            width={1280}
            height={698}
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060c0d]/80 via-[#071314]/65 to-[#080b0c]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060c0d]/85 via-[#060c0d]/45 to-transparent" />
        </motion.div>

        {/* Main Hero Content */}
        <div className="shell-wide relative z-10 flex flex-1 flex-col justify-center pb-14 pt-32 sm:pt-36 lg:pt-40">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, transform: 'translateY(14px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <img
                src="/images/leksiacare-emblem.png"
                alt=""
                width={22}
                height={22}
                className="h-5.5 w-5.5 object-contain"
              />
              <span className="text-xs font-semibold text-white/90">
                Uji Coba Tertutup Android · Gratis & Bebas Iklan
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="mt-6 text-[clamp(2.5rem,5.6vw,4.85rem)] font-bold leading-[1.04] tracking-[-0.038em] text-white"
            >
              Teman latihan membaca yang mengikuti ritme tiap anak.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, transform: 'translateY(16px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              LeksiaCare membantu anak usia 6 sampai 12 tahun dengan kesulitan membaca dan disleksia
              berlatih huruf, spasi kata, bunyi, serta susunan suku kata dalam sesi singkat 15 soal.
              Sepenuhnya bisa dimainkan offline dan dilengkapi rapor kemajuan untuk orang tua.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, transform: 'translateY(14px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.48, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="/beta"
                className="btn-tactile inline-flex min-h-13 items-center justify-center rounded-xl bg-[#23c4b3] px-6 py-3.5 text-sm font-bold text-[#051412] hover:bg-[#35d6c5]"
              >
                Daftar Uji Coba Android
              </a>
              <a
                href="#tampilan-asli"
                className="btn-tactile inline-flex min-h-13 items-center justify-center rounded-xl border border-white/25 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15"
              >
                Lihat Layar Asli Aplikasi
              </a>
            </motion.div>
          </div>
        </div>

        {/* Full-width bottom pillar rail */}
        <div className="relative z-10 border-t border-white/12 bg-black/35 backdrop-blur-sm">
          <div className="shell-wide grid grid-cols-2 divide-y divide-white/10 py-5 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {PRODUCT_PILLARS.map((item, idx) => (
              <div
                key={item.label}
                className={`py-2.5 lg:py-1 ${idx === 0 ? 'lg:pr-6' : 'lg:px-6'}`}
              >
                <p className="text-sm font-bold text-white">{item.label}</p>
                <p className="mt-0.5 text-xs leading-snug text-white/65">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
