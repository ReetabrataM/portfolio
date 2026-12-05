import { useState } from 'react';

interface PullCordProps {
  isDark: boolean;
  onToggle: () => void;
}

export function PullCord({ isDark, onToggle }: PullCordProps) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    onToggle();
    window.setTimeout(() => setPulled(false), 320);
  };

  return (
    <button
      type="button"
      onClick={handlePull}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Pull for light mode' : 'Pull for dark mode'}
      className="fixed top-0 right-5 md:right-8 z-50 flex flex-col items-center cursor-pointer group focus:outline-none select-none"
    >
      <div
        className={`cord-sway flex flex-col items-center transition-transform duration-300 ease-out ${
          pulled ? 'cord-pulled' : 'group-hover:translate-y-1.5'
        }`}
      >
        {/* Brass ceiling grommet */}
        <span className="w-3.5 h-1.5 rounded-b-sm bg-gradient-to-b from-[#c7a774] to-[#8f6e3f] shadow-sm" />
        {/* Braided cord */}
        <span
          className="w-[2px] h-16 md:h-20 transition-colors"
          style={{
            background: isDark
              ? 'linear-gradient(to bottom, #6e6363, #b5a8a8)'
              : 'linear-gradient(to bottom, #857878, #1a1818)',
          }}
        />
        {/* Turned wood & brass pull handle */}
        <span className="relative flex flex-col items-center">
          <span className="w-2.5 h-2 rounded-t-full bg-[#b8925a]" />
          <span
            className="w-4 h-7 rounded-b-full shadow-md border transition-colors flex items-center justify-center"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, #d8c39e 0%, #9b7b4c 100%)'
                : 'linear-gradient(135deg, #3c322e 0%, #1a1818 100%)',
              borderColor: isDark ? '#e8e4e040' : '#85787840',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: isDark ? '#1a1818' : '#e8e4e0',
              }}
            />
          </span>
        </span>
        <span
          className="mt-1.5 text-[9px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-0.5 rounded-full"
          style={{
            backgroundColor: 'var(--surface)',
            color: 'var(--fg)',
          }}
        >
          {isDark ? 'Light' : 'Dark'}
        </span>
      </div>
    </button>
  );
}
