import React from 'react';
import { motion } from 'framer-motion';
import styles from './PageHero.module.css';

/**
 * Standard dark-gradient hero used at the top of every inner page.
 */
export default function PageHero({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <section className={styles.hero} data-align={align}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
