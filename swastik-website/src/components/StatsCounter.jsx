import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import styles from './StatsCounter.module.css';

function Counter({ value, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);
  const [blurring, setBlurring] = useState(false);

  useEffect(() => {
    if (!inView) return;
    setBlurring(true);
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setBlurring(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`${styles.number} ${blurring ? styles.blurring : ''}`}>
      {display.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

/**
 * Renders the 4 (or fewer) brand stats as animated counters, 0 -> target, with a
 * subtle motion-blur while counting. Pass `variant="dark"` (default) or "light".
 */
export default function StatsCounter({ stats, variant = 'dark' }) {
  return (
    <section className={`${styles.wrap} ${variant === 'light' ? styles.light : ''}`}>
      <div className={`container ${styles.grid}`}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <Counter value={s.value} suffix={s.suffix} />
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
