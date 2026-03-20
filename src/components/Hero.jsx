'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import ksImg from '@/assets/KS.jpg'
import styles from './Hero.module.css'

const roles = ['Fullstack Developer', 'React Specialist', 'ML Developer', 'Problem Solver']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } }
  const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <motion.div className={styles.heroContent} variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className={styles.heroBadge}>
            <span className={styles.badgeDot} />
            Available for opportunities
          </motion.div>

          <motion.h1 variants={item}>
            Hi, I'm <span className={styles.nameGradient}>Kaivalya Sawant</span>
          </motion.h1>

          <motion.h2 variants={item} className={styles.typewriter}>
            <span>{displayed}</span>
            <span className={styles.cursor}>|</span>
          </motion.h2>

          <motion.p variants={item}>
            I build accessible, responsive, and performant web applications with modern technologies and a strong focus on user experience.
          </motion.p>

          <motion.div variants={item} className={styles.heroButtons}>
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-paper-plane" /> Let's Talk
            </a>
            <a href="#projects" className="btn btn-outline">
              <i className="fas fa-code" /> View Work
            </a>
          </motion.div>

          <motion.div variants={item} className={styles.socialLinks}>
            {[
              { href: 'https://github.com/kokan09', icon: 'fab fa-github', label: 'GitHub' },
              { href: 'https://linkedin.com/in/kaivalya-sawant-80b65a343', icon: 'fab fa-linkedin', label: 'LinkedIn' },
              { href: 'https://www.instagram.com/kaivalya_9326/', icon: 'fab fa-instagram', label: 'Instagram' },
            ].map(({ href, icon, label }) => (
              <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }} whileTap={{ scale: 0.9 }} title={label}>
                <i className={icon} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroImage}
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <div className={styles.imageRing}>
            <div className={styles.imageContainer}>
              <Image src={ksImg} alt="Kaivalya Sawant" fill style={{ objectFit: 'cover' }} priority />
            </div>
            <div className={`${styles.ring} ${styles.ring1}`} />
            <div className={`${styles.ring} ${styles.ring2}`} />
            <div className={`${styles.ring} ${styles.ring3}`} />
          </div>
          <div className={`${styles.floatingBadge} ${styles.badgeExp}`}>
            <span className={styles.badgeNum}>Fresher</span>
            <span></span>
          </div>
          <div className={`${styles.floatingBadge} ${styles.badgeProj}`}>
            <span className={styles.badgeNum}>5+</span>
            <span>Projects</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollIndicator}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className={styles.scrollMouse}><div className={styles.scrollWheel} /></div>
        <span>Scroll Down</span>
      </motion.div>
    </section>
  )
}
