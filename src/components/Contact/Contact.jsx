import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [hoveredSocial, setHoveredSocial] = useState(null);

  const socialLinks = [
    {
      name: 'Email',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      label: 'tharushinimnadi.k@gmail.com',
      href: 'mailto:tharushinimnadi.k@gmail.com',
      color: '#EA4335'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
      label: 'linkedin.com/in/tharushinimnadi19',
      href: 'https://www.linkedin.com/in/tharushinimnadi19/',
      color: '#0077B5'
    },
    {
      name: 'GitHub',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      label: 'github.com/tharushi1019',
      href: 'https://github.com/tharushi1019',
      color: '#333'
    }
  ];

  return (
    <footer id='contact' className={styles.container}>
      <div className={styles.content}>
        {/* Header Section */}
        <div className={styles.header}>
          <span className={styles.tagline}>Get In Touch</span>
          <h2 className={styles.title}>Let's Work Together</h2>
          <p className={styles.subtitle}>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        {/* Contact Cards */}
        <div className={styles.contactGrid}>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target={link.name !== 'Email' ? '_blank' : undefined}
              rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
              className={styles.contactCard}
              onMouseEnter={() => setHoveredSocial(index)}
              onMouseLeave={() => setHoveredSocial(null)}
              style={{ '--color': link.color }}
            >
              <div className={styles.cardIcon}>
                {link.icon}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{link.name}</h3>
                <p className={styles.cardLabel}>{link.label}</p>
              </div>
              <div className={styles.cardArrow}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
              {hoveredSocial === index && <div className={styles.cardGlow}></div>}
            </a>
          ))}
        </div>

        {/* Quick Contact CTA */}
        <div className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <h3 className={styles.ctaTitle}>Ready to start a project?</h3>
              <p className={styles.ctaText}>
                Let's create something amazing together. Drop me a message and I'll get back to you as soon as possible.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a href="mailto:tharushinimnadi.k@gmail.com" className={styles.ctaButton}>
                <span>Send Message</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Tharushi_Nimnadi_CV.pdf`}
                download="Tharushi_Nimnadi_CV.pdf"
                className={`${styles.ctaButton} ${styles.cvButton}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.footer}>
          <div className={styles.footerContent}>
            <div className={styles.footerLeft}>
              <p className={styles.footerText}>
                Built with <span className={styles.heart}>❤️</span> using React.js
              </p>
            </div>
            <div className={styles.footerRight}>
              <p className={styles.copyright}>
                © {new Date().getFullYear()} Tharushi Nimnadi. All rights reserved.
              </p>
            </div>
          </div>
          
          {/* Scroll to Top Button */}
          <button
            type="button" 
            className={styles.scrollTop}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 15l-6-6-6 6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className={styles.bgShape1}></div>
      <div className={styles.bgShape2}></div>
    </footer>
  );
};

export default Contact;