'use client';

type ActiveListener = (active: boolean) => void;

const stageElements = new Map<string, HTMLElement>();
const visibleRatios = new Map<string, number>();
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

  // Pick section with highest IntersectionObserver ratio (zero getBoundingClientRect() during scroll)
  let bestId: string | null = null;
  let bestRatio = 0;

  stageElements.forEach((_, id) => {
    const ratio = visibleRatios.get(id) ?? 0;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestId = id;
    }
  });

  if (!bestId && stageElements.size > 0) {
    bestId = currentActiveId ?? Array.from(stageElements.keys())[0];
  }

  if (bestId && bestId === currentActiveId && activeStates.get(bestId) === true) {
    return;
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
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const id = (entry.target as HTMLElement).id;
          if (id) {
            visibleRatios.set(id, entry.intersectionRatio);
          }
        }
        scheduleEvaluate();
      },
      { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] }
    );
  }

  if (!globalListenersAttached) {
    globalListenersAttached = true;
    document.addEventListener('visibilitychange', scheduleEvaluate);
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
    visibleRatios.delete(id);
    activeStates.delete(id);

    if (stageElements.size === 0) {
      observer?.disconnect();
      observer = null;
      if (globalListenersAttached) {
        globalListenersAttached = false;
        document.removeEventListener('visibilitychange', scheduleEvaluate);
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
