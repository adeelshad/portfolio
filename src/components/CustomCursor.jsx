import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .spider-sense';

export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (e) => setFinePointer(e.matches);

    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const tick = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const isInteractive = Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR));
      setInteractive(isInteractive);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${
        interactive ? 'is-interactive' : ''
      } ${pressed ? 'is-pressed' : ''}`}
      aria-hidden="true"
    >
      <div ref={ringRef} className="custom-cursor__ring">
        <svg viewBox="0 0 40 40" className="custom-cursor__web">
          <circle cx="20" cy="20" r="17" />
          <path d="M20 3V10M20 30V37M3 20H10M30 20H37" />
          <path d="M8 8L13 13M27 27L32 32M32 8L27 13M13 27L8 32" />
        </svg>
      </div>
      <div ref={dotRef} className="custom-cursor__dot" />
    </div>
  );
}
