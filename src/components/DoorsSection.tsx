import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Cpu, Globe, Layers, Sparkles } from 'lucide-react';
import { DOORS, type DisciplineId } from '../data/portfolio';

interface DoorsSectionProps {
  highlightedDiscipline: DisciplineId | null;
  onSelectDoor: (id: DisciplineId) => void;
}

const DISCIPLINE_META: Record<
  DisciplineId,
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
    highlights: ['CMIS · EdiGlobe Internship', 'E-Summit JU · React & Node'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(99, 132, 210, 0.24), transparent 60%)',
    glowColor: 'rgba(99, 132, 210, 0.28)',
    icon: Layers,
  },
  ai: {
    eyebrow: 'Applied Intelligence',
    highlights: ['Marginalia + ReetAI', 'SafeScroll AI · SIH 2026'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(212, 146, 118, 0.26), transparent 60%)',
    glowColor: 'rgba(212, 146, 118, 0.28)',
    icon: Sparkles,
  },
  accessibility: {
    eyebrow: 'Inclusive Engineering',
    highlights: ['Lucent V3 · Pre-Finalist GIH’26', 'Bionic Reading & Focus Rulers'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(132, 176, 138, 0.26), transparent 60%)',
    glowColor: 'rgba(132, 176, 138, 0.28)',
    icon: Cpu,
  },
  campus: {
    eyebrow: 'Community & Scale',
    highlights: ['KERNEL ’26 · 20K+ Footfalls', 'ILLUMINE JU IT · Silver Jubilee'],
    gradient: 'radial-gradient(circle at 80% 15%, rgba(218, 120, 88, 0.26), transparent 60%)',
    glowColor: 'rgba(218, 120, 88, 0.28)',
    icon: Globe,
  },
};

