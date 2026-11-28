import { motion } from 'framer-motion';
import { BarChart3, Bus, Fuel, TrendingUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Tilt3DCard } from './Tilt3DCard';

const financeIcons = [Bus, Fuel, BarChart3];

export function ErpSection() {
  const { t } = useLanguage();

  return (
    <section id="finance" className="relative border-y border-slate-800/70 bg-slate-950/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-purple-300">
            {t.financeSection.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.financeSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.financeSection.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.financeSection.cards.map((card, i) => {
            const Icon = financeIcons[i] ?? BarChart3;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <Tilt3DCard className="h-full p-6" glowColor="rgba(139, 92, 246, 0.22)">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-[10px] font-semibold text-slate-400">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{card.desc}</p>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>

        {/* Live Per-Bus Revenue & Profit Showcase */}
        <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900/75 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                {t.financeSection.ledgerTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{t.financeSection.ledgerSubtitle}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#10b981]/15 px-3 py-1 font-mono-tech text-xs font-bold text-[#34d399]">
              <TrendingUp className="h-3.5 w-3.5" />
              PER-BUS PROFITABILITY
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.financeSection.buses.map((b) => (
              <div
                key={b.bus}
                className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 transition hover:border-[#1e63ff]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-bold text-white">{b.bus}</span>
                  <span className="rounded bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-xs font-bold text-[#34d399]">
                    {b.profit}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-400">{b.source}</div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-3 text-xs">
                  <div>
                    <div className="text-slate-400">Income</div>
                    <div className="mt-0.5 font-mono-tech font-bold text-white">{b.income}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Expenses</div>
                    <div className="mt-0.5 font-mono-tech font-bold text-amber-300">{b.expense}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Step Onboarding Strip */}
        <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/70 p-7 sm:p-10">
          <h3 className="text-center font-display text-2xl font-bold text-white">
            {t.financeSection.workflowTitle}
          </h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.financeSection.workflowSteps.map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
                <div className="font-mono-tech text-2xl font-extrabold text-[#1e63ff]">{s.step}</div>
                <h4 className="mt-3 font-display text-lg font-bold text-white">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
