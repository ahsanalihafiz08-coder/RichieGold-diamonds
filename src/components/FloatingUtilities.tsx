import React, { useEffect, useRef, useState } from 'react';
import { ChevronUp, Send, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { LOCALE_OPTIONS, LocaleOption } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const CountryFlag: React.FC<{ code: LocaleOption['countryCode'] }> = ({ code }) => {
  switch (code) {
    case 'AE':
      return (
        <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DDD0BE]" aria-hidden="true">
          <rect width="24" height="5.33" y="0" fill="#00732F" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#000000" />
          <rect width="6.5" height="16" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DDD0BE]" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="2.6" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.3" />
          <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DDD0BE]" aria-hidden="true">
          <rect width="24" height="16" fill="#B22234" />
          <rect width="24" height="2" y="2" fill="#FFFFFF" />
          <rect width="24" height="2" y="6" fill="#FFFFFF" />
          <rect width="24" height="2" y="10" fill="#FFFFFF" />
          <rect width="24" height="2" y="14" fill="#FFFFFF" />
          <rect width="10.5" height="8.5" fill="#3C3B6E" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DDD0BE]" aria-hidden="true">
          <rect width="24" height="16" fill="#003399" />
          <circle cx="12" cy="8" r="4.3" fill="none" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="0.9 1.4" />
        </svg>
      );
  }
};

const STARTER_PROMPTS_BY_LANG = {
  en: [
    'Natural vs Lab-Grown?',
    'Solitaire engagement rings',
    'Dubai boutique & hours',
  ],
  ar: [
    'الفرق بين الطبيعي والمخبري؟',
    'خواتم خطوبة سوليتير',
    'موقع بوتيك دبي وساعات العمل',
  ],
} as const;

function getWelcomeMessage(language: 'en' | 'ar'): ChatMessage {
  return {
    id: 'welcome',
    role: 'model',
    text:
      language === 'ar'
        ? `مرحباً بكم في ${SITE_CONFIG.brandName}. اسألني عن الألماس الطبيعي أو المخبري، تصاميم خواتم الخطوبة، الأسعار، أو الاستشارات الخاصة في دبي.`
        : `Welcome to ${SITE_CONFIG.brandName}. Ask me about our natural or lab-grown diamonds, engagement ring styles, pricing, or private Dubai consultations.`,
  };
}

