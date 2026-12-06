import { useEffect, useRef, useState } from 'react';
import { TIMELINE } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeEntry = TIMELINE[activeIndex];
  const progressPct = ((activeIndex + 1) / TIMELINE.length) * 100;

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 border-t bg-diagonal-pattern overflow-hidden"
      style={{ borderColor: 'var(--hairline)' }}
    >
      {/* Soft pastel edge glows inspired by therishithakor.com */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #a8c7b8 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #a9bdd4 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Year Indicator */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p
                className="text-xs uppercase tracking-[0.2em] mb-3"
                style={{ color: 'var(--muted)' }}
              >
                My Story
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                Let’s go back
                <br />
                in time.
              </h2>

              <div className="mt-8">
                <div className="text-6xl md:text-7xl font-semibold tracking-tighter tabular-nums">
                  {activeEntry.year}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div
                    className="h-1.5 flex-1 max-w-[160px] rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--surface-alt)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: 'var(--fg)',
                      }}
                    />
                  </div>
                  <span
                    className="text-xs font-medium tabular-nums"
                    style={{ color: 'var(--muted)' }}
                  >
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(TIMELINE.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Chronological Entries */}
          <div className="lg:col-span-8 space-y-5">
            {TIMELINE.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <ScrollReveal
                  key={`${entry.role}-${idx}`}
                  delayMs={idx * 90}
                  variant="right"
                >
                  <div
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="rounded-[1.75rem] border p-6 md:p-7 transition-all cursor-pointer"
                    style={{
                      backgroundColor: 'var(--card)',
                      borderColor: isSelected ? 'var(--fg)' : 'var(--hairline)',
                    }}
                  >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-xs font-medium uppercase tracking-[0.16em]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {entry.period}
                      </span>
                      {entry.featured && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em]"
                          style={{
                            backgroundColor: 'var(--btn-bg)',
                            color: 'var(--btn-fg)',
                          }}
                        >
                          Featured Internship
                        </span>
                      )}
                    </div>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>
                      {entry.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight">{entry.role}</h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--muted)' }}>
                    {entry.org}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed opacity-90">{entry.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {entry.certificateUrl && (
                      <a
                        href={entry.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-transform hover:-translate-y-0.5"
                        style={{
                          backgroundColor: 'var(--btn-bg)',
                          color: 'var(--btn-fg)',
                        }}
                      >
                        Internship Certificate Docs ↗
                      </a>
                    )}
                    {entry.link && (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center text-xs font-semibold underline underline-offset-4 hover:opacity-75"
                      >
                        {entry.link.replace('https://', '')} ↗
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] border"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--hairline)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
