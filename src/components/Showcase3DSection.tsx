import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Bus, Camera, Mic, Radio, ShieldAlert, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Showcase3DSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<'counting' | 'safety' | 'intercom' | 'gps'>('counting');
  const activeTab = t.camerasSection.tabs.find((tab) => tab.id === activeId) ?? t.camerasSection.tabs[0];

  return (
    <section id="cameras" className="relative border-y border-slate-800/70 bg-slate-950/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#34d399]">
            {t.camerasSection.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.camerasSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.camerasSection.subtitle}</p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {t.camerasSection.tabs.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'border-[#1e63ff] bg-[#1e63ff] text-white shadow-lg shadow-[#1e63ff]/30'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur-xl"
              >
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1e63ff]/15 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#60a5fa]">
                  <Radio className="h-3 w-3 text-[#10b981]" />
                  {activeTab.badge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeTab.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {activeTab.stats.map((s) => (
                    <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                      <div className="text-[11px] text-slate-400">{s.label}</div>
                      <div className="mt-1 font-mono-tech text-sm font-bold text-white">{s.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="perspective-1200 lg:col-span-7">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, rotateY: -14, rotateX: 8, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: -5, rotateX: 4, scale: 1 }}
              whileHover={{ rotateY: 0, rotateX: 0, scale: 1.01 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="preserve-3d relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1220] shadow-2xl shadow-[#1e63ff]/20"
            >
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono-tech text-xs text-slate-400">
                    RAAD AI Vision, Intercom & Fleet Monitor
                  </span>
                </div>
                <span className="rounded bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#34d399]">
                  LIVE AI FEED
                </span>
              </div>

              <div className="min-h-[345px] p-5 sm:p-6">
                {activeTab.id === 'counting' && <PeopleCountingVisual />}
                {activeTab.id === 'safety' && <InsideOutsideSafetyVisual />}
                {activeTab.id === 'intercom' && <IntercomParentVisual />}
                {activeTab.id === 'gps' && <MultiBusGpsVisual />}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PeopleCountingVisual() {
  return (
    <div className="space-y-4">
      <div className="relative h-56 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f] p-4">
        <div className="bg-tech-grid absolute inset-0 opacity-60" />
        <svg viewBox="0 0 500 190" className="relative h-full w-full">
          <polygon points="80,165 420,165 370,40 130,40" fill="#0f172a" stroke="#1e63ff" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="110" y1="105" x2="390" y2="105" stroke="#10b981" strokeWidth="3" strokeDasharray="6 4">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite" />
          </line>
          <text x="250" y="96" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
            AI COUNTING LINE
          </text>

          <g>
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 190 150 L 210 55" />
            <rect x="-14" y="-18" width="28" height="36" rx="6" fill="none" stroke="#10b981" strokeWidth="2" />
            <circle cx="0" cy="-6" r="5" fill="#34d399" />
            <rect x="-6" y="2" width="12" height="12" rx="3" fill="#34d399" opacity="0.85" />
          </g>

          <g>
            <animateMotion dur="4.2s" begin="1.2s" repeatCount="indefinite" path="M 295 150 L 280 55" />
            <rect x="-14" y="-18" width="28" height="36" rx="6" fill="none" stroke="#60a5fa" strokeWidth="2" />
            <circle cx="0" cy="-6" r="5" fill="#60a5fa" />
            <rect x="-6" y="2" width="12" height="12" rx="3" fill="#60a5fa" opacity="0.85" />
          </g>
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-[#10b981]/30 bg-slate-900/90 px-3 py-1.5 text-xs">
          <Users className="h-4 w-4 text-[#10b981]" />
          <span className="font-mono-tech text-white">AI DOOR CAMERA • BUS #04</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Boarded (IN)</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">+42</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Exited (OUT)</div>
          <div className="mt-1 font-mono-tech font-bold text-slate-200">-8</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Onboard Now</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">34 / 40</div>
        </div>
      </div>
    </div>
  );
}

function InsideOutsideSafetyVisual() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Inside Cabin AI Camera */}
        <div className="relative h-52 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f] p-3.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[#60a5fa]">
              <Camera className="h-3.5 w-3.5" />
              INSIDE BUS AI
            </span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#10b981]" />
          </div>
          <div className="mt-4 flex flex-col items-center justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <div className="h-24 w-24 animate-spin rounded-full border border-dashed border-[#1e63ff]/70" style={{ animationDuration: '10s' }} />
              <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[#10b981]/70 bg-slate-900">
                <ShieldAlert className="h-5 w-5 text-[#34d399]" />
                <span className="mt-0.5 font-mono-tech text-[9px] text-white">SAFE</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5 font-mono-tech text-[10px]">
              <span className="rounded bg-slate-900 px-2 py-0.5 text-slate-300">No Smoking</span>
              <span className="rounded bg-slate-900 px-2 py-0.5 text-slate-300">Driver Awake</span>
            </div>
          </div>
        </div>

        {/* Outside Road & Impact AI Camera */}
        <div className="relative h-52 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f] p-3.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[#34d399]">
              <Camera className="h-3.5 w-3.5" />
              OUTSIDE ROAD AI
            </span>
            <span className="font-mono-tech text-[10px] text-amber-300">IMPACT GUARD</span>
          </div>
          <svg viewBox="0 0 240 140" className="mt-2 h-36 w-full">
            <line x1="0" y1="38" x2="240" y2="38" stroke="#1e293b" strokeWidth="1" />
            <line x1="95" y1="38" x2="25" y2="140" stroke="#1e63ff" strokeWidth="2.5" />
            <line x1="145" y1="38" x2="215" y2="140" stroke="#1e63ff" strokeWidth="2.5" />
            <line x1="120" y1="40" x2="120" y2="140" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="7 7">
              <animate attributeName="stroke-dashoffset" from="14" to="0" dur="0.7s" repeatCount="indefinite" />
            </line>
            <rect x="96" y="48" width="48" height="30" rx="4" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="1.8" />
            <text x="120" y="43" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">
              ROAD & PEDESTRIAN WATCH
            </text>
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Smoking / Sleep</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">Instant Alert</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Outside Crash</div>
          <div className="mt-1 font-mono-tech font-bold text-amber-300">Auto-Reported</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Video Clip</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">Saved to Admin</div>
        </div>
      </div>
    </div>
  );
}

function IntercomParentVisual() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Two-Way Intercom Live Voice */}
        <div className="flex h-52 flex-col justify-between rounded-xl border border-[#1e63ff]/40 bg-[#07101f] p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[#60a5fa]">
              <Mic className="h-3.5 w-3.5" />
              2-WAY INTERCOM
            </span>
            <span className="rounded bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-[10px] text-[#34d399]">
              CONNECTED
            </span>
          </div>

          <div className="flex h-16 items-center justify-center gap-1.5">
            {[28, 52, 36, 60, 44, 58, 30, 48, 34].map((h, i) => (
              <span
                key={i}
                className="w-2 animate-pulse rounded-full bg-gradient-to-t from-[#1e63ff] to-[#10b981]"
                style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </div>

          <div className="rounded-lg bg-slate-900/90 px-3 py-2 text-[11px] text-slate-300">
            Admin ↔ Driver (Bus #04): Live voice communication anytime.
          </div>
        </div>

        {/* Automated Parent Home Arrival Message */}
        <div className="flex h-52 flex-col justify-between rounded-xl border border-[#10b981]/40 bg-[#07101f] p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[#34d399]">
              <Bell className="h-3.5 w-3.5" />
              PARENT HOME ALERT
            </span>
            <span className="font-mono-tech text-[10px] text-slate-400">AUTO SMS/APP</span>
          </div>

          <div className="space-y-2">
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-[11px]">
              <div className="font-bold text-white">Bus #04 Approaching Home</div>
              <div className="mt-0.5 text-slate-400">Arriving at your gate in 2 mins.</div>
            </div>
            <div className="rounded-lg border border-[#10b981]/40 bg-[#10b981]/10 p-2.5 text-[11px]">
              <div className="font-bold text-[#34d399]">Bus Arrived at Home</div>
              <div className="mt-0.5 text-slate-200">Ahmed boarded safely • 06:42 AM</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Intercom Audio</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">Admin ↔ Driver</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Home Alert</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">Auto Triggered</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Parent Calls</div>
          <div className="mt-1 font-mono-tech font-bold text-white">Zero Guesswork</div>
        </div>
      </div>
    </div>
  );
}

function MultiBusGpsVisual() {
  return (
    <div className="space-y-4">
      <div className="relative h-56 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f]">
        <div className="bg-tech-grid absolute inset-0 opacity-70" />
        <svg viewBox="0 0 500 200" className="relative h-full w-full">
          <path d="M 35 160 Q 140 45 260 110 T 465 50" fill="none" stroke="#1e63ff" strokeWidth="3" strokeDasharray="7 5" />
          <path d="M 55 45 Q 190 155 330 70 T 455 155" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="7 5" />

          <g>
            <animateMotion dur="5.5s" repeatCount="indefinite" path="M 35 160 Q 140 45 260 110 T 465 50" />
            <circle r="11" fill="#1e63ff" opacity="0.3" />
            <circle r="5" fill="#60a5fa" />
            <text x="10" y="-8" fill="#ffffff" fontSize="9" fontFamily="monospace">BUS-01</text>
          </g>

          <g>
            <animateMotion dur="6.5s" repeatCount="indefinite" path="M 55 45 Q 190 155 330 70 T 455 155" />
            <circle r="11" fill="#10b981" opacity="0.3" />
            <circle r="5" fill="#34d399" />
            <text x="10" y="-8" fill="#ffffff" fontSize="9" fontFamily="monospace">BUS-04</text>
          </g>

          <g>
            <animateMotion dur="7s" begin="2s" repeatCount="indefinite" path="M 465 50 Q 350 130 220 90 T 35 160" />
            <circle r="11" fill="#a855f7" opacity="0.3" />
            <circle r="5" fill="#c084fc" />
            <text x="10" y="-8" fill="#ffffff" fontSize="9" fontFamily="monospace">BUS-07</text>
          </g>
        </svg>

        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs">
          <Bus className="h-4 w-4 text-[#10b981]" />
          <span className="font-mono-tech text-white">MOGADISHU FLEET • 18 BUSES LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Bus #01 • Hodan</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">38 km/h</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Bus #04 • KM4</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">32 km/h</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Bus #07 • Wadajir</div>
          <div className="mt-1 font-mono-tech font-bold text-purple-300">41 km/h</div>
        </div>
      </div>
    </div>
  );
}
