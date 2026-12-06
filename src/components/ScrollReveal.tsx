import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'up' | 'left' | 'right' | 'pop';

interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  variant?: RevealVariant;
  className?: string;
}

const HIDDEN_TRANSFORM: Record<RevealVariant, string> = {
  up: 'perspective(1100px) rotateX(12deg) translate3d(0, 56px, -30px) scale(0.95)',
  left: 'perspective(1100px) rotateY(7deg) translate3d(-56px, 24px, -20px) scale(0.96)',
  right: 'perspective(1100px) rotateY(-7deg) translate3d(56px, 24px, -20px) scale(0.96)',
  pop: 'perspective(1100px) rotateX(14deg) translate3d(0, 48px, -40px) scale(0.92)',
};

export function ScrollReveal({
  children,
  delayMs = 0,
  variant = 'up',
  className = '',
}: ScrollRevealProps) {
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
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '850ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1)'
          : HIDDEN_TRANSFORM[variant],
        transformOrigin: 'center center',
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
