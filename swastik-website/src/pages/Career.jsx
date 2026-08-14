import React, { useState } from 'react';
import { TrendingUp, HeartHandshake, Wallet, GraduationCap, MapPin, Briefcase, Building, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionReveal from '../components/SectionReveal';
import { jobOpenings } from '../data/siteData';
import styles from './Career.module.css';

const perks = [
  { icon: TrendingUp, title: 'Growth Opportunities', desc: 'Move up as the company grows — many of our leads started on the factory floor.' },
  { icon: HeartHandshake, title: 'Supportive Team', desc: 'A close-knit team of ~40 people across sales, technical, factory and accounts.' },
  { icon: Wallet, title: 'Competitive Salary', desc: 'Fair pay benchmarked to the Ajmer manufacturing market.' },
  { icon: GraduationCap, title: 'Learn & Grow', desc: 'Hands-on training on real manufacturing and food-machinery systems.' },
];

// NOTE FOR DEVELOPER:
// Replace YOUR_FORM_ID below with your actual Formspree endpoint ID.
// Sign up free at https://formspree.io, create a form, and paste the ID here.
// Formspree will forward submissions (including the resume file) straight to your inbox.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

export default function Career() {
  const [selectedJob, setSelectedJob] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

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
      <PageHero eyebrow="Careers" title="Join Our Team" subtitle="Build the machines that run India's kitchens." />

      {/* WHY WORK HERE */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Why Work Here</span>
            <h2 className="section-heading">What You Get</h2>
          </SectionReveal>
          <div className={styles.perkGrid}>
            {perks.map((p, i) => (
              <SectionReveal key={p.title} delay={i * 0.07}>
                <div className={styles.perkCard}>
                  <p.icon size={28} className={styles.perkIcon} strokeWidth={1.7} />
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* OPENINGS */}
      <section className={`section ${styles.openingsSection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Current Openings</span>
            <h2 className="section-heading">Open Positions</h2>
          </SectionReveal>
          <div className={styles.jobList}>
            {jobOpenings.map((job, i) => (
              <SectionReveal key={job.id} delay={i * 0.06}>
                <div className={styles.jobCard}>
                  <div>
                    <h3>{job.title}</h3>
                    <div className={styles.jobTags}>
                      <span><Briefcase size={13} /> {job.type}</span>
                      <span><MapPin size={13} /> {job.location}</span>
                      <span><Building size={13} /> {job.department}</span>
                    </div>
                  </div>
                  <button
                    className={`${styles.applyBtn} btn-black-text`}
                    onClick={() => {
                      setSelectedJob(job.title);
                      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Apply Now
                  </button>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="section" id="application-form">
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Apply</span>
            <h2 className="section-heading">Application Form</h2>
            <p className="section-sub">Fill this in and we'll get back to you within a few working days.</p>
          </SectionReveal>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Full Name *</span>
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
                <span>Position Applied For *</span>
                <select name="position" required value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)}>
                  <option value="">Select a position</option>
                  {jobOpenings.map((j) => (
                    <option key={j.id} value={j.title}>{j.title}</option>
                  ))}
                  <option value="Other">Other / Not Listed</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Experience (Years)</span>
                <input type="text" name="experience" placeholder="e.g. 3 years" />
              </label>
              <label className={styles.field}>
                <span>Resume (PDF or DOC) *</span>
                <input type="file" name="resume" accept=".pdf,.doc,.docx" required />
              </label>
            </div>

            <label className={styles.fieldFull}>
              <span>Cover Letter</span>
              <textarea name="message" rows={5} placeholder="Tell us why you'd be a good fit..." />
            </label>

            <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
              <Send size={17} /> {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
            </button>

            {status === 'success' && (
              <p className={styles.successMsg}>Thanks! Your application has been sent — we'll be in touch.</p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg}>
                Something went wrong. Please try again, or call us at 9773384302.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
