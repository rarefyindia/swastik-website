import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { productCategories, allProducts } from '../data/siteData';
import styles from './Products.module.css';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return allProducts;
    return allProducts.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <PageHero
        eyebrow="Product Catalogue"
        title="Our Products"
        subtitle="50+ Machines — Engineered for Performance"
      />

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className={styles.filterBar}>
            <button
              className={`${styles.filterBtn} ${activeCategory === 'all' ? styles.filterActive : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Products
            </button>
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductCard product={product} onView={setSelectedProduct} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className={styles.empty}>No machines found in this category yet.</p>
          )}
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
