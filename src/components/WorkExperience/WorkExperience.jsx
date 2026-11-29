import { useState, useEffect, useRef } from 'react';
import styles from './WorkExperience.module.css';
import workExperience from '../../data/workExperience.json';

export const WorkExperience = () => {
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
      id="work-experience"
    >
      <div className={styles.header}>
        <span className={styles.tagline}>Practical Experience</span>
        <h2 className={styles.title}>Work Experience</h2>
        <div className={styles.titleUnderline}></div>
        <p className={styles.subtitle}>
          Six-month IT internship supporting school operations, infrastructure, and educational technology solutions
        </p>
      </div>

      <div className={styles.timeline}>
        {workExperience.map((item, idx) => (
          <article key={idx} className={styles.experienceCard}>
            <div className={styles.cardTop}>
              <div className={styles.roleBlock}>
                <span className={styles.roleBadge}>Completed Internship</span>
                <h3 className={styles.roleTitle}>{item.role}</h3>
                <p className={styles.orgName}>
                  {item.organization} — {item.location}
                </p>
              </div>
              <div className={styles.periodBadge}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{item.period}</span>
              </div>
            </div>

            <p className={styles.summary}>{item.summary}</p>

            <div className={styles.columns}>
              <div className={styles.responsibilitiesBlock}>
                <h4 className={styles.subHeading}>Key Responsibilities &amp; Activities</h4>
                <ul className={styles.responsibilitiesList}>
                  {item.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className={styles.responsibilityItem}>
                      <svg
                        className={styles.checkIcon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M20 6L9 17L4 12" />
                      </svg>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.projectsBlock}>
                <h4 className={styles.subHeading}>Solutions Developed &amp; Supported</h4>
                <div className={styles.internshipProjectsGrid}>
                  {item.projects.map((proj, pIdx) => (
                    <div key={pIdx} className={styles.internshipProjectCard}>
                      <h5 className={styles.projectTitle}>{proj.title}</h5>
                      <p className={styles.projectDesc}>{proj.description}</p>
                      <div className={styles.tagList}>
                        {proj.tags.map((tag, tIdx) => (
                          <span key={tIdx} className={styles.tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
