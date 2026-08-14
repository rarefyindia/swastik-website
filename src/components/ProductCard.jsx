import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { slugify } from '../data/siteData';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onView }) {
  return (
    <motion.article
      className={styles.card}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className={styles.imageWrap}>
        <ImageWithFallback
          src={`/images/machines/${slugify(product.name)}.jpg`}
          alt={product.name}
          className={styles.image}
          fallback={
            <div className={styles.imagePlaceholder}>
              <PackageSearch size={38} strokeWidth={1.5} />
            </div>
          }
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        {product.capacity && <p className={styles.capacity}>{product.capacity}</p>}
        <p className={styles.specs}>{product.specs}</p>
        <button className={styles.viewBtn} onClick={() => onView(product)}>
          View Details
        </button>
      </div>
    </motion.article>
  );
}
