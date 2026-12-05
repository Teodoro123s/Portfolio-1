import { useEffect, useRef, useState } from 'react'

const profileImage = `${import.meta.env.BASE_URL}images/profile-placeholder.svg`

const focusAreas = [
  {
    number: '01',
    name: 'Web Apps',
    type: 'Web application development',
    description: 'Building practical web applications with thoughtful, user-friendly interfaces.',
  },
  {
    number: '02',
    name: 'Data Systems',
    type: 'Database management',
    description: 'Organizing, managing, and analyzing data to support useful decisions.',
  },
  {
    number: '03',
    name: 'Cybersecurity',
    type: 'Security · Networking · Systems',
    description: 'Developing knowledge across cybersecurity, networking, and system administration.',
  },
]

const certifications = [
  {
    name: 'Google Data Analytics',
    issuer: 'Google · Coursera',
    date: 'September 2026',
    file: 'certificates/google-data-analytics.pdf',
    verify: 'https://coursera.org/verify/professional-cert/8R1EP4OVAEGX',
  },
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: 'July 2025',
    file: 'certificates/ethical-hacker.pdf',
  },
  {
    name: 'AI for Data Analysis',
    issuer: 'Coursera',
    date: 'September 2026',
    file: 'certificates/ai-for-data-analysis.pdf',
    verify: 'https://coursera.org/verify/9LWA2VJ3FCYI',
  },
  {
    name: 'Data Responsibility',
    issuer: 'Coursera',
    date: 'July 2026',
    file: 'certificates/data-responsibility.pdf',
    verify: 'https://coursera.org/verify/963X9TNXWPUE',
  },
  {
    name: 'Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    file: 'certificates/fortinet-certified-associate.pdf',
    verify: 'https://training.fortinet.com/admin/tool/certificate/index.php',
    verifyLabel: 'Verify · 8784298247ET',
  },
  {
    name: 'Firebase Appreciation',
    issuer: 'Firebase',
    date: 'July 2025',
    file: 'certificates/firebase-appreciation.pdf',
  },
  {
    name: 'ISO/IEC 27001:2022 Information Security Associate',
    issuer: 'SkillFront',
    date: 'August 2025',
    file: 'certificates/skillfront-information-security.pdf',
    verifyLabel: 'Certificate · 55028085497015',
  },
  {
    name: 'FortiGate 7.6 Operator',
    issuer: 'Fortinet',
    date: 'November 2025',
    file: 'certificates/fortigate-operator.pdf',
  },
  {
    name: 'RCNA Routing & Switching',
    issuer: 'Ruijie Networks',
    validUntil: 'Valid through November 2027',
    file: 'certificates/ruijie-rcna-routing-switching.pdf',
    verifyLabel: 'Certificate · 082270RCNA-Routing&Switching38354',
  },
  {
    name: 'Certified Network Specialist',
    issuer: 'EnGenius',
    date: 'October 2024',
    file: 'certificates/engenius-certified-network-specialist.png',
  },
]

