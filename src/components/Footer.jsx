'use client'

import { motion } from 'framer-motion'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            {/* <div className={styles.footerLogo}>
              <span className={styles.bracket}>&lt;</span>kaivalya<span className={styles.bracket}>/&gt;</span>
            </div> */}
            <p>Building digital experiences with passion and precision. Always learning, always growing.</p>
            <div className={styles.footerSocials}>
              {[
                { href: 'https://github.com/kokan09', icon: 'fab fa-github' },
                { href: 'https://linkedin.com/in/kaivalya-sawant-80b65a343', icon: 'fab fa-linkedin' },
                { href: 'https://www.instagram.com/kaivalya_9326/', icon: 'fab fa-instagram' },
              ].map(({ href, icon }) => (
                <motion.a key={icon} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15, y: -3 }}>
                  <i className={icon} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className={styles.footerLinksCol}>
            <h4>Navigation</h4>
            <ul>
              {['home', 'about', 'skills', 'projects', 'contact'].map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>
                    <i className="fas fa-chevron-right" />
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerLinksCol}>
            <h4>Technologies</h4>
            <ul>
              {['React', 'Next.js', 'Java', 'Python', 'MySQL', 'Node.js'].map((t) => (
                <li key={t}><span className={styles.techDot} />{t}</li>
              ))}
            </ul>
          </div>

          <div className={styles.footerContactCol}>
            <h4>Contact</h4>
            <div className={styles.footerContactItem}><i className="fas fa-envelope" /><span>kaivalyasawant09@gmail.com</span></div>
            <div className={styles.footerContactItem}><i className="fas fa-map-marker-alt" /><span>Dombivli (East), Maharashtra</span></div>
            <div className={styles.footerContactItem}><i className="fas fa-phone" /><span>+91 96534 72973</span></div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} <span className={styles.footerName}>Kaivalya Sawant</span>. All rights reserved.</p>
          <p className={styles.footerMade}>Made with <i className="fas fa-heart" /> using Next.js & Three.js</p>
        </div>
      </div>
    </footer>
  )
}
