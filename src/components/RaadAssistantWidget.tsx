import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, CheckCircle2, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export function RaadAssistantWidget() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showLeadForm, setShowLeadForm] = useState(false);

  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState<'none' | 'api' | 'local'>('none');

  // Cycle attention-grabbing mini prompts every 3.5s when closed
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromptIdx((i) => (i + 1) % t.assistant.prompts.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [t.assistant.prompts.length]);

  // Reset welcome message cleanly when language switches
  useEffect(() => {
    setMessages([{ id: 'welcome', sender: 'bot', text: t.assistant.welcomeMessage }]);
    setSendResult('none');
  }, [lang, t.assistant.welcomeMessage]);

  const handleFaqClick = (question: string, answer: string) => {
    const stamp = `${Date.now()}-${Math.random()}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: question },
      { id: `b-${stamp}`, sender: 'bot', text: answer },
    ]);
  };

  const buildWhatsappPayload = () => {
    const summary = [
      'RAAD Smart Assistant Inquiry',
      `Name: ${name || '-'}`,
      `School/Company: ${org || '-'}`,
      `Phone: ${phone || '-'}`,
      `Message: ${note || '-'}`,
    ].join('\n');
    return `https://wa.me/252617647621?text=${encodeURIComponent(summary)}`;
  };

  const handleSendToSystem = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    let sentToApi = false;

    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            organization: org,
            phone,
            message: note,
            language: lang,
            source: 'raad-ai-widget',
          }),
        });
        if (res.ok) sentToApi = true;
      } catch {
        sentToApi = false;
      }
    }

    setSending(false);
    setSendResult(sentToApi ? 'api' : 'local');
    setMessages((prev) => [
      ...prev,
      {
        id: `lead-${Date.now()}`,
        sender: 'bot',
        text: sentToApi ? t.assistant.submittedNotice : t.assistant.submittedLocalNotice,
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Interactive AI + WhatsApp Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="flex max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-slate-700/90 bg-[#09101f]/95 shadow-2xl shadow-[#1e63ff]/25 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-gradient-to-r from-[#1e63ff]/25 to-[#10b981]/20 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e63ff] text-white shadow-md">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#09101f] bg-[#10b981]" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    {t.assistant.headerTitle}
                  </div>
                  <div className="text-[11px] text-[#34d399]">{t.assistant.headerStatus}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                aria-label="Close Assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs sm:text-[13px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.sender === 'user'
                        ? 'rounded-br-sm bg-[#1e63ff] text-white'
                        : 'rounded-bl-sm border border-slate-800 bg-slate-900/90 text-slate-200'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Pre-built Clickable Questions */}
              <div className="pt-1">
                <div className="mb-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.assistant.quickQuestionsTitle}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {t.assistant.faqs.map((faq) => (
                    <button
                      key={faq.id}
                      type="button"
                      onClick={() => handleFaqClick(faq.question, faq.answer)}
                      className="rounded-xl border border-[#1e63ff]/35 bg-[#1e63ff]/10 px-3 py-1.5 text-left text-xs font-medium text-[#93c5fd] transition hover:border-[#1e63ff] hover:bg-[#1e63ff]/20 hover:text-white"
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lead Submission Form inside Agent */}
              {!showLeadForm ? (
                <div className="mt-3 rounded-2xl border border-[#10b981]/30 bg-[#10b981]/10 p-3.5">
                  <div className="text-xs font-bold text-white">{t.assistant.contactPromptTitle}</div>
                  <p className="mt-1 text-[11px] text-slate-300">{t.assistant.contactPromptDesc}</p>
                  <button
                    type="button"
                    onClick={() => setShowLeadForm(true)}
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10b981] px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#059669]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.assistant.openFormBtn}</span>
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSendToSystem}
                  className="mt-3 space-y-2.5 rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">
                      {t.assistant.contactPromptTitle}
                    </span>
                    {sendResult !== 'none' && <CheckCircle2 className="h-4 w-4 text-[#10b981]" />}
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.assistant.namePlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                  />
                  <input
                    type="text"
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={t.assistant.orgPlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.assistant.phonePlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                  />
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.assistant.notePlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#1e63ff]"
                  />
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1e63ff] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#1551dc] disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{t.assistant.submitToSystem}</span>
                    </button>
                    <a
                      href={buildWhatsappPayload()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#10b981] px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#059669]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t.assistant.sendWhatsappBtn}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cycling Floating Speech Bubble + Glowing Launcher Button */}
      <div className="flex items-center gap-3">
        {!open && (
          <AnimatePresence mode="wait">
            <motion.button
              key={`${lang}-${promptIdx}`}
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -6, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 rounded-full border border-[#10b981]/40 bg-slate-900/95 px-4 py-2 text-xs font-bold text-white shadow-xl shadow-black/40 backdrop-blur-xl transition hover:border-[#10b981]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#34d399]" />
              <span>{t.assistant.prompts[promptIdx]}</span>
            </motion.button>
          </AnimatePresence>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open RAAD AI & WhatsApp Assistant"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#1e63ff] text-white shadow-2xl shadow-[#10b981]/35 transition hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#10b981]/30" style={{ animationDuration: '2.6s' }} />
          {open ? (
            <X className="relative h-6 w-6" />
          ) : (
            <MessageCircle className="relative h-6 w-6 transition-transform group-hover:rotate-6" />
          )}
        </button>
      </div>
    </div>
  );
}
