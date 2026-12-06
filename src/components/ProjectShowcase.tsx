import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { PROJECTS, DOORS, type DisciplineId, type ProjectItem } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ProjectShowcaseProps {
  activeDiscipline: DisciplineId;
  onSelectDiscipline: (id: DisciplineId) => void;
}

function StudioDisplayPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Aluminum Bezel */}
      <div className="w-full rounded-[1.25rem] p-2.5 bg-gradient-to-b from-[#d4d2d0] via-[#b8b5b2] to-[#9b9895] shadow-[0_22px_45px_-20px_rgba(0,0,0,0.45)] border border-white/40">
        {/* Inner Glass Bezel */}
        <div className="rounded-[0.9rem] bg-[#111010] p-2">
          {/* Screen Content */}
          <div className="relative rounded-[0.65rem] overflow-hidden aspect-[16/10] w-full">
            {project.mockupTheme === 'marginalia' && (
              <div className="w-full h-full bg-[#141318] text-[#f4f2ed] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] text-[#9b96a8]">
                  <span className="font-semibold text-[#e8e4e0] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Marginalia Workspace
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[9px]">ReetAI Active</span>
                </div>
                <div className="grid grid-cols-12 gap-2.5 my-auto py-2">
                  <div className="col-span-4 rounded-lg bg-white/5 border border-white/10 p-2.5 space-y-1.5">
                    <div className="text-[9px] uppercase tracking-wider text-amber-300/90">Files</div>
                    <div className="h-2 w-4/5 rounded bg-white/15" />
                    <div className="h-2 w-3/5 rounded bg-white/10" />
                    <div className="h-2 w-5/6 rounded bg-white/10" />
                    <div className="mt-2 pt-2 border-t border-white/10 text-[8px] text-[#9b96a8]">
                      OS Notes · DBMS · DSA
                    </div>
                  </div>
                  <div className="col-span-8 rounded-lg bg-gradient-to-br from-amber-500/15 to-indigo-500/10 border border-white/10 p-2.5 flex flex-col justify-between">
                    <div className="text-[10px] font-medium text-amber-200 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> ReetAI Study Assistant
                    </div>
                    <div className="space-y-1.5 my-2">
                      <div className="text-[9px] bg-white/10 rounded px-2 py-1 w-fit">
                        Generate 5 flashcards &amp; interview Qs from OS_Threads.pdf
                      </div>
                      <div className="text-[9px] bg-amber-400/20 border border-amber-300/25 rounded px-2 py-1 text-amber-100">
                        ✓ Summary, 5 Flashcards &amp; 7-Day Study Plan ready
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5 text-[8px] text-[#9b96a8]">
                  <span className="px-2 py-0.5 rounded bg-white/5">Summaries</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Quizzes</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Flashcards</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Study Plan</span>
                </div>
              </div>
            )}

            {project.mockupTheme === 'kernel' && (
              <div className="w-full h-full bg-[#050308] text-[#f2ece1] p-4 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(#E40908 1px, transparent 1px)',
                    backgroundSize: '10px 10px',
                  }}
                />
                <div className="relative z-10 flex items-center justify-between text-[9px]">
                  <span className="font-bold tracking-[0.2em] text-[#E40908]">KERNEL 1.0</span>
                  <span className="px-2 py-0.5 bg-[#E40908] text-white font-semibold tracking-wider uppercase text-[8px]">
                    19–20 DEC 2026
                  </span>
                </div>
                <div className="relative z-10 my-auto">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#E40908] mb-1">
                    JU IT Dept · Tech Symposium
                  </div>
                  <div className="text-2xl sm:text-3xl font-black tracking-tighter leading-none">
                    CREATE · CONNECT
                    <br />
                    <span className="text-[#E40908]">BUILD · SHIP</span>
                  </div>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-1.5 text-[8px]">
                  <div className="rounded bg-white/5 border border-[#E40908]/40 p-1.5">
                    <div className="font-bold text-[#E40908]">10K+</div>
                    <div className="text-white/70">Participants</div>
                  </div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">
                    <div className="font-bold">20K+</div>
                    <div className="text-white/70">Footfalls</div>
                  </div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">
                    <div className="font-bold">7</div>
                    <div className="text-white/70">Competitions</div>
                  </div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">
                    <div className="font-bold">1.5M</div>
                    <div className="text-white/70">Views</div>
                  </div>
                </div>
              </div>
            )}

            {project.mockupTheme === 'safescroll' && (
              <div className="w-full h-full bg-[#0d141c] text-[#e6edf5] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-semibold text-emerald-400">● SafeScroll AI · Live SSE</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Wellbeing: 88/100
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 my-auto">
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2">
                    <div className="text-[8px] text-slate-400">Pipeline</div>
                    <div className="text-[10px] font-semibold mt-0.5 text-sky-300">
                      Detect → Policy
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2">
                    <div className="text-[8px] text-slate-400">Misinformation</div>
                    <div className="text-[10px] font-semibold mt-0.5 text-amber-300">
                      Needs Verification
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2">
                    <div className="text-[8px] text-slate-400">Extension</div>
                    <div className="text-[10px] font-semibold mt-0.5 text-emerald-300">
                      MV3 Privacy-First
                    </div>
                  </div>
                </div>
                <div className="h-7 rounded bg-white/5 border border-white/10 px-2.5 flex items-center justify-between text-[8px] text-slate-300">
                  <span>SafetyPolicyEngine · Age-Aware Cooldowns</span>
                  <span className="text-emerald-400">Docker + PostgreSQL</span>
                </div>
              </div>
            )}

            {project.mockupTheme === 'lucent' && (
              <div className="w-full h-full bg-[#131712] text-[#edf2ea] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-semibold text-lime-300">Lucent V3 · Accessibility Engine</span>
                  <span className="px-2 py-0.5 rounded bg-lime-400/15 text-lime-200">0ms Server Latency</span>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-3 my-auto">
                  <div className="text-[9px] uppercase tracking-wider text-lime-300 mb-1">
                    Cognitive Systems · Live DOM Mutation
                  </div>
                  <div className="text-xs leading-relaxed">
                    <strong className="text-white">Bio</strong>nic <strong className="text-white">Read</strong>ing{' '}
                    <strong className="text-white">typ</strong>ography,{' '}
                    <strong className="text-white">ADH</strong>D <strong className="text-white">foc</strong>us{' '}
                    <strong className="text-white">rul</strong>ers &amp;{' '}
                    <strong className="text-white">DOM</strong> declutter.
                  </div>
                </div>
                <div className="flex gap-1.5 text-[8px] text-lime-200/80">
                  <span className="px-2 py-0.5 rounded bg-white/5">Gemini Alt-Text</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Target Gravity</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Web Speech NLP</span>
                </div>
              </div>
            )}

            {project.mockupTheme === 'esummit' && (
              <div className="w-full h-full bg-[#12101a] text-[#f3effa] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-bold tracking-wider text-violet-300">E-SUMMIT · JU E-CELL</span>
                  <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 border border-violet-400/30">
                    esummit.juecell.com
                  </span>
                </div>
                <div className="my-auto">
                  <div className="text-[9px] uppercase tracking-[0.2em] text-violet-300 mb-1">
                    Jadavpur University Entrepreneurship Cell
                  </div>
                  <div className="text-xl font-bold tracking-tight leading-tight">
                    Ideas, Founders &amp; Campus Ventures
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[8px]">
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">Speakers</div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">Pitch Arena</div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">Registrations</div>
                </div>
              </div>
            )}

            {project.mockupTheme === 'illumine' && (
              <div className="w-full h-full bg-[#151218] text-[#f5efe8] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-bold tracking-wider text-amber-300">ILLUMINE 2026</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-200 border border-amber-400/30">
                    illumine-ju-it.in
                  </span>
                </div>
                <div className="my-auto">
                  <div className="text-[9px] uppercase tracking-[0.2em] text-amber-300/80 mb-1">
                    25 Years of JU Information Technology
                  </div>
                  <div className="text-xl font-bold tracking-tight leading-tight">
                    Silver Jubilee Departmental Reunion
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[8px]">
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">Alumni Hub</div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">25-Yr Legacy</div>
                  <div className="rounded bg-white/5 border border-white/10 p-1.5">KERNEL 1.0</div>
                </div>
              </div>
            )}

            {project.mockupTheme === 'cmis' && (
              <div className="w-full h-full bg-[#161922] text-[#eceff4] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-semibold text-indigo-300">EdiGlobe · CMIS Portal</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200">JWT + RBAC</span>
                </div>
                <div className="grid grid-cols-2 gap-2 my-auto">
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                    <div className="text-[8px] text-slate-400">Modules</div>
                    <div className="text-[10px] font-medium mt-0.5">
                      Students · Marks · Courses
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2.5">
                    <div className="text-[8px] text-slate-400">Operations</div>
                    <div className="text-[10px] font-medium mt-0.5">
                      Fee Tracking · Faculty
                    </div>
                  </div>
                </div>
                <div className="text-[8px] text-slate-400 flex justify-between">
                  <span>React + Vite Frontend (Vercel)</span>
                  <span>Node / Express + MongoDB</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Metallic Studio Display Stand */}
      <div className="w-20 h-9 bg-gradient-to-b from-[#9c9996] to-[#c9c6c3] border-x border-black/10" />
      <div className="w-36 h-2 rounded-full bg-gradient-to-r from-[#a4a19e] via-[#dbd9d7] to-[#a4a19e] shadow-md" />
    </div>
  );
}

