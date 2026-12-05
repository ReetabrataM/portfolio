import { useEffect, useRef, useState } from 'react';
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
    glowColor: string;
    icon: typeof Layers;
  }
> = {
  fullstack: {
    eyebrow: 'Systems & Architecture',
    highlights: ['React · Next.js · Node.js', 'MongoDB · PostgreSQL · SSE'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(99, 132, 210, 0.22), transparent 60%)',
    glowColor: 'rgba(99, 132, 210, 0.25)',
    icon: Layers,
  },
  ai: {
    eyebrow: 'Applied Intelligence',
    highlights: ['Gemini API · RAG · ReetAI', 'Explainable Safety Classifiers'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(212, 146, 118, 0.24), transparent 60%)',
    glowColor: 'rgba(212, 146, 118, 0.25)',
    icon: Sparkles,
  },
  accessibility: {
    eyebrow: 'Inclusive Engineering',
    highlights: ['MutationObserver · 0ms Latency', 'Bionic Reading & Focus Rulers'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(132, 176, 138, 0.24), transparent 60%)',
    glowColor: 'rgba(132, 176, 138, 0.25)',
    icon: Cpu,
  },
  campus: {
    eyebrow: 'Community & Scale',
    highlights: ['KERNEL ’26 · 20K+ Footfalls', 'E-Summit JU · JUGS Tech Team'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(218, 120, 88, 0.24), transparent 60%)',
    glowColor: 'rgba(218, 120, 88, 0.25)',
    icon: Globe,
  },
};

export function DoorsSection({ activeDiscipline, onSelectDoor }: DoorsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState<{ id: string | null; x: number; y: number }>({
    id: null,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const raw = (vh - rect.top) / (vh + rect.height);
        const clamped = Math.max(0, Math.min(1, raw));
        setScrollProgress(clamped);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelect = (id: Exclude<DisciplineId, 'all'>) => {
    onSelectDoor(id);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Scroll-linked kinetic marquee translation
  const marqueeOffset = (scrollProgress - 0.5) * -140;

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative py-20 md:py-28 border-t overflow-hidden"
      style={{ borderColor: 'var(--hairline)' }}
    >
      {/* Scroll-Driven Kinetic Background Typographic Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-[4.5rem] md:text-[7rem] font-semibold tracking-tighter uppercase opacity-[0.035] leading-none mb-6 transition-transform duration-75"
        style={{ transform: `translate3d(${marqueeOffset}px, 0, 0)` }}
      >
        Full-Stack Forge · Cognitive AI Studio · Web Accessibility · Campus &amp; Fests ·
        Full-Stack Forge · Cognitive AI Studio
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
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

          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-sm max-w-sm leading-relaxed md:text-right" style={{ color: 'var(--muted)' }}>
              Scroll through the pillars or click any domain to filter the Studio Display builds
              below.
            </p>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
              <span>Scroll Depth</span>
              <div
                className="w-20 h-1 rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--surface-alt)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{
                    width: `${Math.round(scrollProgress * 100)}%`,
                    backgroundColor: 'var(--fg)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Reactive Architectural Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {DOORS.map((door, idx) => {
            const isActive = activeDiscipline === door.id;
            const meta = DISCIPLINE_META[door.id];
            const Icon = meta.icon;

            // Subtle alternating scroll parallax offset that settles nicely mid-viewport
            const wave = (scrollProgress - 0.5) * (idx % 2 === 0 ? -22 : 22);
            const isHovered = mousePos.id === door.id;

            return (
              <button
                key={door.id}
                type="button"
                onClick={() => handleSelect(door.id)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setMousePos({
                    id: door.id,
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                  });
                }}
                onMouseLeave={() => setMousePos({ id: null, x: 0, y: 0 })}
                className={`group relative text-left rounded-[1.75rem] border p-6 md:p-7 flex flex-col justify-between min-h-[300px] overflow-hidden transition-all duration-500 hover:-translate-y-1.5 cursor-pointer focus:outline-none ${
                  visible ? 'opacity-100' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: visible ? `${idx * 70}ms` : '0ms',
                  transform: visible ? `translate3d(0, ${wave}px, 0)` : undefined,
                  backgroundColor: isActive ? 'var(--btn-bg)' : 'var(--card)',
                  color: isActive ? 'var(--btn-fg)' : 'var(--fg)',
                  borderColor: isActive ? 'var(--btn-bg)' : 'var(--hairline)',
                  boxShadow: isActive
                    ? '0 24px 50px -20px rgba(26, 24, 24, 0.35)'
                    : '0 8px 24px -18px rgba(26, 24, 24, 0.14)',
                }}
              >
                {/* Cursor-Tracking Spotlight Glow */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(240px circle at ${mousePos.x}px ${mousePos.y}px, ${meta.glowColor}, transparent 75%)`,
                  }}
                />

                {/* Subtle Ambient Gradient */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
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
