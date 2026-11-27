import { useState } from 'react';
import { ExternalLink, Globe, Menu, X } from 'lucide-react';
import logoRaad from '../assets/logo-raad.png';
import { useLanguage } from '../i18n/LanguageContext';

const APP_URL = import.meta.env.VITE_APP_URL || 'https://app.raadsystems.tech';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#platform', label: t.nav.platform },
    { href: '#showcase', label: t.nav.showcase },
    { href: '#apps', label: t.nav.apps },
    { href: '#erp', label: t.nav.erp },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070b14]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1e63ff]/30 bg-slate-900/90 p-1.5 shadow-lg shadow-[#1e63ff]/15 transition group-hover:scale-105">
            <img src={logoRaad} alt="RAAD Logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-bold tracking-tight text-white">RAAD</span>
              <span className="rounded-md bg-[#1e63ff]/15 px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#60a5fa]">
                PLATFORM
              </span>
            </div>
            <p className="text-[11px] text-slate-400">raadsystems.tech</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-xl border border-slate-800 bg-slate-900/90 p-1"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => setLang('so')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                lang === 'so'
                  ? 'bg-[#1e63ff] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SO
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                lang === 'en'
                  ? 'bg-[#1e63ff] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 hover:text-white"
          >
            <span>{t.nav.login}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center rounded-xl bg-[#1e63ff] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#1e63ff]/30 transition hover:bg-[#1551dc]"
          >
            {t.nav.demo}
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'so' ? 'en' : 'so')}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-200"
          >
            {lang === 'so' ? 'EN' : 'SO'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#070b14]/95 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-800 pt-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white"
              >
                <span>{t.nav.login}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-[#1e63ff] px-3 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.demo}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
