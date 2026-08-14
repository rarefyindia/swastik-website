import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { company, navLinks } from '../data/siteData';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <h3 className={styles.brand}>
            Swastik <span className={styles.accent}>Foods Machinery</span>
          </h3>
          <p className={styles.tagline}>{company.tagline}</p>
          <div className={styles.social}>
            <a href="https://www.instagram.com/swastikfoodsmachinery/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://www.facebook.com/swastikfoodsmachine/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://www.youtube.com/@SwastikFoodsMachinery" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact</h4>
          <ul className={styles.contactList}>
            <li>
              <Phone size={16} />
              <span>
                <a href={`tel:${company.contact.phone1}`}>{company.contact.phone1}</a>
                {' / '}
                <a href={`tel:${company.contact.phone2}`}>{company.contact.phone2}</a>
              </span>
            </li>
            <li>
              <MapPin size={16} />
              <span>{company.address}</span>
            </li>
            <li>
              <Instagram size={16} />
              <span>{company.contact.instagram}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <span>© {year} Swastik Foods Machinery. All rights reserved.</span>
          <span>Ajmer, Rajasthan, India</span>
        </div>
      </div>
    </footer>
  );
}
