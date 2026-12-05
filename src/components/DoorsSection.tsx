import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DOORS, type DisciplineId } from '../data/portfolio';

interface DoorsSectionProps {
  activeDiscipline: DisciplineId;
  onSelectDoor: (id: Exclude<DisciplineId, 'all'>) => void;
}

export function DoorsSection({ activeDiscipline, onSelectDoor }: DoorsSectionProps) {
  const [openingId, setOpeningId] = useState<string | null>(null);

  const handleDoorClick = (id: Exclude<DisciplineId, 'all'>) => {
    setOpeningId(id);
    onSelectDoor(id);
    window.setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => setOpeningId(null), 500);
    }, 260);
  };

  return (
    <section
      id="works"
      className="py-20 md:py-28 border-t"
      style={{ borderColor: 'var(--hairline)' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: 'var(--muted)' }}
            >
              Selected Disciplines
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
              Magic happens behind
              <br />
              <span style={{ color: 'var(--muted)' }}>the doors.</span>
            </h2>
          </div>

          {/* 4-dot progress indicator */}
          <div className="flex items-center gap-2.5">
            {DOORS.map((door) => {
              const isSelected = activeDiscipline === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => handleDoorClick(door.id)}
                  aria-label={`Filter ${door.label}`}
                  className="h-2.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: isSelected ? '28px' : '10px',
                    backgroundColor: isSelected ? 'var(--fg)' : 'var(--subtle)',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* 4 Arched Fluted Doors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
          {DOORS.map((door) => {
            const isActive = activeDiscipline === door.id;
            const isOpening = openingId === door.id;
            return (
              <button
                key={door.id}
                type="button"
                onClick={() => handleDoorClick(door.id)}
                className={`door-card text-left group cursor-pointer focus:outline-none ${
                  isOpening ? 'door-open-full' : ''
                }`}
              >
                {/* White/Cream Architectural Casing */}
                <div
                  className="relative rounded-t-[130px] rounded-b-lg p-3 pt-4 border transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--card)',
                    borderColor: isActive ? 'var(--fg)' : 'var(--hairline)',
                    boxShadow: isActive
                      ? '0 20px 40px -18px rgba(26, 24, 24, 0.25)'
                      : '0 8px 24px -16px rgba(26, 24, 24, 0.14)',
                  }}
                >
                  {/* Dark interior reveal behind door */}
                  <div className="door-perspective relative h-[320px] sm:h-[340px] rounded-t-[118px] rounded-b-sm overflow-hidden bg-[#121010]">
                    {/* Interior hint visible when door opens */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center text-[#e8e4e0]">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#b5a8a8] mb-2">
                        {door.count} {door.count === 1 ? 'Build' : 'Builds'}
                      </span>
                      <span className="text-sm font-medium">{door.sublabel}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs underline underline-offset-4">
                        Enter <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* 3D Fluted Door Leaf */}
                    <div
                      className="door-leaf door-fluting absolute inset-0 rounded-t-[118px] rounded-b-sm flex flex-col items-center justify-between py-9 px-5 shadow-inner"
                      style={{
                        background: `linear-gradient(160deg, ${door.bg} 0%, ${door.bgDark} 100%)`,
                      }}
                    >
                      {/* Brass Nameplate */}
                      <div
                        className="mt-4 px-3.5 py-1.5 rounded-sm border text-center shadow-sm"
                        style={{
                          background: 'linear-gradient(135deg, #dcc497 0%, #b59256 100%)',
                          borderColor: '#f0dfbc',
                          color: '#1a1818',
                        }}
                      >
                        <div className="text-[9px] font-semibold tracking-[0.2em] uppercase opacity-75">
                          {door.number}
                        </div>
                        <div className="text-xs font-bold tracking-wide uppercase">
                          {door.label}
                        </div>
                      </div>

                      {/* Brass Lever Handle & Keyhole */}
                      <div className="w-full flex justify-end pr-2 my-auto">
                        <div className="flex flex-col items-center gap-2">
                          <div className="relative flex items-center">
                            <span className="w-3.5 h-7 rounded-full bg-gradient-to-b from-[#e4cda0] to-[#9b7a42] shadow-md" />
                            <span className="w-7 h-2 -ml-1.5 rounded-r-full bg-gradient-to-r from-[#e4cda0] to-[#b59256] shadow-md" />
                          </div>
                          <span className="w-2 h-3 rounded-full bg-[#1a1818]/60 border border-[#e4cda0]/50" />
                        </div>
                      </div>

                      {/* Bottom Door Kickplate */}
                      <div className="w-full">
                        <p
                          className="text-[11px] text-center tracking-wide opacity-85"
                          style={{ color: door.accent }}
                        >
                          {door.sublabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Baseboard Sill */}
                  <div
                    className="mt-2.5 h-2.5 rounded-sm border-t"
                    style={{
                      backgroundColor: 'var(--surface-alt)',
                      borderColor: 'var(--hairline)',
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
