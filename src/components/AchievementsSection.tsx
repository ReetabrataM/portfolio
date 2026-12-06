import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-20 md:py-24 border-t"
      style={{ borderColor: 'var(--hairline)' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: 'var(--muted)' }}
            >
              Recognition &amp; Competitive Programming
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Hackathons &amp; Contests
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => (
            <ScrollReveal key={item.title} delayMs={idx * 95} variant="pop">
              <div
                className="h-full rounded-[1.5rem] border p-6 flex flex-col justify-between transition-transform hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--hairline)',
                }}
              >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--hairline)',
                    }}
                  >
                    <Award className="w-4 h-4" />
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.16em] font-medium border"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--muted)',
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-semibold tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {item.detail}
                </p>
              </div>
              {item.certificateUrl && (
                <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--hairline)' }}>
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 hover:opacity-75"
                  >
                    Certificate Doc ↗
                  </a>
                </div>
              )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
