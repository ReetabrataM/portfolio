import { ArrowUpRight, Cpu, Globe, Layers, Sparkles } from 'lucide-react';
import { DOORS, type DisciplineId } from '../data/portfolio';

interface DoorsSectionProps {
  activeDiscipline: DisciplineId;
  onSelectDoor: (id: Exclude<DisciplineId, 'all'>) => void;
}

const DISCIPLINE_META: Record<
  Exclude<DisciplineId, 'all'>,
  {
    eyebrow: string;
    highlights: string[];
    gradient: string;
    icon: typeof Layers;
  }
> = {
  fullstack: {
    eyebrow: 'Systems & Architecture',
    highlights: ['React · Next.js · Node.js', 'MongoDB · PostgreSQL · SSE'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(99, 132, 210, 0.22), transparent 60%)',
    icon: Layers,
  },
  ai: {
    eyebrow: 'Applied Intelligence',
    highlights: ['Gemini API · RAG · ReetAI', 'Explainable Safety Classifiers'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(212, 146, 118, 0.22), transparent 60%)',
    icon: Sparkles,
  },
  accessibility: {
    eyebrow: 'Inclusive Engineering',
    highlights: ['MutationObserver · 0ms Latency', 'Bionic Reading & Focus Rulers'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(132, 176, 138, 0.22), transparent 60%)',
    icon: Cpu,
  },
  campus: {
    eyebrow: 'Community & Scale',
    highlights: ['KERNEL ’26 · 20K+ Footfalls', 'E-Summit JU · JUGS Tech Team'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(218, 120, 88, 0.22), transparent 60%)',
    icon: Globe,
  },
};

export function DoorsSection({ activeDiscipline, onSelectDoor }: DoorsSectionProps) {
  const handleSelect = (id: Exclude<DisciplineId, 'all'>) => {
    onSelectDoor(id);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="works"
      className="py-20 md:py-28 border-t"
      style={{ borderColor: 'var(--hairline)' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: 'var(--muted)' }}
            >
              Engineering Pillars
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
              Four domains,
              <br />
              <span style={{ color: 'var(--muted)' }}>built end to end.</span>
            </h2>
          </div>

          <p className="text-sm max-w-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Select a pillar to filter the builds below—from full-stack platforms and Gemini AI
            workspaces to browser accessibility engines.
          </p>
        </div>

        {/* Sleek Architectural Bento Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {DOORS.map((door) => {
            const isActive = activeDiscipline === door.id;
            const meta = DISCIPLINE_META[door.id];
            const Icon = meta.icon;

            return (
              <button
                key={door.id}
                type="button"
                onClick={() => handleSelect(door.id)}
                className="group relative text-left rounded-[1.75rem] border p-6 md:p-7 flex flex-col justify-between min-h-[290px] overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none"
                style={{
                  backgroundColor: isActive ? 'var(--btn-bg)' : 'var(--card)',
                  color: isActive ? 'var(--btn-fg)' : 'var(--fg)',
                  borderColor: isActive ? 'var(--btn-bg)' : 'var(--hairline)',
                  boxShadow: isActive
                    ? '0 24px 50px -20px rgba(26, 24, 24, 0.35)'
                    : '0 8px 24px -18px rgba(26, 24, 24, 0.14)',
                }}
              >
                {/* Subtle Ambient Gradient */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: meta.gradient }}
                />

                {/* Top Row: Index + Arrow */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-9 h-9 rounded-2xl border flex items-center justify-center transition-colors"
                      style={{
                        backgroundColor: isActive
                          ? 'rgba(255,255,255,0.1)'
                          : 'var(--surface)',
                        borderColor: isActive
                          ? 'rgba(255,255,255,0.18)'
                          : 'var(--hairline)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      className="text-[11px] font-semibold tracking-[0.2em] uppercase tabular-nums"
                      style={{
                        color: isActive ? 'inherit' : 'var(--muted)',
                        opacity: isActive ? 0.75 : 1,
                      }}
                    >
                      {door.number}
                    </span>
                  </div>

                  <span
                    className="w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{
                      borderColor: isActive
                        ? 'rgba(255,255,255,0.2)'
                        : 'var(--hairline)',
                    }}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Middle: Eyebrow & Highlights */}
                <div className="relative z-10 my-6 space-y-2">
                  <div
                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                    style={{
                      color: isActive ? 'inherit' : 'var(--muted)',
                      opacity: isActive ? 0.7 : 1,
                    }}
                  >
                    {meta.eyebrow}
                  </div>
                  <div className="space-y-1.5 pt-1">
                    {meta.highlights.map((line) => (
                      <div
                        key={line}
                        className="text-xs font-medium flex items-center gap-2 opacity-85"
                      >
                        <span className="w-1 h-1 rounded-full bg-current opacity-60 shrink-0" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom: Title + Build Count */}
                <div className="relative z-10 pt-4 border-t border-current/10 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight leading-snug">
                      {door.label}
                    </h3>
                    <p
                      className="text-xs mt-1 leading-snug"
                      style={{
                        color: isActive ? 'inherit' : 'var(--muted)',
                        opacity: isActive ? 0.75 : 1,
                      }}
                    >
                      {door.sublabel}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-[11px] font-semibold tabular-nums px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: isActive
                        ? 'rgba(255,255,255,0.2)'
                        : 'var(--hairline)',
                      backgroundColor: isActive
                        ? 'rgba(255,255,255,0.08)'
                        : 'var(--bg)',
                    }}
                  >
                    {door.count} {door.count === 1 ? 'build' : 'builds'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
