import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({ children, delayMs = 0, className = '' }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'perspective(1100px) rotateX(0deg) translate3d(0, 0, 0) scale(1)'
          : 'perspective(1100px) rotateX(9deg) translate3d(0, 36px, -24px) scale(0.96)',
        transformOrigin: 'center bottom',
      }}
    >
      {children}
    </div>
  );
}
