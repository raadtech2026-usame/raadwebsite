import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Camera, Check, CreditCard, MapPin, Radio, Smartphone, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Showcase3DSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<'gps' | 'video' | 'apps' | 'erp'>('gps');
  const activeTab = t.showcase3d.tabs.find((tab) => tab.id === activeId) ?? t.showcase3d.tabs[0];

  return (
    <section id="showcase" className="relative border-y border-slate-800/70 bg-slate-950/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#34d399]">
            {t.showcase3d.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.showcase3d.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.showcase3d.subtitle}</p>
        </div>

        {/* Interactive Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {t.showcase3d.tabs.map((tab) => {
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
          {/* Left Details */}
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

          {/* Right 3D Tilted Mockup Console */}
          <div className="perspective-1200 lg:col-span-7">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, rotateY: -14, rotateX: 8, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: -5, rotateX: 4, scale: 1 }}
              whileHover={{ rotateY: 0, rotateX: 0, scale: 1.01 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="preserve-3d relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1220] shadow-2xl shadow-[#1e63ff]/20"
            >
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono-tech text-xs text-slate-400">
                    app.raadsystems.tech/{activeTab.id}
                  </span>
                </div>
                <span className="rounded bg-[#10b981]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#34d399]">
                  LIVE SYNC
                </span>
              </div>

              {/* Screen Body */}
              <div className="min-h-[340px] p-5 sm:p-6">
                {activeTab.id === 'gps' && <GpsPreview />}
                {activeTab.id === 'video' && <VideoPreview />}
                {activeTab.id === 'apps' && <AppsPreview />}
                {activeTab.id === 'erp' && <ErpPreview />}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GpsPreview() {
  return (
    <div className="space-y-4">
      <div className="relative h-56 overflow-hidden rounded-xl border border-slate-800 bg-[#07101f]">
        <div className="bg-tech-grid absolute inset-0 opacity-70" />
        {/* Animated route path */}
        <svg viewBox="0 0 500 200" className="relative h-full w-full">
          <path
            d="M 40 155 Q 140 40 250 105 T 455 55"
            fill="none"
            stroke="#1e63ff"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <circle cx="40" cy="155" r="7" fill="#10b981" />
          <circle cx="250" cy="105" r="7" fill="#60a5fa" />
          <circle cx="455" cy="55" r="8" fill="#f59e0b" />
          {/* Animated moving bus dot */}
          <circle r="10" fill="#10b981" opacity="0.35">
            <animateMotion dur="5s" repeatCount="indefinite" path="M 40 155 Q 140 40 250 105 T 455 55" />
          </circle>
          <circle r="5" fill="#10b981">
            <animateMotion dur="5s" repeatCount="indefinite" path="M 40 155 Q 140 40 250 105 T 455 55" />
          </circle>
        </svg>

        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs">
          <Bus className="h-4 w-4 text-[#10b981]" />
          <span className="font-mono-tech text-white">BUS-04 • 38 km/h • Route KM4</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Device ID</div>
          <div className="mt-1 font-mono-tech font-bold text-white">JT808-91042</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Geofence</div>
          <div className="mt-1 font-mono-tech font-bold text-[#34d399]">On Route</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-slate-400">Next Stop</div>
          <div className="mt-1 font-mono-tech font-bold text-[#60a5fa]">2 min ETA</div>
        </div>
      </div>
    </div>
  );
}

function VideoPreview() {
  const channels = ['CH1 • Front Road', 'CH2 • Cabin Front', 'CH3 • Door Entry', 'CH4 • Cabin Rear'];
  return (
    <div className="grid grid-cols-2 gap-3">
      {channels.map((ch, idx) => (
        <div
          key={ch}
          className="relative flex h-32 flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 to-[#060c18] p-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] font-semibold text-slate-200">{ch}</span>
            <span className="flex items-center gap-1 font-mono-tech text-[10px] text-rose-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
              REC
            </span>
          </div>
          <div className="flex items-center justify-center opacity-30">
            <Camera className="h-9 w-9 text-[#60a5fa]" />
          </div>
          <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
            <span>JT1078 • 1080p</span>
            <span>{idx === 0 ? '42 kbps' : '38 kbps'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function AppsPreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-[#1e63ff]/40 bg-slate-900/85 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[11px] font-semibold text-[#60a5fa]">PARENT APP</span>
          <Smartphone className="h-4 w-4 text-[#60a5fa]" />
        </div>
        <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#34d399]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Bus #04 is 3 mins away</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">Student: Amina Hassan • Status: Boarded 06:45</p>
        </div>
      </div>

      <div className="rounded-xl border border-[#10b981]/40 bg-slate-900/85 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[11px] font-semibold text-[#34d399]">DRIVER APP</span>
          <Users className="h-4 w-4 text-[#34d399]" />
        </div>
        <div className="mt-3 space-y-2">
          {['Hodan Stop — 6/6', 'KM4 Stop — 5/5', 'Taleex Stop — Next'].map((stop, i) => (
            <div key={stop} className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2 text-xs">
              <span className="text-slate-200">{stop}</span>
              {i < 2 && <Check className="h-3.5 w-3.5 text-[#10b981]" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErpPreview() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
          <div className="text-[11px] text-slate-400">Invoices Paid</div>
          <div className="mt-1 font-mono-tech text-lg font-bold text-[#34d399]">$48,250</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
          <div className="text-[11px] text-slate-400">Outstanding</div>
          <div className="mt-1 font-mono-tech text-lg font-bold text-amber-400">$2,740</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
          <div className="text-[11px] text-slate-400">Active Students</div>
          <div className="mt-1 font-mono-tech text-lg font-bold text-[#60a5fa]">1,240</div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-300">
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-4 w-4 text-purple-400" />
            Recent Student Invoices
          </span>
          <span className="font-mono-tech text-[10px] text-slate-400">ROUND_HALF_UP</span>
        </div>
        <div className="space-y-1.5 text-xs">
          {[
            ['INV-2026-0412', 'Grade 8 • Bus #04', '$65.00', 'PAID'],
            ['INV-2026-0413', 'Grade 5 • Bus #02', '$40.00', 'PARTIAL'],
            ['INV-2026-0414', 'Grade 10 • Bus #07', '$65.00', 'PAID'],
          ].map(([id, cls, amt, status]) => (
            <div key={id} className="flex items-center justify-between rounded-lg bg-slate-950/90 px-3 py-2">
              <span className="font-mono-tech text-slate-300">{id}</span>
              <span className="hidden text-slate-400 sm:inline">{cls}</span>
              <span className="font-mono-tech font-semibold text-white">{amt}</span>
              <span
                className={`rounded px-2 py-0.5 font-mono-tech text-[10px] font-bold ${
                  status === 'PAID'
                    ? 'bg-[#10b981]/15 text-[#34d399]'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
