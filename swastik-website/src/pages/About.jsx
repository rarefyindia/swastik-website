import React from 'react';
import { Factory, ClipboardCheck, FlaskConical, PackageCheck, Truck, Hammer, Award, Users2, MapPinned, Layers } from 'lucide-react';

import PageHero from '../components/PageHero';
import SectionReveal from '../components/SectionReveal';
import ImageWithFallback from '../components/ImageWithFallback';
import { company, slugify } from '../data/siteData';
import styles from './About.module.css';

const highlights = [
  { icon: Award, label: '15+ Years', sub: 'In business' },
  { icon: Layers, label: '50+ Products', sub: 'In our catalogue' },
  { icon: MapPinned, label: 'Pan India', sub: '25+ states served' },
  { icon: ClipboardCheck, label: 'ISO Certified', sub: '9001:2015' },
];

const facility = [
  { icon: Hammer, title: 'Fabrication', desc: 'Raw SS304 sheets cut and shaped in-house.' },
  { icon: Factory, title: 'Assembly', desc: 'Components assembled by trained factory staff.' },
  { icon: ClipboardCheck, title: 'Quality Check', desc: 'Every unit checked against build specifications.' },
  { icon: FlaskConical, title: 'Testing', desc: 'Live-run testing before a machine is approved.' },
  { icon: PackageCheck, title: 'Packaging', desc: 'Secure packaging built for long-distance transit.' },
  { icon: Truck, title: 'Delivery', desc: 'Dispatched pan-India with service center support.' },
];

export default function About() {
  return (
    <div>
      <PageHero eyebrow="About Us" title="About Swastik Foods Machinery" />

      {/* OUR STORY */}
      <section className="section">
        <div className={`container ${styles.storyGrid}`}>
          <SectionReveal>
            <div className={styles.storyText}>
              <span className="eyebrow">Our Story</span>
              <p>
                Swastik Foods Machinery started in Ajmer, Rajasthan, over 15 years ago with a
                focused idea: build roti-making machines that could handle real kitchen volume
                without breaking down. That focus on reliability is still what the company is
                built around today.
              </p>
              <p>
                What began as a small workshop has grown into a team of around 40 people covering
                sales, technical support, factory production and accounts — all working out of our
                Ajmer facility.
              </p>
              <p>
                Over the years, our machines have found their way into temple kitchens, defence
                establishments, hotel chains and thousands of small and mid-sized food businesses
                across more than 25 states, with a growing presence in the US and Canada.
              </p>
              <p>
                We also run a sister company, Sarveshwar Machinery & Tools, founded in 2001,
                which focuses on large-scale kitchen machinery for institutional clients.
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <div className={styles.highlightGrid}>
              {highlights.map((h) => (
                <div key={h.label} className={styles.highlightBox}>
                  <h.icon size={26} className={styles.highlightIcon} strokeWidth={1.7} />
                  <strong>{h.label}</strong>
                  <span>{h.sub}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className={`section ${styles.mvvSection}`}>
        <div className="container">
          <div className={styles.mvvGrid}>
            <SectionReveal>
              <div className={styles.mvvCard}>
                <h3>Mission</h3>
                <p>Build kitchen machinery that Indian food businesses can depend on every single day, without exception.</p>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <div className={styles.mvvCard}>
                <h3>Vision</h3>
                <p>To be the name Indian kitchens think of first when they need machinery that just works, at any scale.</p>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className={styles.mvvCard}>
                <h3>Values</h3>
                <p>Honest specs, real after-sales support, and machines built to outlast their warranty.</p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* FACILITY */}
      <section className={`section ${styles.facilitySection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Our Facility</span>
            <h2 className="section-heading">From Raw Steel To Ready Machine</h2>
          </SectionReveal>
          <div className={styles.facilityGrid}>
            {facility.map((f, i) => (
              <SectionReveal key={f.title} delay={i * 0.06}>
                <div className={styles.facilityCard}>
                  <f.icon size={24} className={styles.facilityIcon} strokeWidth={1.7} />
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SISTER COMPANY */}
      <section className={styles.sisterSection}>
        <div className={`container ${styles.sisterInner}`}>
          <SectionReveal>
            <span className={styles.sisterEyebrow}>Sister Company</span>
            <h2 className={styles.sisterHeading}>{company.sisterCompany.name}</h2>
            <p className={styles.sisterText}>
              Founded in {company.sisterCompany.founded}, focused on large kitchen machinery for
              institutional and industrial clients.
            </p>
            <div className={styles.sisterHighlights}>
              <div>
                <strong>{company.sisterCompany.founded}</strong>
                <span>Founded</span>
              </div>
              <div>
                <strong>{company.sisterCompany.specialization}</strong>
                <span>Specialization</span>
              </div>
              <div>
                <strong>{company.sisterCompany.location}</strong>
                <span>Location</span>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section">
        <div className={`container ${styles.founderGrid}`}>
          <SectionReveal>
            <div className={styles.founderImageWrap}>
              <ImageWithFallback
                src={company.founder.image}
                alt={company.founder.name}
                className={styles.founderImageReal}
                fallback={
                  <div className={styles.founderImagePlaceholder}>
                    <Users2 size={48} strokeWidth={1.3} />
                  </div>
                }
              />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <div>
              <h2 className={styles.founderName}>{company.founder.name}</h2>
              <span className={styles.founderTitle}>{company.founder.title}</span>
              {company.founder.bio.map((p, i) => (
                <p key={i} className={styles.founderBio}>{p}</p>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* TEAM */}
      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <SectionReveal>
            <span className="eyebrow">Our Team</span>
            <h2 className="section-heading">The People Behind Swastik</h2>
          </SectionReveal>

          <div className={styles.teamGrid}>
            {company.team.leadership.map((member, i) => (
              <SectionReveal key={member.name} delay={(i % 6) * 0.05}>
                <div className={styles.leaderCard}>
                  <ImageWithFallback
                    src={member.image || `/images/team/${slugify(member.name)}.jpg`}
                    alt={member.name}
                    className={styles.leaderImageReal}
                    fallback={
                      <div className={styles.leaderImagePlaceholder}>
                        <Users2 size={32} strokeWidth={1.4} />
                      </div>
                    }
                  />
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </div>
              </SectionReveal>
            ))}
          </div>

          <div className={styles.deptGrid}>
            {company.team.departments.map((d) => (
              <div key={d.label} className={styles.deptBox}>
                <strong>{d.count}</strong>
                <span>{d.label}</span>
              </div>
            ))}
          </div>
          <p className={styles.teamNote}>
            Our team of {company.team.total} continues to grow — this grid can be expanded as more members join.
          </p>
        </div>
      </section>
    </div>
  );
}
