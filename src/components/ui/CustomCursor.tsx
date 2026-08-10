'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 260, damping: 30 });
  const springY = useSpring(y, { stiffness: 260, damping: 30 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 14);
      y.set(event.clientY - 14);
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed z-50 hidden h-7 w-7 rounded-full border border-signal/60 mix-blend-screen shadow-[0_0_32px_rgba(142,230,209,.35)] md:block"
    />
  );
}
