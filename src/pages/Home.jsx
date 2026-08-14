import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck, Award, Wrench, MapPinned, PackageSearch } from 'lucide-react';

import StatsCounter from '../components/StatsCounter';
import SectionReveal from '../components/SectionReveal';
import CTABanner from '../components/CTABanner';
import ImageWithFallback from '../components/ImageWithFallback';
import { company, famousClients, allProducts, featuredProductNames, slugify } from '../data/siteData';
import styles from './Home.module.css';

const whyBoxes = [
  { icon: ShieldCheck, title: '15+ Years', desc: 'Manufacturing experience trusted across India.' },
  { icon: Award, title: 'ISO Certified', desc: 'ISO 9001:2015, RITES, NABL & OEM certified.' },
  { icon: Wrench, title: 'Best After Sales', desc: 'Service centers in Ajmer, Mumbai & Kolkata.' },
  { icon: MapPinned, title: 'Pan India', desc: 'Installed in 25+ states, plus US & Canada.' },
];

const allClients = [
  ...famousClients.religious,
  ...famousClients.defence,
  ...famousClients.industrial,
  ...famousClients.hospitality,
];

export default function Home() {
  const featured = allProducts.filter((p) => featuredProductNames.includes(p.name));

  return (
    <div>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroShapeOne} />
          <div className={styles.heroShapeTwo} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <motion.span
            className={styles.heroEyebrow}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {company.tagline}
          </motion.span>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            India's Original Roti Making Machine Manufacturer
          </motion.h1>
          <motion.p
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
          >
            15+ Years of Trust &nbsp;|&nbsp; ISO 9001:2015 Certified &nbsp;|&nbsp; Pan India &amp; International
          </motion.p>
          <motion.div
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
          >
            <Link to="/products" className="btn btn-primary">
              Explore Machines <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline-gold">
              Contact Sales
            </Link>
          </motion.div>
        </div>
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={26} />
        </motion.div>
      </section>

      {/* STATS */}
      <StatsCounter stats={company.stats} />

      {/* FEATURED MACHINES */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Best Sellers</span>
            <h2 className="section-heading">Our Most Trusted Machines</h2>
            <p className="section-sub">
              The three models that power most of the kitchens we serve — from restaurants to
              large institutions.
            </p>
          </SectionReveal>

          <div className={styles.featuredGrid}>
            {featured.map((p, i) => (
              <SectionReveal key={p.id} delay={i * 0.1}>
                <motion.div
                  className={styles.featuredCard}
                  whileHover={{ y: -10, rotateX: 3, rotateY: -3 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <div className={styles.featuredImage}>
                    <ImageWithFallback
                      src={`/images/machines/${slugify(p.name)}.jpg`}
                      alt={p.name}
                      className={styles.featuredImageReal}
                      fallback={<PackageSearch size={40} strokeWidth={1.4} />}
                    />
                  </div>
                  <div className={styles.featuredBody}>
                    <h3>{p.name}</h3>
                    {p.capacity && <p className={styles.featuredCapacity}>{p.capacity}</p>}
                    <p className={styles.featuredSpecs}>{p.specs}</p>
                    <Link to="/products" className={styles.featuredLink}>
                      View Details <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SWASTIK */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Why Swastik</span>
            <h2 className="section-heading">Built On A Simple Promise</h2>
          </SectionReveal>
          <div className={styles.whyGrid}>
            {whyBoxes.map((box, i) => (
              <SectionReveal key={box.title} delay={i * 0.08}>
                <div className={styles.whyBox}>
                  <box.icon size={32} className={styles.whyIcon} strokeWidth={1.7} />
                  <h3>{box.title}</h3>
                  <p>{box.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className={`section ${styles.trustedSection}`}>
        <div className="container">
          <SectionReveal>
            <span className={`eyebrow ${styles.goldEyebrow}`}>Trusted By</span>
            <h2 className={styles.trustedHeading}>
              From Temples To Defence Kitchens To Five-Star Hotels
            </h2>
          </SectionReveal>
          <div className={styles.clientGrid}>
            {allClients.map((c, i) => (
              <SectionReveal key={c.name} delay={(i % 6) * 0.05}>
                <div className={styles.clientCard}>
                  <ImageWithFallback
                    src={`/images/clients/${slugify(c.name)}.jpg`}
                    alt={c.name}
                    className={styles.clientLogoImg}
                    fallback={null}
                  />
                  <span className={styles.clientName}>{c.name}</span>
                  <span className={styles.clientLocation}>{c.location}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </div>
  );
}
