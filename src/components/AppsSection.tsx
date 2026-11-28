import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, Navigation, ShieldCheck, Smartphone } from 'lucide-react';
import logoRaad from '../assets/logo-raad.png';
import { useLanguage } from '../i18n/LanguageContext';

export function AppsSection() {
  const { t } = useLanguage();
  const [roleId, setRoleId] = useState<'driver' | 'parent' | 'admin'>('driver');
  const [pageIdx, setPageIdx] = useState(0);

  const activeRole = t.appsSection.roles.find((r) => r.id === roleId) ?? t.appsSection.roles[0];
  const activePage = activeRole.pages[pageIdx] ?? activeRole.pages[0];

  const handleRoleSwitch = (nextRole: 'driver' | 'parent' | 'admin') => {
    setRoleId(nextRole);
    setPageIdx(0);
  };

  return (
    <section id="apps" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-300">
            {t.appsSection.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.appsSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.appsSection.subtitle}</p>
        </div>

        {/* Role Selector */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {t.appsSection.roles.map((r) => {
            const active = r.id === roleId;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleRoleSwitch(r.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition ${
                  active
                    ? 'border-[#1e63ff] bg-[#1e63ff] text-white shadow-lg shadow-[#1e63ff]/30'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                <Smartphone className="h-4 w-4" />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          {/* Left Role Explanation */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur-xl sm:p-8"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e63ff]/15 px-3 py-1 font-mono-tech text-xs font-semibold text-[#60a5fa]">
                  {activeRole.id === 'driver' && <Navigation className="h-3.5 w-3.5" />}
                  {activeRole.id === 'parent' && <Bell className="h-3.5 w-3.5" />}
                  {activeRole.id === 'admin' && <ShieldCheck className="h-3.5 w-3.5" />}
                  {activeRole.badge}
                </span>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {activeRole.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeRole.desc}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-800 pt-5">
                  {activeRole.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Quick Page Buttons matching phone tabs */}
                <div className="mt-6 border-t border-slate-800 pt-5">
                  <div className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Inside App Pages
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeRole.pages.map((p, idx) => (
                      <button
                        key={p.tabLabel}
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          idx === pageIdx
                            ? 'border-[#10b981] bg-[#10b981]/15 text-[#34d399]'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {p.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 3D Tilted Smartphones Showcase */}
          <div className="perspective-1200 relative flex justify-center lg:col-span-7">
            {/* Ambient Back Glow */}
            <div className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-[#1e63ff]/20 blur-[90px]" />

            <div className="relative flex items-center justify-center gap-6">
              {/* Background Secondary 3D Phone (for depth) */}
              <motion.div
                initial={{ opacity: 0, rotateY: 16, rotateX: 8 }}
                whileInView={{ opacity: 0.45, rotateY: 18, rotateX: 6 }}
                viewport={{ once: true }}
                className="hidden h-[440px] w-[220px] rounded-[36px] border-4 border-slate-700/70 bg-slate-950 p-3 shadow-2xl sm:block"
                style={{ transform: 'perspective(1200px) rotateY(18deg) rotateX(6deg) translateX(24px) scale(0.92)' }}
                aria-hidden="true"
              >
                <div className="flex h-full flex-col justify-between rounded-[26px] border border-slate-800 bg-[#081020] p-4">
                  <div className="flex items-center justify-between">
                    <img src={logoRaad} alt="" className="h-6 w-6 object-contain" />
                    <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-16 rounded-xl bg-[#1e63ff]/15" />
                    <div className="h-12 rounded-xl bg-slate-900" />
                    <div className="h-12 rounded-xl bg-slate-900" />
                  </div>
                  <div className="h-8 rounded-xl bg-slate-900" />
                </div>
              </motion.div>

              {/* Primary Interactive 3D Smartphone */}
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, rotateY: -18, rotateX: 8, y: 16 }}
                animate={{ opacity: 1, rotateY: -8, rotateX: 4, y: 0 }}
                whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="preserve-3d relative w-[305px] rounded-[42px] border-[6px] border-slate-700 bg-slate-950 p-2.5 shadow-[0_30px_80px_rgba(30,99,255,0.28)] sm:w-[325px]"
              >
                {/* Dynamic Island Notch */}
                <div className="mx-auto mb-2 flex h-5 w-24 items-center justify-center rounded-full bg-black">
                  <span className="h-2 w-2 rounded-full bg-slate-800" />
                </div>

                {/* Phone Screen */}
                <div className="flex min-h-[455px] flex-col justify-between rounded-[30px] border border-slate-800 bg-[#070d1a] p-4">
                  <div>
                    {/* App Header */}
                    <div className="flex items-center justify-between border-b border-slate-800/90 pb-3">
                      <div className="flex items-center gap-2">
                        <img src={logoRaad} alt="RAAD App" className="h-6 w-6 object-contain" />
                        <div>
                          <div className="font-display text-xs font-bold text-white">RAAD App</div>
                          <div className="font-mono-tech text-[10px] text-[#60a5fa]">
                            {activeRole.badge}
                          </div>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#34d399]">
                        {activePage.statusBadge}
                      </span>
                    </div>

                    {/* Screen Title */}
                    <div className="mt-4">
                      <h4 className="font-display text-sm font-bold text-white">
                        {activePage.headerTitle}
                      </h4>
                    </div>

                    {/* Screen Cards */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeRole.id}-${pageIdx}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3.5 space-y-2.5"
                      >
                        {activePage.cards.map((c) => (
                          <div
                            key={c.title}
                            className="rounded-xl border border-slate-800 bg-slate-900/85 p-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-white">{c.title}</span>
                              <span className="rounded bg-[#1e63ff]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#60a5fa]">
                                {c.metric}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-slate-400">{c.subtitle}</p>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Inside Phone Bottom Navigation Tabs */}
                  <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/95 p-1.5">
                    {activeRole.pages.map((p, idx) => (
                      <button
                        key={p.tabLabel}
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        className={`rounded-xl py-2 text-[11px] font-bold transition ${
                          idx === pageIdx
                            ? 'bg-[#1e63ff] text-white shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {p.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