export const FloatingUtilities: React.FC = () => {
  const { localeId, setLocaleId, language, tr } = useStore();
  const [localeOpen, setLocaleOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getWelcomeMessage(language)]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const localeRef = useRef<HTMLDivElement | null>(null);

  const selectedLocale =
    LOCALE_OPTIONS.find((opt) => opt.id === localeId) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [getWelcomeMessage(language)];
      }
      return prev;
    });
  }, [language]);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  useEffect(() => {
    if (!localeOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [localeOpen]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textOverride) setInput('');
    setChatError(null);
    setIsSending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);

    try {
      const apiHistory = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiHistory, language }),
        signal: controller.signal,
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            (language === 'ar'
              ? 'تعذر الاتصال بمستشار الذكاء الاصطناعي حالياً. يرجى المحاولة مرة أخرى.'
              : 'Unable to connect to the AI concierge right now. Please try again.')
        );
      }

      setMessages((prev) => [
        ...prev,
        { id: `m-${Date.now()}`, role: 'model', text: data.reply as string },
      ]);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setChatError(
          language === 'ar'
            ? 'انتهت مهلة الاستجابة. يرجى المحاولة مرة أخرى.'
            : 'The response took too long. Please try sending your message again.'
        );
      } else {
        const msg =
          err instanceof Error
            ? err.message
            : language === 'ar'
            ? 'تعذر الاتصال بمستشار الذكاء الاصطناعي حالياً.'
            : 'Unable to connect to the AI concierge right now.';
        setChatError(msg);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const starterPrompts = STARTER_PROMPTS_BY_LANG[language];

  return (
    <>
      {/* AI Concierge Chatbot Drawer */}
      {chatOpen && (
        <div
          className="fixed bottom-32 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[360px] max-h-[68vh] bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="false"
          aria-label="RichieGold&Diamonds AI Concierge"
        >
          {/* Chat Header */}
          <div className="bg-[#241914] text-[#FAF6F0] px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#382820] flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-[#EBE0D0]" />
              </span>
              <div className="min-w-0">
                <p className="font-serif text-base leading-tight truncate">
                  {SITE_CONFIG.brandName} AI
                </p>
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#DDD0BE] truncate">
                  {tr('Jewellery Concierge')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close AI Concierge"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#FAF6F0] hover:bg-[#382820] active:scale-95 transition-all shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAF6F0]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed rounded-2xl whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#241914] text-[#FAF6F0] rounded-br-sm'
                      : 'bg-[#F3ECE1] text-[#241914] border border-[#DDD0BE] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2 text-xs text-[#635143] bg-[#F3ECE1] border border-[#DDD0BE] rounded-2xl rounded-bl-sm">
                  {tr('Thinking…')}
                </div>
              </div>
            )}

            {chatError && (
              <div className="p-2.5 text-xs text-[#7D2E2E] bg-[#F6E8E8] border border-[#E2C2C2] rounded-xl">
                {chatError}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Prompts */}
          {messages.length <= 2 && (
            <div className="px-3.5 pb-2 flex flex-wrap gap-1.5 bg-[#FAF6F0]">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={isSending}
                  className="px-2.5 py-1 rounded-full bg-[#F3ECE1] border border-[#DDD0BE] text-[11px] text-[#241914] hover:border-[#241914] active:scale-95 transition-all whitespace-nowrap"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 bg-[#F3ECE1] border-t border-[#DDD0BE] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tr('Ask about rings, cuts, prices...')}
              aria-label="Message AI concierge"
              className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#DDD0BE] text-xs text-[#241914] placeholder:text-[#8B7765] focus:outline-none focus:border-[#241914]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#241914] text-[#FAF6F0] flex items-center justify-center hover:bg-[#382820] active:scale-95 disabled:opacity-45 transition-all shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Fixed Bottom-Left Language & Currency Selector with Flags */}
      <div ref={localeRef} className="fixed bottom-4 left-4 z-40">
        {localeOpen && (
          <div
            role="menu"
            aria-label="Select language and currency"
            className="absolute bottom-11 left-0 w-44 bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl shadow-lg p-1.5 space-y-0.5"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = opt.id === selectedLocale.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setLocaleId(opt.id);
                    setLocaleOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs transition-all text-left whitespace-nowrap ${
                    active
                      ? 'bg-[#241914] text-[#FAF6F0] font-medium'
                      : 'text-[#241914] hover:bg-[#EBE0D0] active:scale-[0.98]'
                  }`}
                >
                  <CountryFlag code={opt.countryCode} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setLocaleOpen((prev) => !prev)}
          aria-expanded={localeOpen}
          aria-haspopup="menu"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FAF6F0]/95 backdrop-blur-sm border border-[#DDD0BE] shadow-sm text-xs font-medium text-[#241914] hover:border-[#241914] active:scale-95 active:bg-[#EBE0D0] transition-all whitespace-nowrap"
        >
          {selectedLocale.id === 'en-aed' ? (
            <>
              <CountryFlag code="GB" />
              <CountryFlag code="AE" />
            </>
          ) : (
            <CountryFlag code={selectedLocale.countryCode} />
          )}
          <span>{selectedLocale.label}</span>
          <ChevronUp
            className={`w-3.5 h-3.5 text-[#635143] transition-transform duration-150 ${
              localeOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Fixed Bottom-Right Stack: Clean Icon-Only AI Chatbot Button above Green WhatsApp Icon */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label="Open AI Jewellery Concierge"
          title="AI Concierge"
          className="w-12 h-12 rounded-full bg-[#241914] text-[#FAF6F0] border border-[#382820] shadow-lg flex items-center justify-center hover:bg-[#382820] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#241914] focus-visible:ring-offset-2"
        >
          <Sparkles className="w-5 h-5 text-[#EBE0D0]" />
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RichieGold&Diamonds on WhatsApp (+971 50 109 3943)"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:bg-[#1EBE5D] active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>
    </>
  );
};
