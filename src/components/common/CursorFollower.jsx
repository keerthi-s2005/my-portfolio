import { useEffect, useRef } from 'react';

export default function CursorFollower() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onEnter = () => {
      dot.classList.add('hovered');
      ringEl.classList.add('hovered');
    };

    const onLeave = () => {
      dot.classList.remove('hovered');
      ringEl.classList.remove('hovered');
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const interactiveElements = () =>
      document.querySelectorAll('a, button, [role="button"], .filter-tab, .card, .glass-card');

    const attachHover = () => {
      interactiveElements().forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    attachHover();

    const animate = () => {
      const lerp = 0.12;
      ring.current.x += (pos.current.x - ring.current.x) * lerp;
      ring.current.y += (pos.current.y - ring.current.y) * lerp;

      if (dot) {
        dot.style.left = pos.current.x + 'px';
        dot.style.top = pos.current.y + 'px';
      }
      if (ringEl) {
        ringEl.style.left = ring.current.x + 'px';
        ringEl.style.top = ring.current.y + 'px';
      }
      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
