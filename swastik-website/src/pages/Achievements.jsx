import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Landmark, ShieldHalf, Factory, Hotel, BadgeCheck, Globe2, FileCheck2, Cog } from 'lucide-react';

import PageHero from '../components/PageHero';
import StatsCounter from '../components/StatsCounter';
import SectionReveal from '../components/SectionReveal';
import CTABanner from '../components/CTABanner';
import ImageWithFallback from '../components/ImageWithFallback';
import { company, famousClients, slugify } from '../data/siteData';
import styles from './Achievements.module.css';

const clientCategories = [
  { key: 'religious', label: 'Religious Institutions', icon: Landmark, items: famousClients.religious },
  { key: 'defence', label: 'Defence', icon: ShieldHalf, items: famousClients.defence },
  { key: 'industrial', label: 'Industrial', icon: Factory, items: famousClients.industrial },
  { key: 'hospitality', label: 'Hospitality', icon: Hotel, items: famousClients.hospitality },
];

export default function Achievements() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div>
      <PageHero
        eyebrow="Achievements"
        title="Our Achievements — A Legacy Built One Machine At A Time"
      />

      <StatsCounter stats={company.stats} />

      {/* FAMOUS CLIENTS */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Famous Clients</span>
            <h2 className="section-heading">Kitchens That Run On Swastik</h2>
          </SectionReveal>

          {clientCategories.map((cat, ci) => (
            <SectionReveal key={cat.key} delay={ci * 0.05} className={styles.categoryBlock}>
              <div>
                <div className={styles.categoryHeader}>
                  <cat.icon size={22} className={styles.categoryIcon} />
                  <h3>{cat.label}</h3>
                </div>
                <div className={styles.clientGrid}>
                  {cat.items.map((c) => (
                    <div key={c.name} className={styles.clientCard}>
                      <ImageWithFallback
                        src={`/images/clients/${slugify(c.name)}.jpg`}
                        alt={c.name}
                        className={styles.clientImage}
                        fallback={
                          <div className={styles.clientImagePlaceholder}>
                            <BadgeCheck size={30} strokeWidth={1.5} />
                          </div>
                        }
                      />
                      <strong>{c.name}</strong>
                      <span>{c.location}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* GOVERNMENT TENDERS */}
      <section className={`section ${styles.tenderSection}`}>
        <div className="container">
          <SectionReveal>
            <span className={styles.goldEyebrow}>Government & Institutional</span>
            <h2 className={styles.tenderHeading}>25+ States, Annual Tenders, Government Approved</h2>
          </SectionReveal>
          <div className={styles.tenderGrid}>
            <div className={styles.tenderBox}>
              <FileCheck2 size={26} className={styles.tenderIcon} />
              <strong>25+ States</strong>
              <span>Government supply coverage</span>
            </div>
            <div className={styles.tenderBox}>
              <FileCheck2 size={26} className={styles.tenderIcon} />
              <strong>Annual Tenders</strong>
              <span>Regularly bid & fulfilled</span>
            </div>
            <div className={styles.tenderBox}>
              <FileCheck2 size={26} className={styles.tenderIcon} />
              <strong>Govt. Approved</strong>
              <span>Vendor for institutional supply</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL */}
      <section className={`section ${styles.intlSection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">International Presence</span>
            <h2 className="section-heading">Beyond India</h2>
          </SectionReveal>
          <div className={styles.intlGrid}>
            {company.international.map((c) => (
              <div key={c} className={styles.intlCard}>
                <Globe2 size={26} className={styles.tenderIcon} />
                <strong>{c}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Certifications</span>
            <h2 className="section-heading">Independently Verified</h2>
          </SectionReveal>
          <div className={styles.certGrid}>
            {company.certifications.map((cert) => (
              <button key={cert.name} className={styles.certCard} onClick={() => setLightbox(cert)}>
                <ImageWithFallback
                  src={`/images/certificates/${slugify(cert.name)}.jpg`}
                  alt={cert.name}
                  className={styles.certImage}
                  fallback={<BadgeCheck size={34} strokeWidth={1.4} className={styles.tenderIcon} />}
                />
                <span>{cert.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Join 10,000+ Customers Who Trust Swastik"
        subtext="From single-machine kitchens to multi-unit institutional supply — we've got a fit for your scale."
      />

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className={styles.lightboxCard}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.lightboxClose} onClick={() => setLightbox(null)} aria-label="Close">
                <X size={20} />
              </button>
              <ImageWithFallback
                src={`/images/certificates/${slugify(lightbox.name)}.jpg`}
                alt={lightbox.name}
                className={styles.lightboxImageReal}
                fallback={<div className={styles.lightboxImage}><Cog size={64} strokeWidth={1.2} /></div>}
              />
              <h3>{lightbox.name}</h3>
              <p>{lightbox.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
