'use client';

import React, { useId } from 'react';

type LetterSprite = {
  src: string;
  char: string;
};

const WE_LETTERS: LetterSprite[] = [
  { src: '/images/letters/we-0-w.webp', char: 'W' },
  { src: '/images/letters/we-1-e.webp', char: 'E' },
];

const MAKE_LETTERS: LetterSprite[] = [
  { src: '/images/letters/make-0-m.webp', char: 'M' },
  { src: '/images/letters/make-1-a.webp', char: 'A' },
  { src: '/images/letters/make-2-k.webp', char: 'K' },
  { src: '/images/letters/make-3-e.webp', char: 'E' },
];

const IDEAS_LETTERS: LetterSprite[] = [
  { src: '/images/letters/ideas-0-i.webp', char: 'I' },
  { src: '/images/letters/ideas-1-d.webp', char: 'D' },
  { src: '/images/letters/ideas-2-e.webp', char: 'E' },
  { src: '/images/letters/ideas-3-a.webp', char: 'A' },
  { src: '/images/letters/ideas-4-s.webp', char: 'S' },
];

const BLOOM_LETTERS: LetterSprite[] = [
  { src: '/images/letters/bloom-0-b.webp', char: 'B' },
  { src: '/images/letters/bloom-1-l.webp', char: 'L' },
  { src: '/images/letters/bloom-2-o.webp', char: 'O' },
  { src: '/images/letters/bloom-3-o.webp', char: 'O' },
  { src: '/images/letters/bloom-4-m.webp', char: 'M' },
  { src: '/images/letters/bloom-5-dot.webp', char: '.' },
];

function LetterWord({
  letters,
  sizeClass = 'hero-letter-word',
  shadow = 'drop-shadow-[0_10px_22px_rgba(12,3,6,0.72)]',
  sway = true,
}: {
  letters: LetterSprite[];
  sizeClass?: string;
  shadow?: string;
  sway?: boolean;
}) {
  return (
    <span className={`inline-flex shrink-0 items-end gap-[0.04em] ${sizeClass}`}>
      {letters.map((letter, idx) => (
        <span key={`${letter.src}-${idx}`} className="inline-block">
          <img
            src={letter.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className={`w-auto select-none object-contain ${shadow} ${sway ? 'branch-letter-float' : ''}`}
            style={{
              height: 'var(--letter-h, clamp(2.9rem, 5.15vw, 5.25rem))',
              animationDelay: sway ? `${(idx * 0.45).toFixed(2)}s` : undefined,
            }}
          />
        </span>
      ))}
    </span>
  );
}

function SakuraFlower({
  x,
  y,
  size = 20,
  rotate = 0,
  delay = 1100,
  swayDelay = 0,
}: {
  x: string;
  y: string;
  size?: number;
  rotate?: number;
  delay?: number;
  swayDelay?: number;
}) {
  const gradId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="sakura-flower-live pointer-events-none absolute z-10"
      style={
        {
          left: x,
          top: y,
          width: size,
          height: size,
          '--flower-rot': `${rotate}deg`,
          '--enter-delay': `${delay}ms`,
          '--sway-delay': `${swayDelay}s`,
          filter: 'drop-shadow(0 0 6px rgba(255, 185, 214, 0.7))',
        } as React.CSSProperties
      }
    >
      <g transform="translate(20 20)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M0,-2 C4,-7 7,-13 2,-17 C0.8,-15 -0.8,-15 -2,-17 C-7,-13 -4,-7 0,-2 Z"
            fill={`url(#${gradId})`}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="3.2" fill="#FFE6A8" />
        <circle r="1.4" fill="#D96F98" />
      </g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7FA" />
          <stop offset="55%" stopColor="#FBBAD2" />
          <stop offset="100%" stopColor="#E47DA4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Sparkle({
  x,
  y,
  size = 10,
  delay = 1250,
  twinkleDelay = 0,
}: {
  x: string;
  y: string;
  size?: number;
  delay?: number;
  twinkleDelay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="sakura-sparkle-live pointer-events-none absolute z-10"
      style={
        {
          left: x,
          top: y,
          width: size,
          height: size,
          '--enter-delay': `${delay}ms`,
          '--twinkle-delay': `${twinkleDelay}s`,
          filter: 'drop-shadow(0 0 4px rgba(255, 224, 238, 0.9))',
        } as React.CSSProperties
      }
    >
      <path
        d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z"
        fill="#FFF6FA"
      />
    </svg>
  );
}

function FloatingPetal({
  x,
  y,
  size = 12,
  delay = 1.6,
}: {
  x: string;
  y: string;
  size?: number;
  delay?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="petal-drift-live pointer-events-none absolute z-10"
      style={
        {
          left: x,
          top: y,
          width: size,
          height: size,
          '--drift-delay': `${delay}s`,
        } as React.CSSProperties
      }
    >
      <path
        d="M12 2 C17 6 19 13 13 20 C9 17 6 10 12 2 Z"
        fill="#F9BDD4"
        opacity="0.9"
      />
    </svg>
  );
}

export function HeroHeadline() {
  return (
    <h1 className="relative mt-2 flex flex-col items-center gap-1.5 sm:gap-2.5 lg:mt-5 lg:items-start">
      <span className="sr-only">WE MAKE IDEAS BLOOM.</span>

      {/* Line 1: WE MAKE */}
      <span
        className="reveal-item flex flex-nowrap items-end justify-center gap-x-[clamp(0.55rem,2.6vw,1.65rem)] lg:justify-start"
        style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
      >
        <LetterWord letters={WE_LETTERS} />
        <LetterWord letters={MAKE_LETTERS} />
      </span>

      {/* Line 2: IDEAS */}
      <span
        className="reveal-item flex flex-nowrap items-end justify-center lg:justify-start"
        style={{ '--reveal-delay': '620ms' } as React.CSSProperties}
      >
        <LetterWord letters={IDEAS_LETTERS} />
      </span>

      {/* Line 3: BLOOM. */}
      <span
        className="reveal-item relative mt-0.5 flex flex-nowrap items-end justify-center lg:justify-start"
        style={{ '--reveal-delay': '960ms' } as React.CSSProperties}
      >
        <LetterWord
          letters={BLOOM_LETTERS}
          sizeClass="hero-letter-bloom"
          shadow="drop-shadow-[0_6px_20px_rgba(240,142,182,0.45)]"
        />
        <SakuraFlower x="6%" y="-6%" size={21} rotate={-12} delay={1500} swayDelay={0.2} />
        <SakuraFlower x="27%" y="54%" size={17} rotate={18} delay={1600} swayDelay={1.1} />
        <SakuraFlower x="46%" y="-4%" size={22} rotate={8} delay={1700} swayDelay={2.0} />
        <SakuraFlower x="68%" y="48%" size={18} rotate={-22} delay={1780} swayDelay={0.7} />
        <SakuraFlower x="84%" y="8%" size={17} rotate={24} delay={1860} swayDelay={1.6} />

        <Sparkle x="-3%" y="18%" size={10} delay={1650} twinkleDelay={0.3} />
        <Sparkle x="34%" y="-14%" size={9} delay={1750} twinkleDelay={1.2} />
        <Sparkle x="60%" y="84%" size={10} delay={1840} twinkleDelay={2.1} />
        <Sparkle x="99%" y="28%" size={11} delay={1920} twinkleDelay={0.8} />

        <FloatingPetal x="14%" y="32%" size={12} delay={2.1} />
        <FloatingPetal x="52%" y="22%" size={10} delay={3.9} />
        <FloatingPetal x="78%" y="40%" size={11} delay={3.0} />
      </span>
    </h1>
  );
}
