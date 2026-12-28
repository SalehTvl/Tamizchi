import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, MessageSquare, Phone, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark } from './ui/Primitives';

interface ChatMsg {
  id: string;
  sender: 'concierge' | 'user';
  text: string;
}

export function SupportChatDrawer() {
  const { lang, chatOpen, setChatOpen } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'm1',
      sender: 'concierge',
      text:
        lang === 'fa'
          ? 'خوش آمدید. کارشناس پذیرش تمیزچی پاسخگوی شماست؛ درباره تعرفه، جنس پارچه، زمان خشک شدن یا پیگیری اعزام بپرسید.'
          : 'Welcome to TamizChi Concierge. Ask us about fabric safety, upfront rates, drying time, or dispatch tracking.',
    },
  ]);

  const quickReplies =
    lang === 'fa'
      ? ['تعرفه مبل ۷ نفره', 'زمان خشک شدن', 'ضمانت ۴۸ ساعته', 'پوشش مناطق کرج']
      : ['7-seater sofa rate', 'Drying duration', '48h warranty', 'Karaj coverage'];

  const getAutoReply = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes('مبل') || t.includes('تعرفه') || t.includes('sofa') || t.includes('rate')) {
      return lang === 'fa'
        ? 'شستشوی مبل ۷ نفره به ازای هر نشیمن ۱۴۰٬۰۰۰ تومان (جمعاً ۹۸۰٬۰۰۰ تومان) است. هیچ پیش‌پرداختی دریافت نمی‌شود و تسویه پس از رضایت شماست.'
        : 'Sofa extraction is 140,000 Toman per seat (980,000 Toman for a 7-seater). Zero upfront payment — settle only after inspection.';
    }
    if (t.includes('خشک') || t.includes('dry')) {
      return lang === 'fa'
        ? 'با مکش صنعتی سه مرحله‌ای بیش از ۹۰٪ رطوبت تخلیه شده و مبلمان بین ۴ تا ۸ ساعت خشک می‌شود. امکان افزودن فن خشک‌کن سریع نیز وجود دارد.'
        : 'Three-stage vacuum extraction removes over 90% of moisture so upholstery dries within 4–8 hours.';
    }
    if (t.includes('ضمانت') || t.includes('warranty')) {
      return lang === 'fa'
        ? 'تمامی سفارش‌ها تا ۴۸ ساعت پس از خشک شدن دارای ضمانت کتبی شستشوی مجدد رایگان هستند.'
        : 'Every booking carries a written 48-hour free re-clean warranty once dry.';
    }
    if (t.includes('کرج') || t.includes('karaj')) {
      return lang === 'fa'
        ? 'تیم‌های مقیم ما در عظیمیه، مهرشهر، گوهردشت، جهانشهر و فردیس بدون هزینه اضافه برون‌شهری فعال‌اند.'
        : 'Our resident Karaj specialists cover Azimieh, Mehrshahr, Gohardasht & Jahanshahr with zero inter-city surcharge.';
    }
    return lang === 'fa'
      ? 'درخواست شما ثبت شد. خط مستقیم کارشناسی ۰۹۱۲۷۹۵۳۲۵۱ پاسخگوی فوری شماست یا از بخش پشتیبانی تیکت رسمی ثبت فرمایید.'
      : 'Noted. Call our direct desk at 09127953251 or file a formal request on the Support page.';
  };

  const sendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `c-${Date.now() + 1}`, sender: 'concierge', text: getAutoReply(trimmed) },
    ]);
    setInput('');
  };

  const SendArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label={lang === 'fa' ? 'پذیرش و گفتگوی آنلاین' : 'Open Concierge Chat'}
          className="fixed bottom-5 end-5 z-40 inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--foreground)] whitespace-nowrap leading-none shadow-lg transition hover:border-[var(--primary)] cursor-pointer"
        >
          <span className="size-2 rounded-full bg-[var(--primary)]" />
          <MessageSquare className="size-3.5 text-[var(--primary)]" />
          <span className="btn-label">{lang === 'fa' ? 'مشاوره آنلاین' : 'Concierge'}</span>
        </button>
      )}

      {chatOpen && (
        <div className="fixed bottom-5 end-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl paper-elevated">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--primary)] px-4 py-3.5 text-[var(--primary-foreground)]">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-6" />
              <div>
                <div className="text-xs font-bold">
                  {lang === 'fa' ? 'میز پذیرش و مشاوره تمیزچی' : 'TamizChi Concierge Desk'}
                </div>
                <div className="text-[11px] opacity-80">
                  {lang === 'fa' ? 'پاسخگویی شبانه‌روزی تهران و کرج' : '24/7 Tehran & Karaj Dispatch'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close"
              className="inline-flex size-7 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex max-h-72 flex-col gap-2.5 overflow-y-auto bg-[var(--background)] p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 ${
                  m.sender === 'user'
                    ? 'self-end bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : 'self-start border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--card)] px-3 py-2.5">
            {quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendText(q)}
                className="inline-flex h-7 items-center rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 text-[11px] whitespace-nowrap leading-none text-[var(--muted-foreground)] transition hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <span className="btn-label">{q}</span>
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
              placeholder={lang === 'fa' ? 'پرسش خود را بنویسید...' : 'Write your question...'}
              className="h-9 flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
            >
              <SendArrow className="size-4" />
            </button>
          </form>

          <a
            href="tel:+989127953251"
            className="flex h-8 items-center justify-center gap-1.5 border-t border-[var(--border)] bg-[var(--muted)] text-[11px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <Phone className="size-3" />
            <span className="tabular-nums" dir="ltr">0912 795 3251</span>
          </a>
        </div>
      )}
    </>
  );
}
