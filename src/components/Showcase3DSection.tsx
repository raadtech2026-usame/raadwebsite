import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Bus, Eye, Radio, Scan, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Showcase3DSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<'counting' | 'adas' | 'dms' | 'gps'>('counting');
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

        {/* Interactive Tabs */}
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

        {/* 3D Perspective Stage */}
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
                    RAAD AI Vision & Fleet Monitor
                  </span>
                </div>
                <span className="rounded bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#34d399]">
                  LIVE AI FEED
                </span>
              </div>

              <div className="min-h-[345px] p-5 sm:p-6">
                {activeTab.id === 'counting' && <PeopleCountingVisual />}
                {activeTab.id === 'adas' && <AdasRoadVisual />}
                {activeTab.id === 'dms' && <DriverMonitorVisual />}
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
        {/* 3D Isometric Bus Doorway + AI Counting Laser Line */}
        <svg viewBox="0 0 500 190" className="relative h-full w-full">
          {/* Bus floor perspective */}
          <polygon points="80,165 420,165 370,40 130,40" fill="#0f172a" stroke="#1e63ff" strokeOpacity="0.45" strokeWidth="2" />
          {/* AI Counting Virtual Gate Line */}
          <line x1="110" y1="105" x2="390" y2="105" stroke="#10b981" strokeWidth="3" strokeDasharray="6 4">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite" />
          </line>
          <text x="250" y="96" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
            AI COUNTING LINE
          </text>

          {/* Animated Passenger 1 entering */}
          <g>
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 190 150 L 210 55" />
            <rect x="-14" y="-18" width="28" height="36" rx="6" fill="none" stroke="#10b981" strokeWidth="2" />
            <circle cx="0" cy="-6" r="5" fill="#34d399" />
            <rect x="-6" y="2" width="12" height="12" rx="3" fill="#34d399" opacity="0.85" />
          </g>

          {/* Animated Passenger 2 entering */}
          <g>
            <animateMotion dur="4.2s" begin="1.2s" repeatCount="indefinite" path="M 295 150 L 280 55" />
            <rect x="-14" y="-18" width="28" height="36" rx="6" fill="none" stroke="#60a5fa" strokeWidth="2" />
            <circle cx="0" cy="-6" r="5" fill="#60a5fa" />
            <rect x="-6" y="2" width="12" height="12" rx="3" fill="#60a5fa" opacity="0.85" />
          </g>
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-[#10b981]/30 bg-slate-900/90 px-3 py-1.5 text-xs">
          <Users className="h-4 w-4 text-[#10b981]" />
          <span className="font-mono-tech text-white">DOOR AI CAM • BUS #04</span>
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
          <div className="text-slate-400">Currently Onboard</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">34 / 40</div>
        </div>
      </div>
    </div>
  );
}

function AdasRoadVisual() {
  return (
    <div className="space-y-4">
      <div className="relative h-56 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f]">
        <svg viewBox="0 0 500 200" className="h-full w-full">
          {/* Horizon */}
          <line x1="0" y1="68" x2="500" y2="68" stroke="#1e293b" strokeWidth="1.5" />
          {/* 3D Road Lane Lines */}
          <line x1="215" y1="68" x2="70" y2="200" stroke="#1e63ff" strokeWidth="3" />
          <line x1="285" y1="68" x2="430" y2="200" stroke="#1e63ff" strokeWidth="3" />
          <line x1="250" y1="72" x2="250" y2="200" stroke="#38bdf8" strokeWidth="2" strokeDasharray="10 10">
            <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.7s" repeatCount="indefinite" />
          </line>

          {/* Detected Vehicle Ahead Bounding Box */}
          <g>
            <rect x="215" y="76" width="70" height="44" rx="5" fill="#1e63ff" fillOpacity="0.12" stroke="#10b981" strokeWidth="2">
              <animate attributeName="stroke" values="#10b981;#60a5fa;#10b981" dur="2.5s" repeatCount="indefinite" />
            </rect>
            <text x="250" y="70" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
              VEHICLE • 18.4m SAFE
            </text>
          </g>

          {/* Radar Wave Pulse */}
          <path d="M 205 160 Q 250 135 295 160" fill="none" stroke="#10b981" strokeWidth="2">
            <animate attributeName="opacity" values="0.2;0.95;0.2" dur="1.5s" repeatCount="indefinite" />
          </path>
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-[#1e63ff]/40 bg-slate-900/90 px-3 py-1.5 text-xs">
          <AlertTriangle className="h-4 w-4 text-[#60a5fa]" />
          <span className="font-mono-tech text-white">ADAS FORWARD VISION • ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Collision Guard</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">Armed</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Lane Assist</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">Centered</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Road Events</div>
          <div className="mt-1 font-mono-tech font-bold text-white">Auto-Saved</div>
        </div>
      </div>
    </div>
  );
}

function DriverMonitorVisual() {
  return (
    <div className="space-y-4">
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-[#07101f]">
        <div className="bg-tech-grid absolute inset-0 opacity-60" />
        {/* Animated 3D Facial/Eye Tracking Scanner */}
        <div className="relative flex items-center justify-center">
          <div className="h-36 w-36 animate-spin rounded-full border border-dashed border-[#1e63ff]/60" style={{ animationDuration: '12s' }} />
          <div className="absolute h-28 w-28 animate-ping rounded-full border border-[#10b981]/30" style={{ animationDuration: '3s' }} />
          <div className="absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#10b981]/70 bg-slate-900/90">
            <Eye className="h-8 w-8 text-[#34d399]" />
            <span className="mt-1 font-mono-tech text-[10px] font-bold text-white">98% ALERT</span>
          </div>
        </div>

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-sky-400/30 bg-slate-900/90 px-3 py-1.5 text-xs">
          <Scan className="h-4 w-4 text-sky-400" />
          <span className="font-mono-tech text-white">DRIVER SAFETY AI • CABIN</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Eyes & Fatigue</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">Normal</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Phone Usage</div>
          <div className="mt-1 font-mono-tech font-bold text-white">None</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Attention</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">On Road</div>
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
        {/* Animated Multi-Bus City GPS Map */}
        <svg viewBox="0 0 500 200" className="relative h-full w-full">
          {/* Route 1 */}
          <path d="M 35 160 Q 140 45 260 110 T 465 50" fill="none" stroke="#1e63ff" strokeWidth="3" strokeDasharray="7 5" />
          {/* Route 2 */}
          <path d="M 55 45 Q 190 155 330 70 T 455 155" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="7 5" />

          {/* Moving Bus 01 */}
          <g>
            <animateMotion dur="5.5s" repeatCount="indefinite" path="M 35 160 Q 140 45 260 110 T 465 50" />
            <circle r="11" fill="#1e63ff" opacity="0.3" />
            <circle r="5" fill="#60a5fa" />
            <text x="10" y="-8" fill="#ffffff" fontSize="9" fontFamily="monospace">BUS-01</text>
          </g>

          {/* Moving Bus 04 */}
          <g>
            <animateMotion dur="6.5s" repeatCount="indefinite" path="M 55 45 Q 190 155 330 70 T 455 155" />
            <circle r="11" fill="#10b981" opacity="0.3" />
            <circle r="5" fill="#34d399" />
            <text x="10" y="-8" fill="#ffffff" fontSize="9" fontFamily="monospace">BUS-04</text>
          </g>

          {/* Moving Bus 07 (reverse) */}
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
