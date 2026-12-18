'use client';

import React, { useEffect, useRef } from 'react';
import { registerStage } from '@/lib/stage-active';

type SectionStageProps = {
  id: string;
  stringId: string;
  variant?: 'default' | 'founders' | 'hero';
  children: React.ReactNode;
  className?: string;
};

export function SectionStage({
  id,
  stringId,
  variant = 'default',
  children,
  className = '',
}: SectionStageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return registerStage(id, el);
  }, [id]);

  const variantClass =
    variant === 'founders'
      ? 'section-stage--founders'
      : variant === 'hero'
        ? 'section-stage--hero'
        : '';

  return (
    <section
      ref={sectionRef}
      id={id}
      data-active={id === 'section-hero' ? 'true' : 'false'}
      className={`section-stage ${variantClass} ${className}`}
      string="progress"
      string-id={stringId}
    >
      {children}
    </section>
  );
}
