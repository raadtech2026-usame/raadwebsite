import React, { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '';

export function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(t.contact.interests[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(t.contact.interests[0]);
  }, [t]);

  const buildSummaryText = () => {
    return [
      `RAAD Platform Inquiry`,
      `Name: ${name || '-'}`,
      `School/Fleet: ${school || '-'}`,
      `Phone: ${phone || '-'}`,
      `Interest: ${interest}`,
      `Message: ${message || '-'}`,
    ].join('\n');
  };

  const handleWhatsapp = () => {
    const url = `https://wa.me/252617647621?text=${encodeURIComponent(buildSummaryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`RAAD Demo Request — ${school || name || 'New Inquiry'}`);
    const body = encodeURIComponent(buildSummaryText());
    window.location.href = `mailto:info@raadsystems.tech?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (CONTACT_ENDPOINT) {
      try {
        await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, school, phone, interest, message, source: 'website-form' }),
        });
      } catch {
        // Confirmation still lets user send via WhatsApp/Email
      }
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3.5 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#34d399]">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.contact.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur-xl sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-white">{t.contact.infoTitle}</h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e63ff]/15 text-[#60a5fa]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.contact.locationLabel}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    {t.contact.locationValue}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10b981]/15 text-[#34d399]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.contact.phonesLabel}
                  </div>
                  <div className="mt-1 flex flex-col gap-1 font-mono-tech text-sm font-semibold text-white">
                    <a href="tel:+252617647621" className="hover:text-[#60a5fa]">
                      +252 61 764 7621
                    </a>
                    <a href="tel:+252614939401" className="hover:text-[#60a5fa]">
                      +252 61 493 9401
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href="mailto:info@raadsystems.tech"
                    className="mt-0.5 block font-mono-tech text-sm font-semibold text-white hover:text-[#60a5fa]"
                  >
                    info@raadsystems.tech
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.contact.hoursLabel}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    {t.contact.hoursValue}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-800 pt-6">
              <a
                href="https://wa.me/252617647621"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10b981] px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#059669]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 1</span>
              </a>
              <a
                href="https://wa.me/252614939401"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10b981]/40 bg-[#10b981]/10 px-4 py-3 text-sm font-bold text-[#34d399] transition hover:bg-[#10b981]/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 2</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur-xl sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">{t.contact.formTitle}</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.contact.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.contact.schoolLabel}
                </label>
                <input
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder={t.contact.schoolPlaceholder}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.contact.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.contact.phonePlaceholder}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.contact.interestLabel}
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1e63ff]"
                >
                  {t.contact.interests.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                {t.contact.messageLabel}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
              />
            </div>

            {submitted && (
              <div className="mt-4 rounded-xl border border-[#10b981]/40 bg-[#10b981]/10 p-3 text-xs font-medium text-[#34d399]">
                {t.contact.sentSuccess}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleWhatsapp}
                className="inline-flex items-center gap-2 rounded-xl bg-[#10b981] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#059669]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.sendWhatsapp}</span>
              </button>

              <button
                type="button"
                onClick={handleEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
              >
                <Mail className="h-4 w-4 text-[#60a5fa]" />
                <span>{t.contact.sendEmail}</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1e63ff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1551dc]"
              >
                <Send className="h-4 w-4" />
                <span>{t.contact.submitOnline}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
