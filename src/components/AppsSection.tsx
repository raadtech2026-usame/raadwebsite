import { motion } from 'framer-motion';
import { Bell, CheckCircle2, Navigation, Shield, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Tilt3DCard } from './Tilt3DCard';

export function AppsSection() {
  const { t } = useLanguage();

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

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Parent App Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard className="h-full p-7 sm:p-8" glowColor="rgba(30, 99, 255, 0.24)">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e63ff]/15 px-3 py-1 font-mono-tech text-xs font-semibold text-[#60a5fa]">
                <Bell className="h-3.5 w-3.5" />
                {t.appsSection.parentCard.badge}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {t.appsSection.parentCard.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.appsSection.parentCard.desc}
              </p>

              {/* Floating Phone Mockup */}
              <div className="mt-6 rounded-2xl border border-slate-700/80 bg-slate-950/90 p-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <span className="text-xs font-semibold text-white">
                    {t.appsSection.parentCard.mockStatus}
                  </span>
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#10b981]" />
                </div>
                <div className="mt-3 rounded-xl bg-[#1e63ff]/15 p-3 text-xs font-semibold text-[#93c5fd]">
                  {t.appsSection.parentCard.mockEta}
                </div>
                <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-300">
                  <Shield className="h-4 w-4 text-[#10b981]" />
                  <span>{t.appsSection.parentCard.mockNotice}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {t.appsSection.parentCard.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Tilt3DCard>
          </motion.div>

          {/* Driver App Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Tilt3DCard className="h-full p-7 sm:p-8" glowColor="rgba(16, 185, 129, 0.24)">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/15 px-3 py-1 font-mono-tech text-xs font-semibold text-[#34d399]">
                <Navigation className="h-3.5 w-3.5" />
                {t.appsSection.driverCard.badge}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {t.appsSection.driverCard.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.appsSection.driverCard.desc}
              </p>

              {/* Floating Phone Mockup */}
              <div className="mt-6 rounded-2xl border border-slate-700/80 bg-slate-950/90 p-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <span className="text-xs font-semibold text-white">
                    {t.appsSection.driverCard.mockTrip}
                  </span>
                  <Users className="h-4 w-4 text-[#10b981]" />
                </div>
                <div className="mt-3 rounded-xl bg-[#10b981]/15 p-3 text-xs font-semibold text-[#34d399]">
                  {t.appsSection.driverCard.mockBoarded}
                </div>
                <div className="mt-2.5 text-xs text-slate-300">
                  {t.appsSection.driverCard.mockNextStop}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {t.appsSection.driverCard.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
