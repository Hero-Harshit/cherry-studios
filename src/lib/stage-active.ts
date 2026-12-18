'use client';

type ActiveListener = (active: boolean) => void;

const stageElements = new Map<string, HTMLElement>();
const listeners = new Map<string, Set<ActiveListener>>();
const activeStates = new Map<string, boolean>();

let currentActiveId: string | null = 'section-hero';
let observer: IntersectionObserver | null = null;
let evalScheduled = false;
let globalListenersAttached = false;

function notifyStage(id: string, isActive: boolean) {
  const prev = activeStates.get(id);
  if (prev === isActive) return;
  activeStates.set(id, isActive);

  const el = stageElements.get(id);
  if (el) {
    el.dataset.active = isActive ? 'true' : 'false';
  }

  const subs = listeners.get(id);
  if (subs) {
    subs.forEach((cb) => cb(isActive));
  }
}

function evaluateActiveStage() {
  evalScheduled = false;
  if (typeof window === 'undefined') return;

  if (document.visibilityState === 'hidden') {
    currentActiveId = null;
    stageElements.forEach((_, id) => notifyStage(id, false));
    return;
  }

  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  let bestId: string | null = null;
  let bestVisiblePx = 0;

  stageElements.forEach((el, id) => {
    const rect = el.getBoundingClientRect();
    const visiblePx = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
    if (visiblePx > bestVisiblePx) {
      bestVisiblePx = visiblePx;
      bestId = id;
    }
  });

  if (!bestId && stageElements.size > 0) {
    bestId = currentActiveId ?? Array.from(stageElements.keys())[0];
  }

  currentActiveId = bestId;
  stageElements.forEach((_, id) => {
    notifyStage(id, id === bestId);
  });
}

function scheduleEvaluate() {
  if (evalScheduled || typeof window === 'undefined') return;
  evalScheduled = true;
  requestAnimationFrame(evaluateActiveStage);
}

function ensureObserver() {
  if (typeof window === 'undefined') return;

  if (!observer) {
    observer = new IntersectionObserver(
      () => {
        scheduleEvaluate();
      },
      { threshold: [0, 0.15, 0.35, 0.5, 0.65, 0.85] }
    );
  }

  if (!globalListenersAttached) {
    globalListenersAttached = true;
    document.addEventListener('visibilitychange', scheduleEvaluate);
    window.addEventListener('resize', scheduleEvaluate, { passive: true });
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
  }
}

/** Registers a page section element and returns its cleanup function. */
export function registerStage(id: string, el: HTMLElement): () => void {
  ensureObserver();
  stageElements.set(id, el);
  observer?.observe(el);
  scheduleEvaluate();

  return () => {
    observer?.unobserve(el);
    stageElements.delete(id);
    activeStates.delete(id);

    if (stageElements.size === 0) {
      observer?.disconnect();
      observer = null;
      if (globalListenersAttached) {
        globalListenersAttached = false;
        document.removeEventListener('visibilitychange', scheduleEvaluate);
        window.removeEventListener('resize', scheduleEvaluate);
        window.removeEventListener('scroll', scheduleEvaluate);
      }
    }
  };
}

/** Subscribes to active state changes for a given section ID. */
export function subscribeStageActive(id: string, listener: ActiveListener): () => void {
  let set = listeners.get(id);
  if (!set) {
    set = new Set();
    listeners.set(id, set);
  }
  set.add(listener);

  // Sync current state immediately on subscribe
  const initial = activeStates.get(id) ?? id === currentActiveId;
  listener(initial);

  return () => {
    const currentSet = listeners.get(id);
    if (!currentSet) return;
    currentSet.delete(listener);
    if (currentSet.size === 0) {
      listeners.delete(id);
    }
  };
}

export function isStageActive(id: string): boolean {
  return activeStates.get(id) ?? id === currentActiveId;
}
