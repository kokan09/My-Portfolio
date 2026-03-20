'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Trip Planner',
    description: 'A desktop application for planning trips with route management, budget tracking, and itinerary generation using Python and MySQL.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80',
    tags: ['Python', 'Tkinter', 'MySQL'],
    color: '#6c63ff',
    icon: 'fas fa-plane',
    github: 'https://github.com/kokan09',
    live: '#',
  },
  {
    title: 'Weather Dashboard',
    description: 'A real-time weather application with 7-day forecasts, location search, and interactive charts powered by a third-party weather API.',
    image: 'https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&q=80',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'API'],
    color: '#00d4ff',
    icon: 'fas fa-cloud-sun',
    github: 'https://github.com/kokan09',
    live: '#',
  },
  {
    title: 'VBM – Virtual Banking',
    description: 'A Virtual Banking Management System with account management, transactions, and balance tracking built with Java Swing GUI.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80',
    tags: ['Java', 'Swing GUI', 'OOP'],
    color: '#ff6584',
    icon: 'fas fa-university',
    github: 'https://github.com/kokan09',
    live: '#',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-title">
            <h2>My Projects</h2>
            <p>A selection of things I've built</p>
          </div>
        </motion.div>

        <div className={styles.projectsGrid}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              style={{ '--project-color': project.color }}
            >
              <div className={styles.projectImage}>
                <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.projectOverlay}>
                  <div className={styles.projectIcon} style={{ background: project.color + '22', color: project.color }}>
                    <i className={project.icon} />
                  </div>
                </div>
              </div>
              <div className={styles.projectBody}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.projectTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.projectTag} style={{ borderColor: project.color + '40', color: project.color }}>{tag}</span>
                  ))}
                </div>
                <div className={styles.projectLinks}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.projLink}>
                    <i className="fab fa-github" /> Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${styles.projLink} ${styles.projLinkLive}`} style={{ color: project.color }}>
                    <i className="fas fa-external-link-alt" /> Live Demo
                  </a>
                </div>
              </div>
              <div className={styles.cardGlow} style={{ background: project.color }} />
            </motion.div>
          ))}
        </div>

        <motion.div className={styles.projectsCta} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}>
          <a href="https://github.com/kokan09" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <i className="fab fa-github" /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
