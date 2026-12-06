import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { AbilityCardModal } from './components/AbilityCardModal';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactDispatch } from './components/ContactDispatch';
import { DoorsSection } from './components/DoorsSection';
import { FlipCalendar } from './components/FlipCalendar';
import { ProjectShowcase } from './components/ProjectShowcase';
import { PullCord } from './components/PullCord';
import { TimelineSection } from './components/TimelineSection';
import { PROFILE, type DisciplineId } from './data/portfolio';

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>('fullstack');
  const [highlightedDiscipline, setHighlightedDiscipline] = useState<DisciplineId | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [pageScrollPct, setPageScrollPct] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      setLocalTime(`${formatted} IST`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 90);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setPageScrollPct(docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep all 4 pillars unclicked initially; activate Full-Stack automatically on scrolling down to #projects
  useEffect(() => {
    const projectsEl = document.getElementById('projects');
    if (!projectsEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHighlightedDiscipline((prev) => prev ?? activeDiscipline);
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(projectsEl);
    return () => observer.disconnect();
  }, [activeDiscipline]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const apply = () => {
      setIsDark(nextDark);
      if (nextDark) {
        document.documentElement.setAttribute('data-mode', 'dark');
      } else {
        document.documentElement.removeAttribute('data-mode');
      }
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Disciplines', href: '#works' },
    { label: 'Projects', href: '#projects' },
    { label: 'My story', href: '#about' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen relative">
      {/* Top Scroll Progress Hairline */}
      <div
        className="fixed top-0 left-0 h-[2.5px] z-50 transition-all duration-75"
        style={{
          width: `${pageScrollPct}%`,
          backgroundColor: 'var(--fg)',
        }}
      />

      {/* Persistent Hanging Pull-Cord Theme Toggle */}
      <PullCord isDark={isDark} onToggle={toggleTheme} />

      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-10 py-3 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Full Nav or Collapsed Menu Pill */}
          <div className="pointer-events-auto">
            {!scrolled ? (
              <nav
                aria-label="Primary Navigation"
                className="hidden md:flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--bg) 82%, transparent)',
                  borderColor: 'var(--hairline)',
                }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors hover:opacity-70"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`${
                scrolled ? 'inline-flex' : 'inline-flex md:hidden'
              } items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md shadow-sm cursor-pointer`}
              style={{
                backgroundColor: 'color-mix(in srgb, var(--card) 90%, transparent)',
                borderColor: 'var(--hairline)',
              }}
            >
              {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              Menu
            </button>
          </div>

          {/* Right: Local Time Pill (offset from pull-cord) */}
          <div
            className="pointer-events-auto mr-10 md:mr-14 hidden sm:inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs backdrop-blur-md"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg) 82%, transparent)',
              borderColor: 'var(--hairline)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span style={{ color: 'var(--muted)' }}>Kolkata</span>
            <span className="font-medium tabular-nums">{localTime}</span>
          </div>
        </div>

        {/* Dropdown Menu Drawer */}
        {menuOpen && (
          <div
            className="pointer-events-auto mt-3 max-w-xs rounded-2xl border p-3 shadow-xl backdrop-blur-md"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--hairline)',
            }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium transition-colors hover:opacity-75"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative pt-24 md:pt-28"
        style={{
          background:
            'linear-gradient(180deg, var(--bg-hero-top) 0%, var(--bg) 55%, var(--bg-hero-bottom) 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end min-h-[78vh]">
            {/* Left Column: Intro + Flip Calendar + CTAs */}
            <div className="lg:col-span-7 pb-12 lg:pb-16">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium mb-7"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--hairline)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {PROFILE.badge}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                Hi, I’m {PROFILE.firstName}.
                <span
                  className="block font-normal mt-1"
                  style={{ color: 'var(--muted)' }}
                >
                  I am a
                </span>
              </h1>

              {/* Interactive 3D Spiral Flip-Calendar */}
              <div className="mt-7 mb-8">
                <FlipCalendar />
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--btn-bg)',
                    color: 'var(--btn-fg)',
                  }}
                >
                  Get in touch
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--btn-fg)',
                      color: 'var(--btn-bg)',
                    }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>

                <a
                  href="#works"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--hairline)',
                    backgroundColor: 'color-mix(in srgb, var(--card) 70%, transparent)',
                  }}
                >
                  See my work
                </a>
              </div>
            </div>

            {/* Right Column: Portrait Cutout + Floating Ability Card Pill */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
              <div className="relative w-full max-w-[390px]">
                <div
                  className="relative rounded-t-[2.25rem] overflow-hidden border-x border-t shadow-2xl"
                  style={{
                    borderColor: 'var(--hairline)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <img
                    src="/portrait.jpg"
                    alt={PROFILE.name}
                    className="w-full h-[430px] sm:h-[480px] object-cover object-top grayscale-[35%] contrast-[1.04] transition-all duration-500 hover:grayscale-0"
                  />
                  {/* Subtle bottom vignette */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />

                  {/* Floating Ability Card Pill */}
                  <button
                    type="button"
                    onClick={() => setAbilityOpen(true)}
                    className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#1a1818] text-[#e8e4e0] border border-white/15 shadow-xl cursor-pointer transition-transform hover:scale-105 whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    My ability card
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Hairline Bar */}
        <div
          className="border-t"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="max-w-6xl mx-auto px-5 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
            <span>{PROFILE.availability}</span>
            <span className="hidden sm:inline">{PROFILE.modeLabel}</span>
            <a
              href="#works"
              className="inline-flex items-center gap-1.5 font-semibold hover:opacity-75"
              style={{ color: 'var(--fg)' }}
            >
              SCROLL TO EXPLORE <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 4 SCULPTURAL 3D MONOLITHS */}
      <DoorsSection
        highlightedDiscipline={highlightedDiscipline}
        onSelectDoor={(id) => {
          setActiveDiscipline(id);
          setHighlightedDiscipline(id);
        }}
      />

      {/* STUDIO DISPLAY PROJECT SHOWCASE */}
      <ProjectShowcase
        activeDiscipline={activeDiscipline}
        onSelectDiscipline={(id) => {
          setActiveDiscipline(id);
          setHighlightedDiscipline(id);
        }}
      />

      {/* TIMELINE ("Let's go back in time.") */}
      <TimelineSection />

      {/* ACHIEVEMENTS & CP */}
      <AchievementsSection />

      {/* DARK CHARCOAL FOOTER & UNIQUE CONTACT DISPATCH */}
      <footer
        id="contact"
        className="bg-[#1a1818] text-[#e8e4e0] pt-20 pb-12 border-t border-[#302a2a]"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#9e9191] mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Kolkata · Jadavpur University
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] max-w-xl">
                Let’s connect.
                <br />
                <span className="text-[#9e9191]">Send a direct dispatch.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#e8e4e0] text-[#1a1818] cursor-pointer transition-transform hover:-translate-y-0.5"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" /> Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive EmailJS Dispatch Card */}
          <div className="pb-14 border-b border-[#302a2a]">
            <ContactDispatch />
          </div>

          {/* 3-Column Footer Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-12 border-b border-[#302a2a] text-sm">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#9e9191] mb-4">
                Selected Work
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="https://marginalia-reet.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    Marginalia (AI Study Platform)
                  </a>
                </li>
                <li>
                  <a
                    href="https://kernel.illumine-ju-it.in"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    KERNEL 1.0 (JU IT Tech Fest)
                  </a>
                </li>
                <li>
                  <a
                    href="https://illumine-ju-it.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    ILLUMINE 2026 (JU IT Reunion)
                  </a>
                </li>
                <li>
                  <a
                    href="https://esummit.juecell.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    E-Summit JU (E-Cell Tech Team)
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:underline">
                    SafeScroll AI (SIH 2026)
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:underline">
                    Lucent V3 (Accessibility Engine)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#9e9191] mb-4">
                Profiles
              </div>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    GitHub (@ReetabrataM)
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    LeetCode (500+ · 1550)
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.codeforces}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    Codeforces (Pupil)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#9e9191] mb-4">
                Direct Contact
              </div>
              <ul className="space-y-2.5 text-[#c7bdbd]">
                <li>{PROFILE.phone}</li>
                <li>{PROFILE.email}</li>
                <li>{PROFILE.location}</li>
                <li>Jadavpur University, IT Dept.</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9e9191]">
            <span>© {new Date().getFullYear()} {PROFILE.name}. Crafted in Kolkata.</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#e8e4e0] hover:opacity-75 font-medium"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right Quick Contact & Back to Top Dock */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border shadow-xl transition-transform hover:-translate-y-0.5"
          style={{
            backgroundColor: 'var(--btn-bg)',
            color: 'var(--btn-fg)',
            borderColor: 'var(--hairline)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <Send className="w-3.5 h-3.5" />
          Contact
        </a>

        {scrolled && (
          <a
            href="#home"
            aria-label="Back to top"
            className="w-10 h-10 rounded-full border flex items-center justify-center shadow-xl transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--card)',
              color: 'var(--fg)',
              borderColor: 'var(--hairline)',
            }}
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Ability Card Modal */}
      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
    </div>
  );
}

export default App;
