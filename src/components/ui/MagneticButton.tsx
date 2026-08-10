'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function MagneticButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
}) {
  const className =
    variant === 'primary'
      ? 'rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-obsidian shadow-glow transition hover:bg-white'
      : 'rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-ivory backdrop-blur transition hover:border-signal/50 hover:text-signal';

  return (
    <motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} href={href} className={className}>
      {children}
    </motion.a>
  );
}
