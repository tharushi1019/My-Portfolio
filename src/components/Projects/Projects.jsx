import React, { useState, useEffect, useRef } from 'react';
import styles from './Projects.module.css';
import projects from '../../data/projects.json';
import { ProjectCard } from './ProjectCard';

export const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState('all');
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

  const filterOptions = [
    { id: 'all', label: 'All Projects', icon: '🌟', count: projects.length },
    { id: 'web', label: 'Web Apps', icon: '🌐' },
    { id: 'ai', label: 'AI & ML', icon: '🤖' },
    { id: 'edtech', label: 'EdTech', icon: '🎓' },
    { id: 'mobile', label: 'Mobile & Java', icon: '📱' },
    { id: 'design', label: 'UI / UX', icon: '🎨' },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section 
      ref={sectionRef}
      className={`${styles.container} ${isVisible ? styles.visible : ''}`} 
      id="projects"
    >
      <div className={styles.header}>
        <span className={styles.tagline}>My Work</span>
        <h2 className={styles.title}>Featured Projects</h2>
        <div className={styles.titleUnderline}></div>
        <p className={styles.subtitle}>
          Explore my latest work in web development, AI/ML integration, and creative design solutions
        </p>
      </div>

      {/* Filter Tabs */}
      <div className={styles.filterContainer}>
        {filterOptions.map((option) => (
          <button
            key={option.id}
            className={`${styles.filterBtn} ${filter === option.id ? styles.active : ''}`}
            onClick={() => setFilter(option.id)}
          >
            <span className={styles.filterIcon}>{option.icon}</span>
            <span>{option.label}</span>
            {option.count !== undefined && (
              <span className={styles.filterCount}>{option.count}</span>
            )}
          </button>
        ))}
      </div>

      <div className={styles.projects}>
        {filteredProjects.map((project, id) => (
          <ProjectCard 
            key={id} 
            project={project}
            style={{ '--delay': `${id * 0.1}s` }}
          />
        ))}
      </div>

      {/* Stats Section */}
      <div className={styles.statsSection}>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>{projects.length}</div>
          <div className={styles.statLabel}>Total Projects</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>{projects.filter(p => p.liveUrl).length}</div>
          <div className={styles.statLabel}>Live Websites</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statNumber}>{projects.filter(p => p.category === 'ai').length}</div>
          <div className={styles.statLabel}>AI &amp; ML Projects</div>
        </div>
      </div>
    </section>
  );
};

export default Projects;