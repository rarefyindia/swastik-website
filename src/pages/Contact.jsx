import React, { useState } from 'react';
import { Phone, MapPin, Instagram, MessageCircle, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionReveal from '../components/SectionReveal';
import { company } from '../data/siteData';
import styles from './Contact.module.css';

// NOTE FOR DEVELOPER: replace YOUR_FORM_ID with your Formspree form ID (see Career.jsx for setup notes).
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    const form = e.target;
    const data = new FormData(form);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div>
      <PageHero eyebrow="Contact" title="Get In Touch" subtitle="Questions about a machine, pricing, or a factory visit? We're here." />

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <SectionReveal>
            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.field}>
                <span>Name *</span>
                <input type="text" name="name" required placeholder="Your name" />
              </label>
              <label className={styles.field}>
                <span>Email *</span>
                <input type="email" name="email" required placeholder="you@example.com" />
              </label>
              <label className={styles.field}>
                <span>Phone *</span>
                <input type="tel" name="phone" required placeholder="10-digit mobile number" />
              </label>
              <label className={styles.field}>
                <span>Message *</span>
                <textarea name="message" rows={5} required placeholder="Tell us what you're looking for..." />
              </label>
              <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
                <Send size={17} /> {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && <p className={styles.successMsg}>Thanks — we'll get back to you shortly.</p>}
              {status === 'error' && <p className={styles.errorMsg}>Something went wrong. Please call us instead.</p>}
            </form>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className={styles.infoCard}>
              <div className={styles.infoItem}>
                <Phone size={20} className={styles.infoIcon} />
                <div>
                  <strong>Call Us</strong>
                  <p>
                    <a href={`tel:${company.contact.phone1}`}>{company.contact.phone1}</a>
                    {' / '}
                    <a href={`tel:${company.contact.phone2}`}>{company.contact.phone2}</a>
                  </p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <MapPin size={20} className={styles.infoIcon} />
                <div>
                  <strong>Visit Us</strong>
                  <p>{company.address}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Instagram size={20} className={styles.infoIcon} />
                <div>
                  <strong>Follow Us</strong>
                  <p>{company.contact.instagram}</p>
                </div>
              </div>
              <a
                href={`https://wa.me/91${company.contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className={`btn btn-whatsapp ${styles.waBtn}`}
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* MAP */}
      <section className={styles.mapSection}>
        <iframe
          title="Swastik Foods Machinery — Ajmer Location"
          src={company.mapEmbedSrc}
          width="100%"
          height="420"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* SERVICE CENTERS */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Service Network</span>
            <h2 className="section-heading">Service Centers</h2>
          </SectionReveal>
          <div className={styles.serviceGrid}>
            {company.serviceCenters.map((s) => (
              <div key={s.name} className={styles.serviceCard}>
                <MapPin size={22} className={styles.infoIcon} />
                <h3>{s.name}</h3>
                <p>{s.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
