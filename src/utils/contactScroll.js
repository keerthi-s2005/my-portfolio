export function scrollToContactForm(e) {
  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
  }
  const section = document.getElementById('contact');
  if (!section) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  section.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });

  const focusInput = () => {
    const input = document.getElementById('contact-name');
    if (input && typeof input.focus === 'function') {
      input.focus({ preventScroll: true });
    }
  };

  if (prefersReduced) {
    focusInput();
  } else {
    setTimeout(focusInput, 450);
  }
}
