'use client';

import React, { useEffect, useRef, useState } from 'react';
import { scrollToSection } from '@/lib/scroll';
import { subscribeStageActive } from '@/lib/stage-active';

const NAV_ITEMS = [
  { id: 'section-hero', label: 'Home' },
  { id: 'section-3d', label: '3D Models' },
  { id: 'section-video', label: 'Video' },
  { id: 'section-web', label: 'Web' },
  { id: 'section-founders', label: 'Founders' },
] as const;

const CONNECT_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Hero-Harshit' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/heroharshit/' },
] as const;

const GOLDEN_GLASS_STYLE: React.CSSProperties = {
  background:
    'linear-gradient(135deg, rgba(64, 46, 18, 0.88) 0%, rgba(42, 29, 12, 0.92) 55%, rgba(26, 17, 7, 0.95) 100%)',
  boxShadow:
    'inset 0 1px 0 rgba(255, 240, 198, 0.36), 0 6px 20px rgba(229, 185, 102, 0.16), 0 8px 20px rgba(0, 0, 0, 0.38)',
};

const GOLDEN_SHEET_STYLE: React.CSSProperties = {
  background:
    'linear-gradient(145deg, rgba(64, 24, 44, 0.94) 0%, rgba(38, 15, 28, 0.96) 55%, rgba(22, 10, 18, 0.98) 100%)',
  border: '1px solid rgba(247, 192, 206, 0.44)',
  boxShadow:
    'inset 0 1px 0 rgba(255, 224, 236, 0.28), 0 18px 46px rgba(0, 0, 0, 0.72), 0 0 28px rgba(242, 165, 194, 0.18)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
};

const GOLDEN_TEXT_STYLE: React.CSSProperties = {
  color: '#FBE5A2',
  textShadow: '0 1px 10px rgba(245, 204, 118, 0.35)',
};