export function ProjectShowcase({ activeDiscipline, onSelectDiscipline }: ProjectShowcaseProps) {
  const filtered = PROJECTS.filter((p) => p.discipline === activeDiscipline);

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Section Header + Filter Pills (No "All" tab, zero duplicates) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: 'var(--muted)' }}
            >
              Featured Engineering Work
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Selected Builds
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {DOORS.map((door) => {
              const active = activeDiscipline === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => onSelectDiscipline(door.id)}
                  className="px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--btn-bg)' : 'var(--card)',
                    color: active ? 'var(--btn-fg)' : 'var(--fg)',
                    borderColor: 'var(--hairline)',
                  }}
                >
                  {door.label} ({door.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked Rounded Project Cards with Alternating 3D Scroll Entrance */}
        <div key={activeDiscipline} className="space-y-8 overflow-hidden">
          {filtered.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delayMs={idx * 120}
              variant={idx % 2 === 0 ? 'left' : 'right'}
            >
              <article
                className="group rounded-[2rem] border p-6 sm:p-8 md:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_64px_-28px_rgba(26,24,24,0.28)]"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--hairline)',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left: 3D Studio Display Mockup */}
                  <div className="lg:col-span-5 transition-transform duration-500 ease-out group-hover:[transform:perspective(900px)_rotateY(4deg)_rotateX(2deg)_scale(1.02)]">
                    <StudioDisplayPreview project={project} />
                  </div>

                {/* Right: Project Details */}
                <div className="lg:col-span-7 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="text-[11px] font-medium uppercase tracking-[0.18em]"
                      style={{ color: 'var(--muted)' }}
                    >
                      {String(idx + 1).padStart(2, '0')} · {project.category}
                    </span>
                    {project.badge && (
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-medium border"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--hairline)',
                        }}
                      >
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-base font-medium" style={{ color: 'var(--muted)' }}>
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed opacity-90">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm flex items-start gap-2.5 opacity-85">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: 'var(--fg)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium border"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--hairline)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-transform hover:-translate-y-0.5"
                          style={{
                            backgroundColor: 'var(--btn-bg)',
                            color: 'var(--btn-fg)',
                          }}
                        >
                          Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border transition-transform hover:-translate-y-0.5"
                          style={{
                            borderColor: 'var(--hairline)',
                            backgroundColor: 'var(--surface)',
                          }}
                        >
                          <Code2 className="w-3.5 h-3.5" /> GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