const socialProfiles = [
  { name: 'Facebook', url: 'https://www.facebook.com/teodoro.teodoro.142271' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/edzhel-teodoro' },
  { name: 'Instagram', url: null },
]

function FocusCard({ area }) {
  return (
    <article className="focus-card" data-reveal>
      <span className="focus-number">{area.number}</span>
      <p className="focus-type">{area.type}</p>
      <h3>{area.name}</h3>
      <p className="focus-description">{area.description}</p>
    </article>
  )
}

function SocialIcon({ platform }) {
  if (platform === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M13.5 21v-7.5h2.52l.38-2.92H13.5V8.72c0-.85.24-1.43 1.46-1.43h1.56V4.68c-.27-.04-1.2-.12-2.28-.12-2.27 0-3.82 1.39-3.82 3.95v2.07H7.86v2.92h2.56V21z" />
      </svg>
    )
  }

  if (platform === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M6.4 8.7H3.2V20h3.2zm-1.6-1.5a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7M20.8 13.5c0-3.04-1.62-4.45-3.78-4.45a3.26 3.26 0 0 0-2.93 1.6h-.05V8.7h-3.1V20h3.23v-5.6c0-1.48.28-2.92 2.12-2.92 1.81 0 1.83 1.7 1.83 3.01V20h3.23z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="4.25" y="4.25" width="15.5" height="15.5" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.25" cy="6.9" r="1" fill="currentColor" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const customCursorRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return
    }

    const revealItems = document.querySelectorAll('[data-reveal]')
    if (revealItems.length === 0) return

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    document.documentElement.classList.add('reveal-enabled')
    revealItems.forEach((item) => observer.observe(item))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-enabled')
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const cursor = customCursorRef.current
    if (!cursor || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) return

    const moveCursor = (event) => {
      if (event.pointerType !== 'mouse') return
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      document.documentElement.classList.add('has-custom-cursor')
      cursor.classList.toggle('is-visible', cursor.classList.contains('is-hovering'))
    }

    const updateHoverState = (event) => {
      if (event.pointerType !== 'mouse') return
      const target = event.target
      const isInteractive = target instanceof Element && target.closest('a, button, input, select, textarea, [role="button"]')
      cursor.classList.toggle('is-hovering', Boolean(isInteractive))
      cursor.classList.toggle('is-visible', Boolean(isInteractive))
      document.documentElement.classList.add('has-custom-cursor')
    }

    const setClickState = (event) => {
      if (event.pointerType === 'mouse') {
        cursor.classList.add('is-clicking', 'is-visible')
        document.documentElement.classList.add('has-custom-cursor')
      }
    }

    const clearClickState = (event) => {
      if (event.pointerType === 'mouse') {
        cursor.classList.remove('is-clicking')
        if (!cursor.classList.contains('is-hovering')) cursor.classList.remove('is-visible')
      }
    }

    const hideCursor = () => {
      cursor.classList.remove('is-visible', 'is-hovering', 'is-clicking')
      document.documentElement.classList.remove('has-custom-cursor')
    }
    const hideForKeyboard = (event) => {
      if (event.key === 'Tab') {
        hideCursor()
        document.documentElement.classList.remove('has-custom-cursor')
      }
    }

    document.addEventListener('pointermove', moveCursor, { passive: true })
    document.addEventListener('pointerover', updateHoverState)
    document.addEventListener('pointerdown', setClickState)
    document.addEventListener('pointerup', clearClickState)
    window.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)
    window.addEventListener('keydown', hideForKeyboard)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      document.removeEventListener('pointermove', moveCursor)
      document.removeEventListener('pointerover', updateHoverState)
      document.removeEventListener('pointerdown', setClickState)
      document.removeEventListener('pointerup', clearClickState)
      window.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      window.removeEventListener('keydown', hideForKeyboard)
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Edzhel Teodoro, home">Edzhel <span>Teodoro</span></a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          id="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Focus</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-layout">
            <div className="hero-copy">
              <div className="eyebrow" data-reveal><span className="status-dot" /> INFORMATION TECHNOLOGY · WEB · CYBERSECURITY</div>
              <h1 data-reveal>Building useful<br />things for a<br /><span>connected world.</span></h1>
              <div className="hero-bottom" data-reveal>
                <p>I&apos;m Edzhel M. Teodoro. My Information Technology background spans web application development, data management, cybersecurity, and system administration.</p>
                <a className="scroll-link" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
              </div>
            </div>
            <figure className="profile-visual" data-reveal>
              <img src={profileImage} alt="Illustrated profile placeholder; replace with your portrait" />
              <figcaption>
                <strong>Edzhel M. Teodoro</strong>
                <span>Information Technology</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">INFORMATION TECHNOLOGY</p>
              <h2>Areas of focus<span> (03)</span></h2>
            </div>
            <p className="section-note">Web applications, data systems,<br />and cybersecurity.</p>
          </div>
          <div className="project-grid">
            {focusAreas.map((area) => <FocusCard key={area.number} area={area} />)}
          </div>
        </section>

        <section className="certifications-section page-width" id="certifications">
          <div className="section-heading">
            <div>
              <p className="eyebrow">LEARNING, VERIFIED</p>
              <h2>Certifications<span> ({String(certifications.length).padStart(2, '0')})</span></h2>
            </div>
            <p className="section-note">A selection of certificates and<br />professional learning.</p>
          </div>
          <div className="certification-grid">
            {certifications.map((certification, index) => (
              <article className="certification-card" key={certification.name} data-reveal>
                <span className="certification-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p className="certification-issuer">{certification.issuer}</p>
                  <h3>{certification.name}</h3>
                  {(certification.date || certification.validUntil) && (
                    <p className="certification-date">{certification.date || certification.validUntil}</p>
                  )}
                </div>
                <div className="certification-links">
                  <a href={`${import.meta.env.BASE_URL}${certification.file}`} target="_blank" rel="noreferrer">View certificate <span>↗</span></a>
                  {certification.verify && (
                    <a href={certification.verify} target="_blank" rel="noreferrer">
                      {certification.verifyLabel || 'Verify online'} <span>↗</span>
                    </a>
                  )}
                  {!certification.verify && certification.verifyLabel && <span>{certification.verifyLabel}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-width about-inner">
            <p className="eyebrow">ABOUT EDZHEL</p>
            <div className="about-copy" data-reveal>
              <h2>Technology with<br /><span>a thoughtful purpose.</span></h2>
              <div className="about-details">
                <p>I&apos;m an Information Technology student at Southwestern University PHINMA, interested in web application development, database management, cybersecurity, networking, and system administration. I enjoy learning how technology can solve practical problems and continue to build my skills through study and hands-on practice.</p>
                <div className="about-meta">
                  <p><span>EDUCATION</span>BS Information Technology<br />Southwestern University PHINMA</p>
                  <p><span>AREAS OF FOCUS</span>Web applications, databases,<br />cybersecurity, system administration</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <p className="eyebrow"><span className="status-dot" /> GET IN TOUCH</p>
          <h2>Have a project<br />or question? <span>Let&apos;s talk.</span></h2>
          <a className="contact-link" href="https://github.com/Teodoro123s" target="_blank" rel="noreferrer">Connect on GitHub <span>↗</span></a>
          <nav className="social-links" aria-label="Social media profiles">
            {socialProfiles.map((profile) => profile.url ? (
              <a className="social-link" key={profile.name} href={profile.url} target="_blank" rel="noreferrer" aria-label={profile.name} title={profile.name}>
                <SocialIcon platform={profile.name} />
              </a>
            ) : (
              <span className="social-link social-link-disabled" key={profile.name} role="img" aria-label={`${profile.name} profile link coming soon`} title={`${profile.name} profile link coming soon`}>
                <SocialIcon platform={profile.name} />
              </span>
            ))}
          </nav>
          <div className="contact-bottom">
            <span>GOOD THINGS START WITH A HELLO.</span>
            <a href="https://github.com/Teodoro123s" target="_blank" rel="noreferrer">GITHUB ↗</a>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <span>© {new Date().getFullYear()} Edzhel M. Teodoro</span>
        <span>INFORMATION TECHNOLOGY · CYBERSECURITY · WEB</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
      <span className="custom-cursor" aria-hidden="true" ref={customCursorRef} />
    </>
  )
}

export default App