function AnimatedPillText({ text, baseDelay = 0 }: { text: string; baseDelay?: number }) {
  return (
    <span className="inline-flex" aria-label={text}>
      {text.split('').map((char, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="nav-pill-letter inline-block"
          style={{ '--letter-delay': `${baseDelay + idx * 42}ms` } as React.CSSProperties}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

function useCollapsiblePill(headerRef: React.RefObject<HTMLDivElement | null>) {
  const [expanded, setExpanded] = useState(false);
  const hoverRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleMinimize = (delay = 3200) => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      if (!hoverRef.current) setExpanded(false);
    }, delay);
  };

  useEffect(() => {
    if (!expanded) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setTimeout(() => {
      if (!hoverRef.current) setExpanded(false);
    }, 4200);

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    const onScroll = () => {
      if (!hoverRef.current) setExpanded(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [expanded, headerRef]);

  const onPointerEnter = () => {
    hoverRef.current = true;
    clearTimer();
  };

  const onPointerLeave = () => {
    hoverRef.current = false;
    if (expanded) scheduleMinimize(2400);
  };

  return { expanded, setExpanded, onPointerEnter, onPointerLeave };
}

export function GoldenNavbar() {
  const [activeId, setActiveId] = useState<string>('section-hero');
  const headerRef = useRef<HTMLDivElement>(null);
  const navPill = useCollapsiblePill(headerRef);
  const connectPill = useCollapsiblePill(headerRef);
  const navExpanded = navPill.expanded;
  const connectExpanded = connectPill.expanded;

  // Sync active section highlight across all 5 pages
  useEffect(() => {
    const unsubs = NAV_ITEMS.map((item) =>
      subscribeStageActive(item.id, (isActive) => {
        if (isActive) setActiveId(item.id);
      })
    );
    return () => {
      unsubs.forEach((u) => u());
    };
  }, []);

  const handleToggleNav = () => {
    navPill.setExpanded((prev) => {
      const next = !prev;
      if (next) connectPill.setExpanded(false);
      return next;
    });
  };

  const handleToggleConnect = () => {
    connectPill.setExpanded((prev) => {
      const next = !prev;
      if (next) navPill.setExpanded(false);
      return next;
    });
  };

  const handleJump = (sectionId: string) => {
    scrollToSection(`#${sectionId}`);
    navPill.setExpanded(false);
  };

  return (
    <div
      ref={headerRef}
      className="golden-navbar-wrap pointer-events-none fixed inset-x-0 z-[60] flex flex-col items-center px-3 sm:px-[clamp(16px,3vw,48px)]"
    >
      <div className="relative z-10 flex w-full max-w-[1760px] items-center justify-between gap-2.5 lg:px-[28px]">
        {/* Top-left collapsible Cherry Studios navbar */}
        <nav
          aria-label="Primary studio navigation"
          onPointerEnter={navPill.onPointerEnter}
          onPointerLeave={navPill.onPointerLeave}
          className="pointer-events-auto relative inline-flex max-w-full items-center rounded-full p-1 transition-all duration-300"
        >
          <span
            aria-hidden="true"
            className="nav-pill-glow pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full"
            style={
              {
                background:
                  'radial-gradient(ellipse at center, rgba(245, 208, 128, 0.34) 0%, rgba(224, 178, 92, 0.12) 45%, transparent 72%)',
                '--glow-delay': '5650ms',
              } as React.CSSProperties
            }
          />

          <span
            aria-hidden="true"
            className="nav-pill-glass pointer-events-none absolute inset-0 rounded-full"
            style={
              {
                ...GOLDEN_GLASS_STYLE,
                '--glass-delay': '6350ms',
              } as React.CSSProperties
            }
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <rect
              x="0.5"
              y="0.5"
              width="calc(100% - 1px)"
              height="calc(100% - 1px)"
              rx="22"
              ry="22"
              fill="none"
              stroke="rgba(248, 218, 146, 0.72)"
              strokeWidth="1.2"
              pathLength={100}
              className="nav-pill-border"
              style={{ '--border-delay': '5650ms' } as React.CSSProperties}
            />
          </svg>

          <button
            type="button"
            aria-expanded={navExpanded}
            aria-controls="nav-links-panel mobile-nav-panel"
            onClick={handleToggleNav}
            className="relative z-10 inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] transition duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 sm:px-3.5 sm:text-[13px] sm:tracking-[0.14em]"
            style={GOLDEN_TEXT_STYLE}
          >
            <AnimatedPillText text="Cherry Studios" baseDelay={4950} />
          </button>

          {/* Desktop horizontal expansion */}
          <div
            id="nav-links-panel"
            aria-hidden={!navExpanded}
            className={`relative z-10 hidden items-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
              navExpanded ? 'visible max-w-[540px] pr-1 opacity-100' : 'invisible max-w-0 opacity-0'
            }`}
          >
            <span aria-hidden="true" className="mx-1.5 h-4 w-px shrink-0 bg-[#F8DA92]/35" />
            <div className="flex flex-nowrap items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    tabIndex={navExpanded ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleJump(item.id)}
                    className={`whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 ${
                      isActive
                        ? 'border-[#F7A6C4]/75 bg-transparent text-[#FBE5A2]'
                        : 'border-transparent text-[#FBE5A2]/85 hover:bg-[#FBE5A2]/15 hover:text-[#FFF3C9]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Top-right collapsible Connect pill (GitHub & LinkedIn) */}
        <div
          onPointerEnter={connectPill.onPointerEnter}
          onPointerLeave={connectPill.onPointerLeave}
          className="pointer-events-auto relative inline-flex shrink-0 items-center rounded-full p-1 transition-all duration-300"
        >
          <span
            aria-hidden="true"
            className="nav-pill-glow pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full"
            style={
              {
                background:
                  'radial-gradient(ellipse at center, rgba(245, 208, 128, 0.34) 0%, rgba(224, 178, 92, 0.12) 45%, transparent 72%)',
                '--glow-delay': '6050ms',
              } as React.CSSProperties
            }
          />

          <span
            aria-hidden="true"
            className="nav-pill-glass pointer-events-none absolute inset-0 rounded-full"
            style={
              {
                ...GOLDEN_GLASS_STYLE,
                '--glass-delay': '6750ms',
              } as React.CSSProperties
            }
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <rect
              x="0.5"
              y="0.5"
              width="calc(100% - 1px)"
              height="calc(100% - 1px)"
              rx="22"
              ry="22"
              fill="none"
              stroke="rgba(248, 218, 146, 0.72)"
              strokeWidth="1.2"
              pathLength={100}
              className="nav-pill-border"
              style={{ '--border-delay': '6050ms' } as React.CSSProperties}
            />
          </svg>

          {/* Desktop horizontal expansion */}
          <div
            id="connect-links-panel"
            aria-hidden={!connectExpanded}
            className={`relative z-10 hidden items-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
              connectExpanded ? 'visible max-w-[260px] pl-1 opacity-100' : 'invisible max-w-0 opacity-0'
            }`}
          >
            <div className="flex items-center gap-1 pr-1">
              {CONNECT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={connectExpanded ? 0 : -1}
                  onClick={() => connectPill.setExpanded(false)}
                  className="whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBE5A2]/90 transition duration-200 hover:bg-[#FBE5A2]/15 hover:text-[#FFF3C9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-expanded={connectExpanded}
            aria-controls="connect-links-panel mobile-connect-panel"
            onClick={handleToggleConnect}
            className="relative z-10 inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] transition duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 sm:px-3.5 sm:text-[13px] sm:tracking-[0.14em]"
            style={GOLDEN_TEXT_STYLE}
          >
            <AnimatedPillText text="Connect" baseDelay={5400} />
          </button>
        </div>
      </div>

      {/* Mobile click-outside backdrop that closes either vertical mini-modal immediately */}
      {(navExpanded || connectExpanded) && (
        <div
          aria-hidden="true"
          onClick={() => {
            navPill.setExpanded(false);
            connectPill.setExpanded(false);
          }}
          className="pointer-events-auto fixed inset-0 z-0 bg-black/25 md:hidden"
        />
      )}

      {/* Mobile compact vertical mini-modal for navigation (anchored under left pill) */}
      {navExpanded && (
        <div className="relative z-10 mt-2 flex w-full max-w-[1760px] justify-start md:hidden">
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile page navigation"
            className="pointer-events-auto flex w-[176px] flex-col gap-1 rounded-2xl p-1.5"
            style={GOLDEN_SHEET_STYLE}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => handleJump(item.id)}
                  className={`flex min-h-[40px] w-full items-center justify-center rounded-xl border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition active:scale-95 ${
                    isActive
                      ? 'border-[#F7A6C4]/75 bg-transparent text-[#FBE5A2]'
                      : 'border-transparent text-[#FBE5A2]/90 hover:bg-[#FBE5A2]/15'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Mobile compact vertical mini-modal for Connect links (matches Cherry Studios nav modal aesthetic) */}
      {connectExpanded && (
        <div className="relative z-10 mt-2 flex w-full max-w-[1760px] justify-end md:hidden">
          <div
            id="mobile-connect-panel"
            aria-label="Mobile connect links"
            className="pointer-events-auto flex w-[156px] flex-col gap-1 rounded-2xl p-1.5"
            style={GOLDEN_SHEET_STYLE}
          >
            {CONNECT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => connectPill.setExpanded(false)}
                className="flex min-h-[40px] w-full items-center justify-center rounded-xl px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBE5A2]/90 transition hover:bg-[#FBE5A2]/15 hover:text-[#FFF3C9] active:scale-95"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
