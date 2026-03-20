'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Skills.module.css'

const categories = [
  { icon: 'fas fa-laptop-code', title: 'Frontend', color: '#6c63ff', skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Next.js'] },
  { icon: 'fas fa-server', title: 'Backend', color: '#00d4ff', skills: ['Java', 'Python', 'Node.js', 'Express', 'REST APIs', 'MySQL'] },
  { icon: 'fas fa-database', title: 'Database & Cloud', color: '#ff6584', skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'] },
  { icon: 'fas fa-tools', title: 'Tools & DevOps', color: '#a78bfa', skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Figma', 'Postman'] },
]

const proficiency = [
  { name: 'React / JavaScript', level: 85 },
  { name: 'Java', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'MySQL / Databases', level: 78 },
  { name: 'HTML / CSS', level: 90 },
  { name: 'Node.js / Express', level: 70 },
]

function SkillBar({ name, level, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <div className={styles.skillBarItem} ref={ref}>
      <div className={styles.skillBarHeader}>
        <span>{name}</span>
        <span className={styles.skillPercent}>{level}%</span>
      </div>
      <div className={styles.skillBarTrack}>
        <motion.div
          className={styles.skillBarFill}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-title">
            <h2>My Skills</h2>
            <p>Technologies and tools I work with</p>
          </div>
        </motion.div>

        <div className={styles.skillsLayout}>
          <div className={styles.skillCards}>
            {categories.map(({ icon, title, color, skills }, i) => (
              <motion.div
                key={title}
                className={styles.skillCard}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ '--card-color': color }}
              >
                <div className={styles.skillCardHeader}>
                  <div className={styles.skillCardIcon} style={{ background: color + '18', color }}>
                    <i className={icon} />
                  </div>
                  <h3>{title}</h3>
                </div>
                <div className={styles.skillTags}>
                  {skills.map((s) => <span key={s} className={styles.skillTag}>{s}</span>)}
                </div>
              </motion.div>
            ))}
          </div>

          <div className={styles.skillBars}>
            <h3 className={styles.barsTitle}>Proficiency Levels</h3>
            {proficiency.map(({ name, level }, i) => (
              <SkillBar key={name} name={name} level={level} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
