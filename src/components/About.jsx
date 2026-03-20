'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './About.module.css'

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

const stats = [
  { num: '2+', label: 'Years Experience' },
  { num: '10+', label: 'Projects Built' },
  { num: '5+', label: 'Technologies' },
  { num: '100%', label: 'Dedication' },
]

const info = [
  { icon: 'fas fa-graduation-cap', title: 'Education', lines: ['B.E. Computer Science', 'Mumbai University', '2023 – 2027'] },
  { icon: 'fas fa-briefcase', title: 'Experience', lines: ['Fullstack Developer', 'Freelance & Projects', '2023 – Present'] },
  { icon: 'fas fa-map-marker-alt', title: 'Location', lines: ['Dombivli (East)', 'Maharashtra, India'] },
  { icon: 'fas fa-envelope', title: 'Email', lines: ['kaivalyasawant09@gmail.com'] },
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <AnimatedSection>
          <div className="section-title">
            <h2>About Me</h2>
            <p>Get to know me and my background</p>
          </div>
        </AnimatedSection>

        <div className={styles.aboutContent}>
          <AnimatedSection delay={0.1}>
            <div className={styles.aboutText}>
              <div className={styles.aboutTag}>Who I Am</div>
              <h3>A passionate developer crafting digital experiences</h3>
              <p>I'm a fullstack developer with a strong foundation in both frontend and backend technologies. I specialize in React and JavaScript for frontend, and Java, Python, and MySQL for backend — always focused on building clean, performant, and accessible applications.</p>
              <p>My journey started in college where I discovered my passion for turning ideas into reality through code. I love solving complex problems and continuously learning new technologies.</p>
              <div className={styles.aboutActions}>
                <a href="/resume.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-download" /> Download Resume
                </a>
                <a href="#contact" className="btn btn-outline">
                  <i className="fas fa-comments" /> Let's Talk
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className={styles.aboutRight}>
              <div className={styles.statsGrid}>
                {stats.map(({ num, label }) => (
                  <div className={styles.statCard} key={label}>
                    <span className={styles.statNum}>{num}</span>
                    <span className={styles.statLabel}>{label}</span>
                  </div>
                ))}
              </div>
              <div className={styles.infoGrid}>
                {info.map(({ icon, title, lines }) => (
                  <div className={styles.infoCard} key={title}>
                    <div className={styles.infoIcon}><i className={icon} /></div>
                    <div>
                      <h4>{title}</h4>
                      {lines.map((l) => <p key={l}>{l}</p>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
