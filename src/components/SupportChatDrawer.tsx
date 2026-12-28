import { useState } from 'react';
import { MessageCircle, Send, X, Sparkles, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChatMsg {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export function SupportChatDrawer() {
  const { lang, chatOpen, setChatOpen } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'm1',
      sender: 'bot',
      text:
        lang === 'fa'
          ? 'سلام! به پشتیبانی آنلاین تمیزچی خوش آمدید. درباره تعرفه، زمان خشک شدن، مناطق تحت پوشش یا پیگیری سفارش چطور می‌توانم کمکتان کنم؟'
          : 'Hello! Welcome to TamizChi live support. Ask us about pricing, drying time, coverage areas, or order tracking.',
    },
  ]);

  const quickReplies =
    lang === 'fa'
      ? [
          'قیمت مبل ۷ نفره چقدر است؟',
          'مدت خشک شدن چقدر طول می‌کشد؟',
          'ضمانت ۴۸ ساعته چطور کار می‌کند؟',
          'آیا در کرج هم اعزام دارید؟',
        ]
      : [
          'How much is a 7-seater sofa?',
          'How long does drying take?',
          'How does the 48h warranty work?',
          'Do you cover Karaj?',
        ];

  const getAutoReply = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes('مبل') || t.includes('قیمت') || t.includes('sofa') || t.includes('much')) {
      return lang === 'fa'
        ? 'تعرفه مبل ۷ نفره هر نشیمن ۱۴۰٬۰۰۰ تومان (جمعاً ۹۸۰٬۰۰۰ تومان) است. پرداخت هم پس از اتمام کار و رضایت کامل شما انجام می‌شود. از صفحه «رزرو آنلاین» می‌توانید دقیق‌ترین محاسبه را ببینید.'
        : 'Sofa cleaning is 140,000 Toman per seat (980,000 Toman for a 7-seater). You pay only after full satisfaction.';
    }
    if (t.includes('خشک') || t.includes('dry')) {
      return lang === 'fa'
        ? 'به دلیل مکش صنعتی دستگاه، مبلمان و خوشخواب ظرف ۴ تا ۸ ساعت کاملاً خشک می‌شوند. در صورت عجله، گزینه «فن خشک‌کن سریع» زمان را نصف می‌کند.'
        : 'Thanks to industrial extraction, fabrics dry in 4–8 hours. Adding warm-air blowers cuts drying time in half.';
    }
    if (t.includes('ضمانت') || t.includes('warranty')) {
      return lang === 'fa'
        ? 'تمام سفارش‌های تمیزچی دارای ضمانت ۴۸ ساعته هستند؛ اگر بعد از خشک شدن لکه‌ای دوباره ظاهر شود، تیم ما کاملاً رایگان برای شستشوی مجدد می‌آید.'
        : 'Every booking includes a 48-hour free re-clean warranty if any stain resurfaces after drying.';
    }
    if (t.includes('کرج') || t.includes('karaj')) {
      return lang === 'fa'
        ? 'بله! ما در تمام مناطق کرج (گوهردشت، عظیمیه، مهرشهر، جهانشهر، فردیس و گلشهر) تیم مقیم داریم و هیچ هزینه اضافه برون‌شهری دریافت نمی‌شود.'
        : 'Yes! We have resident teams across all Karaj districts (Azimieh, Mehrshahr, Gohardasht, etc.) with zero inter-city surcharge.';
    }
    return lang === 'fa'
      ? 'پیام شما دریافت شد. کارشناس پشتیبانی تمیزچی (۰۹۱۲۷۹۵۳۲۵۱) ظرف ۲ دقیقه پاسخ می‌دهد یا می‌توانید مستقیم از بخش «پشتیبانی» تیکت رسمی ثبت کنید.'
      : 'Message received! A TamizChi specialist (09127953251) will reply within 2 minutes, or you can open a formal ticket in Support.';
  };

  const sendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const botMsg: ChatMsg = { id: `b-${Date.now() + 1}`, sender: 'bot', text: getAutoReply(trimmed) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label={lang === 'fa' ? 'گفتگوی آنلاین با پشتیبانی' : 'Open live support chat'}
          className="fixed bottom-5 end-5 z-40 flex items-center gap-2.5 rounded-full bg-[var(--primary)] px-4 py-3 text-sm font-medium text-[var(--primary-foreground)] shadow-lg transition hover:bg-[var(--primary-hover)] cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">{lang === 'fa' ? 'پشتیبانی آنلاین' : 'Live Support'}</span>
        </button>
      )}

      {chatOpen && (
        <div className="fixed bottom-5 end-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl glass-nav border border-[var(--border)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--primary)] px-4 py-3 text-[var(--primary-foreground)]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">
                  {lang === 'fa' ? 'پشتیبانی زنده تمیزچی' : 'TamizChi Live Support'}
                </div>
                <div className="text-[11px] opacity-85">
                  {lang === 'fa' ? 'پاسخگویی ۲۴ ساعته • میانگین ۲ دقیقه' : '24/7 Dispatch • Avg 2 min reply'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-full p-1.5 hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex max-h-80 flex-col gap-3 overflow-y-auto bg-[var(--card)] p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 ${
                  m.sender === 'user'
                    ? 'self-end bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : 'self-start bg-[var(--muted)] text-[var(--foreground)]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--background)] px-3 py-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendText(q)}
                className="rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)] transition hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendText(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--card)] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'fa' ? 'پیام خود را بنویسید...' : 'Type your question...'}
              className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          <a
            href="tel:+989127953251"
            className="flex items-center justify-center gap-1.5 border-t border-[var(--border)] bg-[var(--muted)] py-2 text-[11px] font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span className="tabular-nums">09127953251</span>
          </a>
        </div>
      )}
    </>
  );
}
