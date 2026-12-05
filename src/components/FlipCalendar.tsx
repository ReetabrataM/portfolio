import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ROLE_SLIDES } from '../data/portfolio';

export function FlipCalendar() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % ROLE_SLIDES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const current = ROLE_SLIDES[idx];

  const handleNext = () => {
    setIdx((prev) => (prev + 1) % ROLE_SLIDES.length);
  };

  return (
    <div className="relative inline-block w-full max-w-[410px] select-none">
      {/* Spiral wire rings */}
      <div className="flex justify-between px-5 relative z-10 -mb-2.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <span
              className="w-2.5 h-5 rounded-full border-2 shadow-xs"
              style={{
                borderColor: 'var(--muted)',
                backgroundColor: 'var(--bg)',
              }}
            />
          </div>
        ))}
      </div>

      {/* Stacked calendar depth sheets */}
      <div
        className="relative rounded-2xl border p-5 md:p-6 shadow-[0_14px_30px_-14px_rgba(26,24,24,0.22)] cursor-pointer transition-transform active:scale-[0.99]"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--hairline)',
        }}
        onClick={handleNext}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNext();
          }
        }}
        aria-label="Flip role card"
      >
        {/* Top punched holes */}
        <div className="flex justify-between px-1 mb-3 opacity-35">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--muted)' }}
            />
          ))}
        </div>

        {/* Animated role content */}
        <div key={current.index} className="cal-flip-enter">
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-[11px] font-medium tracking-[0.18em] uppercase tabular-nums"
              style={{ color: 'var(--muted)' }}
            >
              {current.index}
            </span>
            <span
              className="inline-flex items-center gap-1 text-[11px] font-medium"
              style={{ color: 'var(--muted)' }}
            >
              Flip <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div
            className="text-2xl md:text-[28px] font-semibold tracking-tight leading-tight"
            style={{ color: 'var(--fg)' }}
          >
            {current.title}
          </div>
          <p
            className="mt-1.5 text-sm leading-snug"
            style={{ color: 'var(--muted)' }}
          >
            {current.subtitle}
          </p>
        </div>

        {/* Bottom paper stack lip */}
        <div
          className="absolute -bottom-1.5 left-2.5 right-2.5 h-2 rounded-b-xl border-x border-b -z-10"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline)',
          }}
        />
        <div
          className="absolute -bottom-3 left-5 right-5 h-2 rounded-b-xl border-x border-b -z-20"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--hairline)',
          }}
        />
      </div>
    </div>
  );
}
