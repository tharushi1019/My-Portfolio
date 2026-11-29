import React, { useState, useEffect, useRef } from 'react';
import styles from './About.module.css';
import services from '../../data/services.json';
import projects from '../../data/projects.json';
import history from '../../data/history.json';
import { getImageUrl } from '../../utils';

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('services');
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
      id="about"
    >
      <div className={styles.header}>
        <span className={styles.tagline}>Get To Know More</span>
        <h2 className={styles.title}>About Me</h2>
        <div className={styles.titleUnderline}></div>
        <p className={styles.subtitle}>
          Software Developer | Web Development | AI-Powered Applications
        </p>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>🎓</div>
          <div className={styles.statContent}>
            <h3>Education</h3>
            <p>BSc (Hons) IT</p>
            <span>Horizon Campus, Malabe</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📊</div>
          <div className={styles.statContent}>
            <h3>Provisional GPA</h3>
            <p>3.81 / 4.00</p>
            <span>Awaiting Senate Approval</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>🚀</div>
          <div className={styles.statContent}>
            <h3>Projects</h3>
            <p>{projects.length} Projects</p>
            <span>Web, AI &amp; EdTech</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📜</div>
          <div className={styles.statContent}>
            <h3>Certifications</h3>
            <p>{history.length} Certifications</p>
            <span>Web, AI &amp; Systems</span>
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <div className={styles.bioSection}>
        <div className={styles.bioImage}>
          <img 
            src={getImageUrl("about/aboutImage1.png")} 
            alt="Tharushi Nimnadi - Software Developer" 
            className={styles.aboutImage}
          />
          <div className={styles.imageGlow}></div>
        </div>
        <div className={styles.bioContent}>
          <h3 className={styles.bioTitle}>Who I Am</h3>
          <p className={styles.bioText}>
            Completed the academic requirements of the{' '}
            <span className={styles.highlight}>BSc (Hons) in Information Technology (Software Development)</span>{' '}
            degree at Horizon Campus, Malabe, Sri Lanka, currently awaiting final results and Senate approval.
          </p>
          <p className={styles.bioText}>
            With a completed six-month <span className={styles.highlight}>IT internship</span> and hands-on
            project experience, I focus on building{' '}
            <span className={styles.highlight}>web applications, AI-powered solutions, and educational technology tools</span>{' '}
            that solve practical problems with clean, user-friendly interfaces.
          </p>
          <div className={styles.bioHighlights}>
            <div className={styles.bioHighlight}>
              <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17L4 12"/>
              </svg>
              <span>Completed BSc (Hons) IT (Software Development) academic requirements</span>
            </div>
            <div className={styles.bioHighlight}>
              <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17L4 12"/>
              </svg>
              <span>Completed 6-month IT Internship at Muruththettuwa Kanishta Vidyalaya</span>
            </div>
            <div className={styles.bioHighlight}>
              <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17L4 12"/>
              </svg>
              <span>Published 2 research papers in HIRS 2025 Proceedings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className={styles.servicesSection}>
        <h3 className={styles.servicesTitle}>What I Do</h3>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div 
              key={index} 
              className={styles.serviceCard}
              style={{ '--delay': `${index * 0.15}s` }}
            >
              <div className={styles.serviceHeader}>
                <div className={styles.serviceIconWrapper}>
                  <span className={styles.serviceEmoji}>{service.emoji}</span>
                  <img src={getImageUrl(service.icon)} alt={`${service.title} icon`} />
                </div>
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.serviceTech}>
                {service.technologies.map((tech, i) => (
                  <span key={i} className={styles.techBadge}>{tech}</span>
                ))}
              </div>
              <div className={styles.serviceGlow}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
