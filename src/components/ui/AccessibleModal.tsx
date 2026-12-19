'use client';

import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

type AccessibleModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  accent?: 'pink' | 'amber' | 'green';
  maxWidthClass?: string;
  children: React.ReactNode;
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AccessibleModal({
  open,
  onClose,
  title,
  subtitle,
  accent = 'pink',
  maxWidthClass = 'max-w-2xl',
  children,
}: AccessibleModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const prevFocused = document.activeElement as HTMLElement | null;
    const lockedY = window.scrollY;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.setAttribute('data-modal-open', 'true');
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusRaf = requestAnimationFrame(() => {
      (closeBtnRef.current ?? dialogRef.current)?.focus({ preventScroll: true });
    });

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const scroller = scrollRef.current;
      if (scroller && scroller.contains(e.target as Node)) {
        if (scroller.scrollHeight > scroller.clientHeight) {
          const delta =
            e.deltaMode === WheelEvent.DOM_DELTA_LINE
              ? e.deltaY * 16
              : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? e.deltaY * scroller.clientHeight
                : e.deltaY;
          scroller.scrollTop += delta;
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const scroller = scrollRef.current;
      if (!scroller || !scroller.contains(e.target as Node)) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    const onWindowScroll = () => {
      if (window.scrollY !== lockedY) {
        window.scrollTo(0, lockedY);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (!active || active === first || !dialog.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialog.contains(active)) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTextControl = Boolean(target?.closest('input, textarea, select, [contenteditable="true"]'));
      if (isTextControl) return;

      const isButtonLike = Boolean(target?.closest('button, a[href], [role="button"]'));
      if (isButtonLike && (e.key === ' ' || e.key === 'Enter')) {
        return;
      }

      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (scrollKeys.includes(e.key)) {
        const scroller = scrollRef.current;
        if (scroller && scroller.scrollHeight > scroller.clientHeight) {
          const step =
            e.key === 'ArrowDown'
              ? 80
              : e.key === 'ArrowUp'
              ? -80
              : e.key === 'PageDown' || e.key === ' '
              ? scroller.clientHeight * 0.8
              : e.key === 'PageUp'
              ? -scroller.clientHeight * 0.8
              : e.key === 'Home'
              ? -scroller.scrollHeight
              : scroller.scrollHeight;
          scroller.scrollTop += step;
        }
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('keydown', handleKey, { capture: true });

    return () => {
      cancelAnimationFrame(focusRaf);
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchmove', onTouchMove, { capture: true });
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('keydown', handleKey, { capture: true });
      html.removeAttribute('data-modal-open');
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      if (prevFocused && prevFocused.isConnected) {
        prevFocused.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const accentBorder =
    accent === 'amber'
      ? 'border-[#EBCB63]/40'
      : accent === 'green'
      ? 'border-[#A7D17B]/40'
      : 'border-[#F3A7C4]/40';

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center overscroll-none bg-black/78 p-2.5 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative flex max-h-[90dvh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-3xl border ${accentBorder} bg-[#140d13]/95 p-4 text-[#F7F3F5] shadow-[0_24px_80px_rgba(0,0,0,0.85)] focus:outline-none sm:max-h-[88vh] sm:p-6`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex shrink-0 items-start justify-between gap-3 sm:mb-4 sm:gap-4">
          <div className="min-w-0">
            <h3 id={titleId} className="text-lg font-semibold tracking-tight sm:text-xl">
              {title}
            </h3>
            {subtitle && <p className="mt-0.5 text-xs text-[#B7AEB4] sm:mt-1 sm:text-sm">{subtitle}</p>}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3F5] transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#F3A7C4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="cherry-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1.5"
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