export function DoorsSection({ highlightedDiscipline, onSelectDoor }: DoorsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState<{
    id: string | null;
    rx: number;
    ry: number;
    x: number;
    y: number;
  }>({
    id: null,
    rx: 0,
    ry: 0,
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
      { threshold: 0.1 },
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
        setScrollProgress(Math.max(0, Math.min(1, raw)));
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

  const handleSelect = (id: DisciplineId) => {
    onSelectDoor(id);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const marqueeOffset = (scrollProgress - 0.5) * -260;

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative py-20 md:py-28 border-t overflow-hidden"
      style={{ borderColor: 'var(--hairline)' }}
    >
      {/* Silky 60fps Scroll-Driven Kinetic Typographic Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-[4.5rem] md:text-[7.5rem] font-semibold tracking-tighter uppercase opacity-[0.045] leading-none mb-6"
        style={{
          transform: `translate3d(${marqueeOffset}px, 0, 0)`,
          willChange: 'transform',
        }}
      >
        Full-Stack Forge · Cognitive AI Studio · Web Accessibility · Campus &amp; Fests ·
        Full-Stack Forge · Cognitive AI Studio
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 36px, 0)',
          }}
        >
          <div>
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: 'var(--muted)' }}
            >
              Architecture · Intelligence · Craft
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
              Crafted across
              <br />
              <span style={{ color: 'var(--muted)' }}>four disciplines.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <p
              className="text-sm max-w-sm leading-relaxed md:text-right"
              style={{ color: 'var(--muted)' }}
            >
              Hover to tilt in 3D or select any monolith to jump straight to its builds.
            </p>
            <div
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]"
              style={{ color: 'var(--muted)' }}
            >
              <span>Scroll Depth</span>
              <div
                className="w-24 h-1 rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--surface-alt)' }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.round(scrollProgress * 100)}%`,
                    backgroundColor: 'var(--fg)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sculptural 3D Chamfered Expanding Monoliths */}
        <div className="flex flex-col lg:flex-row gap-4 md:gap-5 items-stretch">
          {DOORS.map((door, idx) => {
            const isActive = highlightedDiscipline === door.id;
            const meta = DISCIPLINE_META[door.id];
            const Icon = meta.icon;
            const isTilted = tilt.id === door.id;
            // Smooth 60fps scroll parallax on outer wrapper (no CSS transition fighting it)
            const wave = (scrollProgress - 0.5) * (idx % 2 === 0 ? -28 : 28);

            return (
              <div
                key={door.id}
                className={`flex transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'lg:flex-[1.55]' : 'lg:flex-1 lg:hover:flex-[1.35]'
                }`}
                style={{
                  transform: `translate3d(0, ${wave}px, 0)`,
                  willChange: 'transform',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleSelect(door.id)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width;
                    const py = (e.clientY - rect.top) / rect.height;
                    setTilt({
                      id: door.id,
                      rx: (0.5 - py) * 12,
                      ry: (px - 0.5) * 12,
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }}
                  onMouseLeave={() => setTilt({ id: null, rx: 0, ry: 0, x: 0, y: 0 })}
                  className="group relative w-full text-left p-6 md:p-7 flex flex-col justify-between min-h-[320px] lg:min-h-[370px] overflow-hidden cursor-pointer focus:outline-none"
                  style={{
                    clipPath:
                      'polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px))',
                    transitionProperty: 'opacity, transform, background-color, color, box-shadow',
                    transitionDuration: isTilted ? '150ms, 150ms, 300ms, 300ms, 300ms' : '750ms, 750ms, 300ms, 300ms, 300ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: visible && !isTilted ? `${idx * 90}ms` : '0ms',
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? isTilted
                        ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, -6px, 16px)`
                        : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
                      : `perspective(1000px) rotateX(14deg) rotateY(${idx % 2 === 0 ? -8 : 8}deg) translate3d(0, 56px, -30px)`,
                    backgroundColor: isActive ? 'var(--btn-bg)' : 'var(--card)',
                    color: isActive ? 'var(--btn-fg)' : 'var(--fg)',
                    boxShadow: isActive
                      ? '0 28px 60px -22px rgba(26, 24, 24, 0.4)'
                      : '0 10px 28px -18px rgba(26, 24, 24, 0.16)',
                  }}
                >
                  {/* Chamfered Hairline Inner Frame */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[1px]"
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 25px) 0, 100% 25px, 100% 100%, 25px 100%, 0 calc(100% - 25px))',
                      border: `1px solid ${isActive ? 'rgba(255,255,255,0.16)' : 'var(--hairline)'}`,
                    }}
                  />

                  {/* Cursor-Tracking 3D Spotlight Glow */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: isTilted ? 1 : 0,
                      background: `radial-gradient(260px circle at ${tilt.x}px ${tilt.y}px, ${meta.glowColor}, transparent 75%)`,
                    }}
                  />

                  {/* Ambient Gradient */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: meta.gradient }}
                  />

                  {/* Top Row */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors"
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
                        className="text-[11px] font-semibold tracking-[0.22em] uppercase tabular-nums"
                        style={{
                          color: isActive ? 'inherit' : 'var(--muted)',
                          opacity: isActive ? 0.8 : 1,
                        }}
                      >
                        {door.number}
                      </span>
                    </div>

                    <span
                      className="w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{
                        borderColor: isActive
                          ? 'rgba(255,255,255,0.22)'
                          : 'var(--hairline)',
                      }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Middle: Eyebrow & Highlights */}
                  <div className="relative z-10 my-6 space-y-2.5">
                    <div
                      className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                      style={{
                        color: isActive ? 'inherit' : 'var(--muted)',
                        opacity: isActive ? 0.72 : 1,
                      }}
                    >
                      {meta.eyebrow}
                    </div>
                    <div className="space-y-1.5 pt-1">
                      {meta.highlights.map((line) => (
                        <div
                          key={line}
                          className="text-xs font-medium flex items-center gap-2 opacity-90"
                        >
                          <span className="w-1.5 h-[1.5px] bg-current opacity-65 shrink-0" />
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Title + Build Count */}
                  <div className="relative z-10 pt-4 border-t border-current/15 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight leading-snug">
                        {door.label}
                      </h3>
                      <p
                        className="text-xs mt-1 leading-snug"
                        style={{
                          color: isActive ? 'inherit' : 'var(--muted)',
                          opacity: isActive ? 0.78 : 1,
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
