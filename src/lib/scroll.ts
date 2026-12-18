export function scrollToSection(selector: string) {
  if (typeof window === 'undefined') return;

  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({
      behavior: 'smooth',
      block: isMobile ? 'start' : 'center',
    });
  }
}
