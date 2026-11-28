import { motion } from 'framer-motion';
import { BellRing, CheckCircle2, MapPinned, Mic, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Tilt3DCard } from './Tilt3DCard';

const iconMap: Record<string, { Icon: typeof Users; color: string; glow: string }> = {
  counting: {
    Icon: Users,
    color: 'text-[#10b981] bg-[#10b981]/10 border-[#10b981]/30',
    glow: 'rgba(16, 185, 129, 0.22)',
  },
  safety: {
    Icon: BellRing,
    color: 'text-[#60a5fa] bg-[#1e63ff]/15 border-[#1e63ff]/35',
    glow: 'rgba(30, 99, 255, 0.25)',
  },
  intercom: {
    Icon: Mic,
    color: 'text-sky-400 bg-sky-500/10 border-sky-400/30',
    glow: 'rgba(56, 189, 248, 0.22)',
  },
  gps: {
    Icon: MapPinned,
    color: 'text-purple-400 bg-purple-500/10 border-purple-400/30',
    glow: 'rgba(139, 92, 246, 0.22)',
  },
};

function PillarMiniVisual({ id }: { id: string }) {
  if (id === 'counting') {
    return (
      <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#10b981]" />
          </span>
          <span className="font-mono-tech text-xs text-slate-300">AI CAMERA • PEOPLE COUNT</span>
        </div>
        <div className="flex items-center gap-2 font-mono-tech text-xs font-bold">
          <span className="rounded bg-[#10b981]/15 px-2 py-0.5 text-[#34d399]">IN +42</span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">OUT -8</span>
        </div>
      </div>
    );
  }
  if (id === 'safety') {
    return (
      <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#60a5fa]" />
          <span className="font-mono-tech text-xs text-slate-300">CABIN & ROAD AI GUARD</span>
        </div>
        <span className="rounded bg-[#1e63ff]/15 px-2 py-0.5 font-mono-tech text-xs font-bold text-[#60a5fa]">
          INSTANT ALERTS
        </span>
      </div>
    );
  }
  if (id === 'intercom') {
    return (
      <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-sky-400" />
          <span className="font-mono-tech text-xs text-slate-300">INTERCOM + HOME SMS</span>
        </div>
        <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono-tech text-xs font-bold text-sky-300">
          2-WAY VOICE
        </span>
      </div>
    );
  }
  return (
    <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
      <div className="flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 animate-ping rounded-full bg-purple-400" />
        <span className="font-mono-tech text-xs text-slate-300">ALL BUSES • LIVE MAP</span>
      </div>
      <span className="rounded bg-purple-500/15 px-2 py-0.5 font-mono-tech text-xs font-bold text-purple-300">
        18 / 20 ACTIVE
      </span>
    </div>
  );
}

export function PillarsSection() {
  const { t } = useLanguage();

  return (
    <section id="platform" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full border border-[#1e63ff]/30 bg-[#1e63ff]/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
            {t.pillars.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.pillars.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.pillars.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.pillars.items.map((item, idx) => {
            const meta = iconMap[item.id] ?? iconMap.gps;
            const Icon = meta.Icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Tilt3DCard className="h-full p-7 sm:p-8" glowColor={meta.glow}>
                  <div className="flex items-start justify-between gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${meta.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.desc}
                  </p>

                  <PillarMiniVisual id={item.id} />

                  <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
