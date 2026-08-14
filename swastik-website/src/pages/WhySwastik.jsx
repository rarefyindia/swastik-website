import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Award, Layers, Wrench, Building2, MapPinned, X, BadgeCheck, Cog, CheckCircle2 } from 'lucide-react';

import PageHero from '../components/PageHero';
import StatsCounter from '../components/StatsCounter';
import SectionReveal from '../components/SectionReveal';
import CTABanner from '../components/CTABanner';
import ImageWithFallback from '../components/ImageWithFallback';
import { company, slugify } from '../data/siteData';
import styles from './WhySwastik.module.css';

const reasons = [
  { icon: ShieldCheck, title: '15+ Years', desc: 'Over a decade and a half building machines Indian kitchens depend on daily.' },
  { icon: Award, title: 'ISO Certified', desc: 'ISO 9001:2015, RITES, NABL and OEM certified manufacturing.' },
  { icon: Layers, title: 'SS304 Steel', desc: 'Food-grade stainless steel across every machine that touches food.' },
  { icon: Wrench, title: 'Best After Sales', desc: 'Dedicated service centers and a responsive technical team.' },
  { icon: Building2, title: 'Under One Roof', desc: 'Design, fabrication, assembly and testing all done in-house at Ajmer.' },
  { icon: MapPinned, title: 'Pan India Service', desc: '25+ states covered, with international reach in the US & Canada.' },
];

const checkpoints = [
  'SS304 Food Grade Steel',
  'Godrej Motors',
  'Siemens / L&T Electrical Parts',
  '100% Tested Before Dispatch',
  'Built for a 10 Year Working Life',
  'ISO-Documented Manufacturing Process',
];

export default function WhySwastik() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div>
      <PageHero
        eyebrow="Why Swastik"
        title="Why 10,000+ Kitchens Trust Swastik"
        subtitle="Fifteen years of building machines that keep running long after the warranty ends."
      />

      <StatsCounter stats={company.stats} />

      {/* 6 REASONS */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">The Fundamentals</span>
            <h2 className="section-heading">Six Reasons, No Fluff</h2>
          </SectionReveal>
          <div className={styles.reasonGrid}>
            {reasons.map((r, i) => (
              <SectionReveal key={r.title} delay={i * 0.06}>
                <div className={styles.reasonCard}>
                  <r.icon size={30} className={styles.reasonIcon} strokeWidth={1.7} />
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY PROMISE */}
      <section className={`section ${styles.qualitySection}`}>
        <div className="container">
          <SectionReveal>
            <span className={styles.goldEyebrow}>Quality Promise</span>
            <h2 className={styles.qualityHeading}>Zero Compromise. Every Single Time.</h2>
            <p className={styles.qualityText}>
              Every machine that leaves our Ajmer facility goes through the same checklist —
              regardless of whether it's headed to a roadside dhaba or a defence kitchen.
            </p>
          </SectionReveal>
          <div className={styles.checkGrid}>
            {checkpoints.map((c, i) => (
              <SectionReveal key={c} delay={i * 0.05}>
                <div className={styles.checkItem}>
                  <CheckCircle2 size={22} className={styles.checkIcon} />
                  <span>{c}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className={`section ${styles.certSection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Verified & Certified</span>
            <h2 className="section-heading">Certifications</h2>
            <p className="section-sub">Click any certificate to view it up close.</p>
          </SectionReveal>
          <div className={styles.certGrid}>
            {company.certifications.map((cert, i) => (
              <SectionReveal key={cert.name} delay={i * 0.07}>
                <button className={styles.certCard} onClick={() => setLightbox(cert)}>
                  <ImageWithFallback
                    src={`/images/certificates/${slugify(cert.name)}.jpg`}
                    alt={cert.name}
                    className={styles.certImage}
                    fallback={
                      <div className={styles.certImagePlaceholder}>
                        <BadgeCheck size={40} strokeWidth={1.4} />
                      </div>
                    }
                  />
                  <h3>{cert.name}</h3>
                </button>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE NETWORK */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Service Network</span>
            <h2 className="section-heading">Support Where You Need It</h2>
          </SectionReveal>
          <div className={styles.serviceGrid}>
            {company.serviceCenters.map((s, i) => (
              <SectionReveal key={s.name} delay={i * 0.08}>
                <div className={styles.serviceCard}>
                  <MapPinned size={24} className={styles.reasonIcon} />
                  <h3>{s.name}</h3>
                  <p>{s.address}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Still Not Convinced? Visit Our Factory."
        subtext="Come see the fabrication floor, watch a live demo, and talk to the people who'll service your machine."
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
                fallback={
                  <div className={styles.lightboxImage}>
                    <Cog size={64} strokeWidth={1.2} />
                  </div>
                }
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
