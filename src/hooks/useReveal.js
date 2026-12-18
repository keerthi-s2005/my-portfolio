import { useEffect, useRef } from 'react';

let sharedObserver = null;
const callbacks = new WeakMap();

function getObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') {
    return sharedObserver;
  }
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('is-visible');
          const cb = callbacks.get(el);
          if (cb) {
            cb();
            callbacks.delete(el);
          }
          sharedObserver.unobserve(el);
        }
      }
    },
    { rootMargin: '0px 0px 60px 0px', threshold: 0.01 }
  );
  return sharedObserver;
}

/**
 * Attaches a shared IntersectionObserver reveal transition to an element ref.
 */
export function useReveal(delayMs = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }

    if (delayMs > 0) {
      el.style.transitionDelay = `${delayMs}ms`;
    }

    const observer = getObserver();
    if (observer) {
      callbacks.set(el, () => {
        if (delayMs > 0) {
          // Clear inline delay after reveal so hover transitions remain snappy
          setTimeout(() => {
            if (el) el.style.transitionDelay = '';
          }, delayMs + 350);
        }
      });
      observer.observe(el);
    }

    return () => {
      if (observer && el) {
        observer.unobserve(el);
        callbacks.delete(el);
      }
    };
  }, [delayMs]);

  return ref;
}
