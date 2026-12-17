import React from 'react';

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
  const variantClass =
    variant === 'founders'
      ? 'section-stage--founders'
      : variant === 'hero'
      ? 'section-stage--hero'
      : '';

  return (
    <section
      id={id}
      data-active="true"
      className={`section-stage ${variantClass} ${className}`}
      string="progress"
      string-id={stringId}
    >
      {children}
    </section>
  );
}

