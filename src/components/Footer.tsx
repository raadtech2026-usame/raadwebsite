import { ExternalLink, MessageCircle } from 'lucide-react';
import logoRaad from '../assets/logo-raad.png';
import { useLanguage } from '../i18n/LanguageContext';

const APP_URL = import.meta.env.VITE_APP_URL || 'https://app.raadsystems.tech';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-slate-800/80 bg-[#050811] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <img src={logoRaad} alt="RAAD" className="h-9 w-9 object-contain" />
                <div>
                  <div className="font-display text-lg font-bold text-white">RAAD Platform</div>
                  <div className="text-xs text-slate-400">raadsystems.tech</div>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-white">{t.footer.platformTitle}</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li><a href="#platform" className="hover:text-white">{t.nav.platform}</a></li>
                <li><a href="#showcase" className="hover:text-white">{t.nav.showcase}</a></li>
                <li><a href="#apps" className="hover:text-white">{t.nav.apps}</a></li>
                <li><a href="#erp" className="hover:text-white">{t.nav.erp}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-white">{t.footer.companyTitle}</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>Mogadishu, Somalia</li>
                <li><a href="tel:+252617647621" className="hover:text-white">+252 61 764 7621</a></li>
                <li><a href="tel:+252614939401" className="hover:text-white">+252 61 493 9401</a></li>
                <li><a href="mailto:info@raadsystems.tech" className="hover:text-white">info@raadsystems.tech</a></li>
                <li className="pt-1">
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#60a5fa] hover:underline"
                  >
                    <span>{t.nav.login}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <span>© {year} RAAD Systems. {t.footer.rights}</span>
            <span>{t.footer.builtFor}</span>
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Support */}
      <a
        href="https://wa.me/252617647621"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#10b981] text-slate-950 shadow-xl shadow-[#10b981]/30 transition hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
