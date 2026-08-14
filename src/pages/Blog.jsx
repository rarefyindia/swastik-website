import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ImageIcon } from 'lucide-react';
import PageHero from '../components/PageHero';
import { blogPosts } from '../data/siteData';
import styles from './Blog.module.css';

const categories = ['All', 'Kitchen Automation', 'Machine Tips', 'Food Business', 'Maintenance'];

export default function Blog() {
  const [active, setActive] = useState('All');

  const filtered = useMemo(
    () => (active === 'All' ? blogPosts : blogPosts.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div>
      <PageHero eyebrow="Resources" title="Blog & Tips" align="center" />

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className={styles.filterBar}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${active === cat ? styles.filterActive : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((post) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={styles.card}
                >
                  <div className={styles.imagePlaceholder}>
                    <ImageIcon size={32} strokeWidth={1.4} />
                  </div>
                  <div className={styles.body}>
                    <span className={styles.tag}>{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className={styles.meta}>
                      <span><Calendar size={13} /> {post.date}</span>
                      <span><Clock size={13} /> {post.readTime}</span>
                    </div>
                    <button className={`${styles.readMore} btn-black-text`}>Read More →</button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
