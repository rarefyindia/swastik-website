import React from 'react';
import { motion } from 'framer-motion';

/**
 * Wraps any block of content so it fades + slides in once when it scrolls into view.
 * Usage: <SectionReveal><div>...</div></SectionReveal>
 */
export default function SectionReveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
