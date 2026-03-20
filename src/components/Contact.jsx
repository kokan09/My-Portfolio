'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Contact.module.css'

const contactInfo = [
  { icon: 'fas fa-map-marker-alt', title: 'Location', value: 'Dombivli (East), Maharashtra', color: '#6c63ff' },
  { icon: 'fas fa-envelope', title: 'Email', value: 'kaivalyasawant09@gmail.com', color: '#00d4ff' },
  { icon: 'fas fa-phone', title: 'Phone', value: '+91 96534 72973', color: '#ff6584' },
  { icon: 'fas fa-clock', title: 'Availability', value: 'Sat – Sun: 11am – 4pm', color: '#a78bfa' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setStatus('success')
      setLoading(false)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus(null), 5000)
    }, 1200)
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-title">
            <h2>Get In Touch</h2>
            <p>Have a project in mind? Let's build something great together.</p>
          </div>
        </motion.div>

        <div className={styles.contactLayout}>
          <motion.div className={styles.contactInfoPanel} initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            <h3>Let's Connect</h3>
            <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
            <div className={styles.contactCards}>
              {contactInfo.map(({ icon, title, value, color }) => (
                <div className={styles.contactCard} key={title} style={{ '--c': color }}>
                  <div className={styles.contactCardIcon} style={{ background: color + '18', color }}>
                    <i className={icon} />
                  </div>
                  <div>
                    <span className={styles.contactCardTitle}>{title}</span>
                    <p>{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.contactSocials}>
              {[
                { href: 'https://github.com/kokan09', icon: 'fab fa-github' },
                { href: 'https://linkedin.com/in/kaivalya-sawant-80b65a343', icon: 'fab fa-linkedin' },
                { href: 'https://www.instagram.com/kaivalya_9326/', icon: 'fab fa-instagram' },
              ].map(({ href, icon }) => (
                <motion.a key={icon} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.9 }}>
                  <i className={icon} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className={styles.contactFormPanel} initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <form onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formField}>
                  <label>Your Name</label>
                  <input type="text" name="name" placeholder="Nameee..." value={form.name} onChange={handleChange} required />
                </div>
                <div className={styles.formField}>
                  <label>Email Address</label>
                  <input type="email" name="email" placeholder="Email@example.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className={styles.formField}>
                <label>Subject</label>
                <input type="text" name="subject" placeholder="Project Inquiry" value={form.subject} onChange={handleChange} required />
              </div>
              <div className={styles.formField}>
                <label>Message</label>
                <textarea name="message" placeholder="Tell me about your project..." value={form.message} onChange={handleChange} required rows={5} />
              </div>
              {status === 'success' && (
                <motion.div className={styles.formSuccess} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                  <i className="fas fa-check-circle" /> Message sent! I'll get back to you soon.
                </motion.div>
              )}
              <motion.button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                {loading ? <><span className={styles.spinner} /> Sending...</> : <><i className="fas fa-paper-plane" /> Send Message</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
