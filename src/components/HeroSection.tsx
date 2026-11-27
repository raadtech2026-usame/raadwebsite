import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, MapPin, ShieldCheck, Smartphone, Video, Wallet } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Hero3DScene } from './Hero3DScene';

const APP_URL = import.meta.env.VITE_APP_URL || 'https://app.raadsystems.tech';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/70 bg-[#070b14]">
      {/* Ambient radial lighting + subtle grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="animate-pulse-glow pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#1e63ff]/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#10b981]/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1e63ff]/40 bg-[#1e63ff]/10 px-3.5 py-1.5 text-xs font-semibold text-[#93c5fd]">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#10b981]" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {t.hero.titleStart}
              <span className="bg-gradient-to-r from-[#60a5fa] via-[#1e63ff] to-[#10b981] bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
              {t.hero.titleEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#1e63ff] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#1e63ff]/30 transition hover:bg-[#1551dc]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-slate-500 hover:bg-slate-800"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ExternalLink className="h-4 w-4 text-[#60a5fa]" />
              </a>
            </div>

            {/* Metrics Bar */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-3">
              {t.hero.metrics.map((m) => (
                <div key={m.value} className="rounded-xl border border-slate-800/70 bg-slate-900/40 px-4 py-3">
                  <div className="font-mono-tech text-base font-bold text-white">{m.value}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D WebGL Globe + Floating Telemetry HUD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/60 to-slate-950/90 p-3 shadow-2xl shadow-[#1e63ff]/10 backdrop-blur-xl">
              {/* Top HUD Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                  <span className="font-mono-tech text-xs font-medium text-slate-200">
                    {t.hero.liveLabel}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#60a5fa]">MOGADISHU • 2.0469° N</span>
              </div>

              {/* Three.js 3D Canvas */}
              <Hero3DScene />

              {/* Floating 3D Module Badges */}
              <div className="animate-float-slow pointer-events-none absolute left-4 top-20 hidden rounded-xl border border-[#10b981]/30 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-2">
                <MapPin className="h-4 w-4 text-[#10b981]" />
                <span className="text-xs font-semibold text-white">{t.hero.telemetry.gps}</span>
              </div>

              <div className="animate-float-slow pointer-events-none absolute right-4 top-28 hidden rounded-xl border border-[#1e63ff]/40 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-2" style={{ animationDelay: '1.4s' }}>
                <Video className="h-4 w-4 text-[#60a5fa]" />
                <span className="text-xs font-semibold text-white">{t.hero.telemetry.video}</span>
              </div>

              <div className="animate-float-slow pointer-events-none absolute bottom-20 left-4 hidden rounded-xl border border-sky-400/30 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-2" style={{ animationDelay: '2.2s' }}>
                <Smartphone className="h-4 w-4 text-sky-400" />
                <span className="text-xs font-semibold text-white">{t.hero.telemetry.apps}</span>
              </div>

              <div className="animate-float-slow pointer-events-none absolute bottom-16 right-4 hidden rounded-xl border border-purple-400/30 bg-slate-900/90 px-3 py-2 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-2" style={{ animationDelay: '0.8s' }}>
                <Wallet className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-semibold text-white">{t.hero.telemetry.erp}</span>
              </div>

              {/* Bottom caption */}
              <div className="flex items-center justify-between border-t border-slate-800/80 px-4 py-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#10b981]" />
                  {t.hero.liveDesc}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
