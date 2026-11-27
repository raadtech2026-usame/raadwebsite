import { motion } from 'framer-motion';
import { BarChart3, GraduationCap, Receipt } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Tilt3DCard } from './Tilt3DCard';

const erpIcons = [GraduationCap, Receipt, BarChart3];

export function ErpSection() {
  const { t } = useLanguage();

  return (
    <section id="erp" className="relative border-y border-slate-800/70 bg-slate-950/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-purple-300">
            {t.erpSection.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.erpSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.erpSection.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.erpSection.cards.map((card, i) => {
            const Icon = erpIcons[i] ?? Receipt;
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

        {/* 3-Step Onboarding Strip */}
        <div className="mt-16 rounded-3xl border border-slate-800 bg-slate-900/70 p-7 sm:p-10">
          <h3 className="text-center font-display text-2xl font-bold text-white">
            {t.erpSection.workflowTitle}
          </h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.erpSection.workflowSteps.map((s) => (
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
