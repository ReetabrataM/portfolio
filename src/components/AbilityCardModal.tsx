import { X, Code2, Cpu, BookOpen, Trophy } from 'lucide-react';
import { ABILITY_CARD, PROFILE } from '../data/portfolio';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Ability Card"
    >
      <div
        className="relative w-full max-w-2xl rounded-[2rem] border p-6 md:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--hairline)',
          color: 'var(--fg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ability card"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors hover:opacity-80"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline)',
          }}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-4 mb-6 pr-10">
          <img
            src="/portrait.jpg"
            alt={PROFILE.name}
            className="w-14 h-14 rounded-2xl object-cover object-top border"
            style={{ borderColor: 'var(--hairline)' }}
          />
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em]"
              style={{ color: 'var(--muted)' }}
            >
              Engineering Ability Card
            </p>
            <h3 className="text-2xl font-semibold tracking-tight">{PROFILE.name}</h3>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-7">
          <div
            className="rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
          >
            <div className="text-xl font-semibold tabular-nums">500+</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              LeetCode (1550 max)
            </div>
          </div>
          <div
            className="rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
          >
            <div className="text-xl font-semibold">Pupil</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Codeforces (@ReetabrataM)
            </div>
          </div>
          <div
            className="rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
          >
            <div className="text-xl font-semibold tabular-nums">#1312</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              IICPC Quantfest’26
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--muted)' }}>
              <Code2 className="w-3.5 h-3.5" /> Languages
            </div>
            <div className="flex flex-wrap gap-2">
              {ABILITY_CARD.languages.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--muted)' }}>
              <Cpu className="w-3.5 h-3.5" /> Frameworks & Systems
            </div>
            <div className="flex flex-wrap gap-2">
              {ABILITY_CARD.frameworks.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--muted)' }}>
              <Trophy className="w-3.5 h-3.5" /> AI & Data
            </div>
            <div className="flex flex-wrap gap-2">
              {ABILITY_CARD.aiAndData.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ backgroundColor: 'var(--card)', borderColor: 'var(--hairline)' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--muted)' }}>
              <BookOpen className="w-3.5 h-3.5" /> Core Coursework
            </div>
            <div className="flex flex-wrap gap-2">
              {ABILITY_CARD.coursework.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs border"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--hairline)', color: 'var(--muted)' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
