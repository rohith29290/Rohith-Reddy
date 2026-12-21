import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') {
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button, input, textarea, select, [role="button"]')) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced]);

  if (!enabled || !visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        transform: `translate3d(${pos.x - (hoveringInteractive ? 20 : 12)}px, ${pos.y - (hoveringInteractive ? 20 : 12)}px, 0)`,
        transition:
          'transform 90ms cubic-bezier(0.16, 1, 0.3, 1), width 180ms ease, height 180ms ease, opacity 180ms ease',
        width: hoveringInteractive ? 40 : 24,
        height: hoveringInteractive ? 40 : 24,
        borderRadius: '9999px',
        border: hoveringInteractive
          ? '1px solid rgba(59, 130, 246, 0.7)'
          : '1px solid rgba(245, 245, 245, 0.28)',
        backgroundColor: hoveringInteractive
          ? 'rgba(37, 99, 235, 0.08)'
          : 'transparent',
      }}
    />
  );
}
