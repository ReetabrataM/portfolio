import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, Mail, Send, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const INTENTS = [
  'Internship / Role',
  'Freelance Build',
  'Hackathon Team',
  'Just Saying Hi',
];

export function ContactDispatch() {
  const [intent, setIntent] = useState(INTENTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'fallback'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setErrorMsg('');

    if (isEmailJsConfigured && serviceId && templateId && publicKey) {
      setStatus('sending');
      try {
        emailjs.init({ publicKey });
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: name.trim(),
            email: email.trim(),
            title: `[${intent}] Dispatch from ${name.trim()}`,
            from_name: name.trim(),
            from_email: email.trim(),
            reply_to: email.trim(),
            intent,
            subject: `[${intent}] Dispatch from ${name.trim()}`,
            message: message.trim(),
            to_name: PROFILE.name,
            to_email: PROFILE.email,
          },
          { publicKey },
        );
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
        return;
      } catch (err: unknown) {
        const emailErr = err as { text?: string; status?: number; message?: string };
        const msg =
          emailErr?.text ||
          emailErr?.message ||
          (emailErr?.status ? `HTTP ${emailErr.status}` : 'EmailJS request failed');
        setErrorMsg(msg);
        setStatus('error');
        return;
      }
    }

    const subject = encodeURIComponent(`[${intent}] Dispatch from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${intent}\n\n${message}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('fallback');
  };

  return (
    <div className="rounded-[2rem] border border-[#322c2c] bg-[#221e1e] p-6 sm:p-8 md:p-10 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#322c2c]">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9e9191]">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Direct Dispatch · {isEmailJsConfigured ? 'EmailJS Connected' : 'Mailto / EmailJS Ready'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1 text-[#e8e4e0]">
            Drop a Postcard in My Inbox
          </h3>
        </div>

        {/* Postal Stamp */}
        <div className="px-3.5 py-2 rounded-xl border border-dashed border-[#4b4242] text-right">
          <div className="text-[10px] uppercase tracking-[0.18em] text-[#9e9191]">
            Air Mail · CCU
          </div>
          <div className="text-xs font-semibold text-[#e8e4e0]">
            Kolkata, IN
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Intent Selector Pills */}
        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9191] mb-2.5">
            01 · What are we building?
          </label>
          <div className="flex flex-wrap gap-2">
            {INTENTS.map((item) => {
              const active = intent === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setIntent(item)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#e8e4e0] text-[#1a1818] border-[#e8e4e0]'
                      : 'bg-[#1a1818] text-[#c7bdbd] border-[#363030] hover:border-[#6e6363]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="dispatch-name"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9191] mb-2"
            >
              02 · Your Name
            </label>
            <input
              id="dispatch-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ada Lovelace"
              className="w-full rounded-xl border border-[#363030] bg-[#171414] px-4 py-3 text-sm text-[#e8e4e0] placeholder:text-[#6e6363] focus:outline-none focus:border-[#e8e4e0]"
            />
          </div>

          <div>
            <label
              htmlFor="dispatch-email"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9191] mb-2"
            >
              03 · Reply Email
            </label>
            <input
              id="dispatch-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-[#363030] bg-[#171414] px-4 py-3 text-sm text-[#e8e4e0] placeholder:text-[#6e6363] focus:outline-none focus:border-[#e8e4e0]"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="dispatch-message"
            className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9191] mb-2"
          >
            04 · Your Note
          </label>
          <textarea
            id="dispatch-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about the role, project, or hackathon idea..."
            className="w-full rounded-xl border border-[#363030] bg-[#171414] px-4 py-3 text-sm text-[#e8e4e0] placeholder:text-[#6e6363] focus:outline-none focus:border-[#e8e4e0] resize-none"
          />
        </div>

        {/* Submit Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#e8e4e0] text-[#1a1818] cursor-pointer transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === 'sending' ? (
              <>Dispatching...</>
            ) : status === 'sent' ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" /> Dispatch Sent!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Send Dispatch
              </>
            )}
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-xs text-[#9e9191] hover:text-[#e8e4e0] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" /> Or open mail app directly{' '}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {status === 'sent' && (
          <p className="text-xs text-emerald-400">
            Message delivered via EmailJS! I’ll get back to you soon.
          </p>
        )}
        {status === 'error' && (
          <p className="text-xs text-rose-400">
            EmailJS could not send ({errorMsg}). Check your Service ID, Template ID, and Public Key in `.env`, or use the mail app link above.
          </p>
        )}
        {status === 'fallback' && (
          <p className="text-xs text-amber-300/90">
            EmailJS keys are not set in `.env` yet, so your default mail app was opened with this dispatch pre-filled.
          </p>
        )}
      </form>
    </div>
  );
}
