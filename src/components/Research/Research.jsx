import { useState, useEffect, useRef } from 'react';
import styles from './Research.module.css';
import publications from '../../data/publications.json';

export const Research = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.container} ${isVisible ? styles.visible : ''}`}
      id="research"
    >
      <div className={styles.header}>
        <span className={styles.tagline}>Academic Work</span>
        <h2 className={styles.title}>Research &amp; Publications</h2>
        <div className={styles.titleUnderline}></div>
        <p className={styles.subtitle}>
          Undergraduate research papers accepted and published in the Horizon Interdisciplinary Research Symposium (HIRS) 2025 proceedings
        </p>
      </div>

      <div className={styles.grid}>
        {publications.map((pub, idx) => (
          <article key={idx} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.typeBadge}>{pub.type}</span>
              <span className={styles.statusBadge}>{pub.status}</span>
            </div>

            <h3 className={styles.pubTitle}>{pub.title}</h3>

            <div className={styles.metaList}>
              <div className={styles.metaItem}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span>{pub.venue}</span>
              </div>
              <div className={styles.metaItem}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{pub.author}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Research;
