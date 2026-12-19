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
    'linear-gradient(135deg, rgba(250, 224, 158, 0.16) 0%, rgba(168, 122, 46, 0.14) 55%, rgba(62, 42, 12, 0.58) 100%)',
  boxShadow:
    'inset 0 1px 0 rgba(255, 240, 198, 0.36), 0 8px 30px rgba(229, 185, 102, 0.22), 0 10px 28px rgba(0, 0, 0, 0.45)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
};

const GOLDEN_SHEET_STYLE: React.CSSProperties = {
  background:
    'linear-gradient(145deg, rgba(44, 30, 10, 0.94) 0%, rgba(28, 19, 8, 0.96) 55%, rgba(18, 12, 6, 0.98) 100%)',
  border: '1px solid rgba(248, 218, 146, 0.48)',
  boxShadow:
    'inset 0 1px 0 rgba(255, 240, 198, 0.28), 0 18px 46px rgba(0, 0, 0, 0.72), 0 0 28px rgba(229, 185, 102, 0.16)',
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

export function GoldenNavbar() {
  const [navExpanded, setNavExpanded] = useState(false);
  const [connectExpanded, setConnectExpanded] = useState(false);
  const [activeId, setActiveId] = useState<string>('section-hero');

  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const connectRef = useRef<HTMLDivElement>(null);
  const navHoverRef = useRef(false);
  const connectHoverRef = useRef(false);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const connectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearNavTimer = () => {
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  };

  const clearConnectTimer = () => {
    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
  };

  const scheduleNavMinimize = (delay = 3200) => {
    clearNavTimer();
    navTimerRef.current = setTimeout(() => {
      if (!navHoverRef.current) setNavExpanded(false);
    }, delay);
  };

  const scheduleConnectMinimize = (delay = 3200) => {
    clearConnectTimer();
    connectTimerRef.current = setTimeout(() => {
      if (!connectHoverRef.current) setConnectExpanded(false);
    }, delay);
  };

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

  // Auto-minimize left navbar on outside click, Escape, or page scroll
  useEffect(() => {
    if (!navExpanded) {
      clearNavTimer();
      return;
    }
    scheduleNavMinimize(4200);

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setNavExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavExpanded(false);
    };
    const onScroll = () => {
      if (!navHoverRef.current) setNavExpanded(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearNavTimer();
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [navExpanded]);

  // Auto-minimize right Connect pill on outside click, Escape, or page scroll
  useEffect(() => {
    if (!connectExpanded) {
      clearConnectTimer();
      return;
    }
    scheduleConnectMinimize(4200);

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setConnectExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConnectExpanded(false);
    };
    const onScroll = () => {
      if (!connectHoverRef.current) setConnectExpanded(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearConnectTimer();
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [connectExpanded]);

  const handleToggleNav = () => {
    setNavExpanded((prev) => {
      const next = !prev;
      if (next) setConnectExpanded(false);
      return next;
    });
  };

  const handleToggleConnect = () => {
    setConnectExpanded((prev) => {
      const next = !prev;
      if (next) setNavExpanded(false);
      return next;
    });
  };

  const handleJump = (sectionId: string) => {
    scrollToSection(`#${sectionId}`);
    setNavExpanded(false);
  };

  return (
    <div
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 z-[60] flex flex-col items-center px-3 sm:px-[clamp(16px,3vw,48px)]"
      style={{ top: 'max(14px, calc(env(safe-area-inset-top) + 10px))' }}
    >
      <div className="flex w-full max-w-[1760px] items-center justify-between gap-2.5 lg:px-[28px]">
        {/* Top-left collapsible Cherry Studios navbar */}
        <nav
          ref={navRef}
          aria-label="Primary studio navigation"
          onPointerEnter={() => {
            navHoverRef.current = true;
            clearNavTimer();
          }}
          onPointerLeave={() => {
            navHoverRef.current = false;
            if (navExpanded) scheduleNavMinimize(2400);
          }}
          className="pointer-events-auto relative inline-flex max-w-full items-center rounded-full p-1 transition-all duration-300"
        >
          <span
            aria-hidden="true"
            className="nav-pill-glow pointer-events-none absolute -inset-x-5 -inset-y-2.5 rounded-full blur-md"
            style={
              {
                background:
                  'radial-gradient(ellipse at center, rgba(245, 208, 128, 0.36) 0%, rgba(224, 178, 92, 0.14) 55%, transparent 78%)',
                '--glow-delay': '520ms',
              } as React.CSSProperties
            }
          />

          <span
            aria-hidden="true"
            className="nav-pill-glass pointer-events-none absolute inset-0 rounded-full"
            style={
              {
                ...GOLDEN_GLASS_STYLE,
                '--glass-delay': '1050ms',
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
              style={{ '--border-delay': '520ms' } as React.CSSProperties}
            />
          </svg>

          <button
            type="button"
            aria-expanded={navExpanded}
            onClick={handleToggleNav}
            className="relative z-10 inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] transition duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 sm:px-3.5 sm:text-[13px] sm:tracking-[0.14em]"
            style={GOLDEN_TEXT_STYLE}
          >
            <AnimatedPillText text="Cherry Studios" baseDelay={0} />
          </button>

          {/* Desktop horizontal expansion */}
          <div
            className={`relative z-10 hidden items-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
              navExpanded ? 'max-w-[540px] pr-1 opacity-100' : 'max-w-0 opacity-0'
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
                    onClick={() => handleJump(item.id)}
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 ${
                      isActive
                        ? 'text-[#261804] shadow-[0_2px_12px_rgba(248,218,146,0.45)]'
                        : 'text-[#FBE5A2]/85 hover:bg-[#FBE5A2]/15 hover:text-[#FFF3C9]'
                    }`}
                    style={
                      isActive
                        ? {
                            background:
                              'linear-gradient(135deg, #FFF2C6 0%, #F5D27A 55%, #D9A74A 100%)',
                          }
                        : undefined
                    }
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
          ref={connectRef}
          onPointerEnter={() => {
            connectHoverRef.current = true;
            clearConnectTimer();
          }}
          onPointerLeave={() => {
            connectHoverRef.current = false;
            if (connectExpanded) scheduleConnectMinimize(2400);
          }}
          className="pointer-events-auto relative inline-flex shrink-0 items-center rounded-full p-1 transition-all duration-300"
        >
          <span
            aria-hidden="true"
            className="nav-pill-glow pointer-events-none absolute -inset-x-5 -inset-y-2.5 rounded-full blur-md"
            style={
              {
                background:
                  'radial-gradient(ellipse at center, rgba(245, 208, 128, 0.36) 0%, rgba(224, 178, 92, 0.14) 55%, transparent 78%)',
                '--glow-delay': '520ms',
              } as React.CSSProperties
            }
          />

          <span
            aria-hidden="true"
            className="nav-pill-glass pointer-events-none absolute inset-0 rounded-full"
            style={
              {
                ...GOLDEN_GLASS_STYLE,
                '--glass-delay': '1050ms',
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
              style={{ '--border-delay': '520ms' } as React.CSSProperties}
            />
          </svg>

          {/* Desktop horizontal expansion */}
          <div
            className={`relative z-10 hidden items-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
              connectExpanded ? 'max-w-[260px] pl-1 opacity-100' : 'max-w-0 opacity-0'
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
                  onClick={() => setConnectExpanded(false)}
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
            onClick={handleToggleConnect}
            className="relative z-10 inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] transition duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBE5A2]/60 sm:px-3.5 sm:text-[13px] sm:tracking-[0.14em]"
            style={GOLDEN_TEXT_STYLE}
          >
            <AnimatedPillText text="Connect" baseDelay={140} />
          </button>
        </div>
      </div>

      {/* Mobile collision-free golden dropdown sheet for navigation */}
      {navExpanded && (
        <div
          role="menu"
          aria-label="Mobile page navigation"
          className="pointer-events-auto mt-2.5 flex w-full max-w-sm flex-wrap items-center justify-center gap-1.5 rounded-3xl p-2 md:hidden"
          style={GOLDEN_SHEET_STYLE}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => handleJump(item.id)}
                className={`min-h-[38px] rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition active:scale-95 ${
                  isActive
                    ? 'text-[#261804] shadow-[0_2px_12px_rgba(248,218,146,0.45)]'
                    : 'text-[#FBE5A2]/90 hover:bg-[#FBE5A2]/15'
                }`}
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(135deg, #FFF2C6 0%, #F5D27A 55%, #D9A74A 100%)',
                      }
                    : undefined
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile collision-free golden dropdown sheet for Connect links */}
      {connectExpanded && (
        <div
          role="menu"
          aria-label="Mobile connect links"
          className="pointer-events-auto mt-2.5 flex w-full max-w-xs items-center justify-center gap-2 rounded-3xl p-2 md:hidden"
          style={GOLDEN_SHEET_STYLE}
        >
          {CONNECT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setConnectExpanded(false)}
              className="flex min-h-[40px] flex-1 items-center justify-center rounded-full border border-[#F8DA92]/30 bg-[#FBE5A2]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFF3C9] transition active:scale-95"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
