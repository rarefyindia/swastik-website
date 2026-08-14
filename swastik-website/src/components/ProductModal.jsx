import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, PackageSearch, PhoneCall, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';
import { company, slugify } from '../data/siteData';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              <X size={22} />
            </button>

            <div className={styles.imageSide}>
              <ImageWithFallback
                src={product ? `/images/machines/${slugify(product.name)}.jpg` : ''}
                alt={product?.name}
                className={styles.image}
                fallback={
                  <div className={styles.imagePlaceholder}>
                    <PackageSearch size={56} strokeWidth={1.3} />
                  </div>
                }
              />
            </div>

            <div className={styles.infoSide}>
              <span className={styles.category}>{product.categoryName}</span>
              <h2 className={styles.name}>{product.name}</h2>

              <table className={styles.specTable}>
                <tbody>
                  {product.capacity && (
                    <tr>
                      <td>Capacity</td>
                      <td>{product.capacity}</td>
                    </tr>
                  )}
                  <tr>
                    <td>Specifications</td>
                    <td>{product.specs}</td>
                  </tr>
                  <tr>
                    <td>Build</td>
                    <td>Food Grade Stainless Steel</td>
                  </tr>
                </tbody>
              </table>

              <p className={styles.desc}>
                Built at our Ajmer facility to the same SS304 and quality-control standard as every
                Swastik machine. Ask our sales team for a live demo, pricing and delivery timelines
                for your city.
              </p>

              <div className={styles.actions}>
                <Link to="/contact" className="btn btn-primary" onClick={onClose}>
                  <Mail size={17} /> Contact Sales
                </Link>
                <a href={`tel:${company.contact.phone1}`} className="btn btn-dark">
                  <PhoneCall size={17} /> <span className="btn-black-text">Call Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
