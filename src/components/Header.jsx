'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import styles from './Header.module.css'

const navLinks = ['home', 'about', 'skills', 'projects', 'contact']

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [active, setActive] = useState('home')

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50)
      const sections = navLinks.map((id) => document.getElementById(id))
      const current = sections.findLast((s) => s && s.getBoundingClientRect().top <= 100)
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className={`container ${styles.headerContainer}`}>
        <motion.div className={styles.logo} whileHover={{ scale: 1.05 }}>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
            {/* <span className={styles.bracket}>&lt;</span>KS<span className={styles.bracket}>/&gt;</span> */}
          </a>
        </motion.div>

        <nav className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
          <ul>
            {navLinks.map((id, i) => (
              <motion.li key={id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <a
                  href={`#${id}`}
                  className={active === id ? styles.navActive : ''}
                  onClick={(e) => { e.preventDefault(); scrollTo(id) }}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                  {active === id && <motion.span className={styles.navDot} layoutId="navDot" />}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        <div
          className={`${styles.menuToggle} ${isMenuOpen ? styles.active : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span /><span /><span />
        </div>
      </div>
    </motion.header>
  )
}
