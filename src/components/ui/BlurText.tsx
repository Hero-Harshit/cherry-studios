'use client';

import React, { useEffect, useRef, useState } from 'react';

type BlurTextProps = {
  text: string;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  animateBy?: 'words' | 'letters';
  stepDelay?: number;
};

export function BlurText({
  text,
  delay = 0,
  className = '',
  style,
  animateBy = 'words',
  stepDelay = 85,
}: BlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }

    const stage = el.closest('.section-stage');
    const isMobile = window.matchMedia('(max-width: 760px)').matches;

    if (stage && !isMobile) {
      const syncActive = () => {
        const active = stage.getAttribute('data-active') === 'true';
        setInView(active);
      };
      syncActive();

      const mo = new MutationObserver(syncActive);
      mo.observe(stage, { attributes: true, attributeFilter: ['data-active'] });
      return () => mo.disconnect();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const segments = animateBy === 'letters' ? text.split('') : text.split(' ');

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transitionDelay: inView ? `${delay + index * stepDelay}ms` : '0ms',
            opacity: inView ? 1 : 0,
            filter: inView ? 'blur(0px)' : 'blur(14px)',
            transform: inView
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, 22px, 0) scale(0.96)',
            letterSpacing: inView ? undefined : '0.05em',
            marginRight: animateBy === 'words' && index < segments.length - 1 ? '0.28em' : undefined,
          }}
        >
          {segment === ' ' ? '\u00A0' : segment}
        </span>
      ))}
    </span>
  );
}
