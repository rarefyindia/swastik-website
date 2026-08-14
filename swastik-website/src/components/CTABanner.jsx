import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, PhoneCall } from 'lucide-react';
import { company } from '../data/siteData';
import styles from './CTABanner.module.css';

export default function CTABanner({
  heading = 'Visit Our Factory — Live Demo Absolutely Free',
  subtext = "See the machines run before you buy. No obligation, just an honest look at how they work.",
}) {
  return (
    <section className={styles.cta}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          {subtext && <p className={styles.subtext}>{subtext}</p>}
        </div>
        <div className={styles.actions}>
          <Link to="/contact" className="btn btn-dark">
            <CalendarCheck size={18} /> Book Visit
          </Link>
          <a href={`tel:${company.contact.phone1}`} className="btn">
            <PhoneCall size={18} className="btn-black-text" /> <span className="btn-black-text">Call Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
