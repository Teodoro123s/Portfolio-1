import { useEffect, useRef, useState } from 'react'

const profileImage = `${import.meta.env.BASE_URL}images/profile-placeholder.svg`

const projects = [
  {
    name: 'Digital Health Management System (F1KD)',
    type: 'Full-stack web application · Digital health',
    description: 'A beneficiary monitoring and reporting application supporting the First 1000 Days program.',
    role: 'Student project contributor',
    contributions: [
      'Worked on role-aware dashboards and access workflows.',
      'Contributed to backend report data and maternal check-up records.',
    ],
    features: [
      'Beneficiary and maternal/child health record management',
      'Role-aware dashboards for program users',
      'Community and program reporting workflows',
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'MariaDB', 'MinIO', 'Docker Compose'],
    repository: 'https://github.com/Teodoro123s/F1KD',
    imageLayout: 'landscape',
    screenshots: [
      {
        src: 'projects/f1kd-dashboard.png',
        alt: 'F1KD health system dashboard showing staff accounts and operational activity',
        caption: 'F1KD management dashboard',
        width: 1779,
        height: 768,
      },
    ],
  },
  {
    name: 'DTR Tracking System',
    type: 'Mobile application · Web administration',
    description: 'An attendance tracking system with a student mobile app and an administration interface.',
    role: 'Student project contributor',
    contributions: [
      'Worked on student time-in/time-out and attendance tracking workflows.',
      'Contributed to administrative record management and reporting features.',
    ],
    features: [
      'Student attendance time-in and time-out',
      'Attendance validation and record management',
      'Administrative workflows, notifications, and reports',
    ],
    technologies: ['React Native', 'Expo', 'React', 'Node.js', 'Firebase Firestore'],
    repository: 'https://github.com/Teodoro123s/DTR-system',
    imageLayout: 'portrait',
    screenshots: [
      { src: 'projects/dtr-home.png', alt: 'DTR Tracking System student app home screen', caption: 'Student app home', width: 1125, height: 2436 },
      { src: 'projects/dtr-tracker.png', alt: 'DTR Tracking System attendance calendar screen', caption: 'Attendance tracker', width: 1125, height: 2436 },
    ],
  },
]

const skillGroups = [
  {
    name: 'Web Application Development',
    skills: ['JavaScript', 'React', 'Vite', 'React Router', 'React Native', 'Expo'],
  },
  {
    name: 'Database Management',
    skills: ['MariaDB', 'MySQL', 'Firebase Firestore'],
  },
  {
    name: 'Cybersecurity',
    skills: ['Authentication', 'Role-based access control', 'JWT', 'bcrypt'],
  },
  {
    name: 'Networking',
    skills: ['Routing & switching'],
  },
  {
    name: 'System Administration',
    skills: ['Docker', 'Docker Compose', 'Application configuration'],
  },
]

const certifications = [
  {
    name: 'Google Data Analytics',
    issuer: 'Google · Coursera',
    date: 'September 2026',
    category: 'Data Analytics',
    file: 'certificates/google-data-analytics.pdf',
    verify: 'https://coursera.org/verify/professional-cert/8R1EP4OVAEGX',
  },
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: 'July 2025',
    category: 'Cybersecurity',
    file: 'certificates/ethical-hacker.pdf',
  },
  {
    name: 'AI for Data Analysis',
    issuer: 'Coursera',
    date: 'September 2026',
    category: 'Data Analytics',
    file: 'certificates/ai-for-data-analysis.pdf',
    verify: 'https://coursera.org/verify/9LWA2VJ3FCYI',
  },
  {
    name: 'Data Responsibility',
    issuer: 'Coursera',
    date: 'July 2026',
    category: 'Data Analytics',
    file: 'certificates/data-responsibility.pdf',
    verify: 'https://coursera.org/verify/963X9TNXWPUE',
  },
  {
    name: 'Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    category: 'Cybersecurity',
    file: 'certificates/fortinet-certified-associate.pdf',
    verify: 'https://training.fortinet.com/admin/tool/certificate/index.php',
    verifyLabel: 'Verify · 8784298247ET',
  },
  {
    name: 'Firebase Appreciation',
    issuer: 'Firebase',
    date: 'July 2025',
    category: 'Development',
    file: 'certificates/firebase-appreciation.pdf',
  },
  {
    name: 'ISO/IEC 27001:2022 Information Security Associate',
    issuer: 'SkillFront',
    date: 'August 2025',
    category: 'Cybersecurity',
    file: 'certificates/skillfront-information-security.pdf',
    verifyLabel: 'Certificate · 55028085497015',
  },
  {
    name: 'FortiGate 7.6 Operator',
    issuer: 'Fortinet',
    date: 'November 2025',
    category: 'Cybersecurity',
    file: 'certificates/fortigate-operator.pdf',
  },
  {
    name: 'RCNA Routing & Switching',
    issuer: 'Ruijie Networks',
    validUntil: 'Valid through November 2027',
    category: 'Networking',
    file: 'certificates/ruijie-rcna-routing-switching.pdf',
    verifyLabel: 'Certificate · 082270RCNA-Routing&Switching38354',
  },
  {
    name: 'Certified Network Specialist',
    issuer: 'EnGenius',
    date: 'October 2024',
    category: 'Networking',
    file: 'certificates/engenius-certified-network-specialist.png',
  },
]

const certificationCategories = ['All', 'Development', 'Cybersecurity', 'Networking', 'Data Analytics']

const education = [
  { institution: 'Southwestern University PHINMA', program: 'Bachelor of Science in Information Technology', status: 'Currently studying' },
  { institution: 'Sisters of Mary School – Boystown, Inc.', program: 'Previous education' },
  { institution: 'Sagasa Elementary School', program: 'Previous education' },
]

const socialProfiles = [
  { name: 'Facebook', url: 'https://www.facebook.com/teodoro.teodoro.142271' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/edzhel-teodoro' },
  { name: 'Instagram', url: null },
]

function ProjectCard({ project, index }) {
  return (
    <article className="project-card" data-reveal>
      <div className="project-card-heading">
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} repository`}>
          GitHub repository <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="project-type">{project.type}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>

      {project.screenshots.length > 0 ? (
        <div className={`project-gallery${project.imageLayout === 'landscape' ? ' project-gallery-landscape' : ''}`} aria-label={`${project.name} screenshots`}>
          {project.screenshots.map((screenshot) => (
            <figure key={screenshot.src}>
              <img
                src={`${import.meta.env.BASE_URL}${screenshot.src}`}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{screenshot.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="project-image-pending">Project screenshots will be added when an actual interface capture is available.</p>
      )}

      <div className="project-details">
        <div>
          <h4>My role</h4>
          <p>{project.role}</p>
        </div>
        <div>
          <h4>Contributions</h4>
          <ul>{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
        </div>
        <div>
          <h4>Key features</h4>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
      </div>

      <div className="project-technologies">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
    </article>
  )
}

function SkillCard({ group, index }) {
  return (
    <article className="skill-card" data-reveal>
      <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
      <h3>{group.name}</h3>
      <ul className="skill-tags">
        {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </article>
  )
}

function EducationCard({ item, index }) {
  return (
    <article className="education-card" data-reveal>
      <span className="education-number">{String(index + 1).padStart(2, '0')}</span>
      <h3>{item.institution}</h3>
      <p>{item.program}</p>
      {item.status && <span className="education-status">{item.status}</span>}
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
  const [selectedCertificationCategory, setSelectedCertificationCategory] = useState('All')
  const customCursorRef = useRef(null)
  const visibleCertifications = selectedCertificationCategory === 'All'
    ? certifications
    : certifications.filter((certification) => certification.category === selectedCertificationCategory)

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
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-layout">
            <div className="hero-copy">
              <div className="eyebrow" data-reveal><span className="status-dot" /> INFORMATION TECHNOLOGY STUDENT · SOUTHWESTERN UNIVERSITY PHINMA</div>
              <h1 data-reveal>Hi, I&apos;m Edzhel<br /><span>M. Teodoro.</span></h1>
              <p className="hero-role" data-reveal>Information Technology Student &amp; Aspiring IT Professional</p>
              <div className="hero-bottom" data-reveal>
                <p>I build web-based solutions and explore database management, cybersecurity, networking, and system administration while pursuing my BS in Information Technology.</p>
              </div>
              <div className="hero-actions" data-reveal>
                <a className="button button-primary" href="#projects">View Projects <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-socials" data-reveal>
                <a href="https://github.com/Teodoro123s" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href="https://www.linkedin.com/in/edzhel-teodoro" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <figure className="profile-visual" data-reveal>
              <img src={profileImage} alt="Illustrated profile placeholder; replace with your portrait" />
              <figcaption>
                <strong>Edzhel M. Teodoro</strong>
                <span>IT Student · Southwestern University PHINMA</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="projects-section page-width" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Featured projects<span> ({String(projects.length).padStart(2, '0')})</span></h2>
            </div>
            <p className="section-note">Practical systems built for<br />real-world workflows.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
          </div>
        </section>

        <section className="skills-section page-width" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TOOLS &amp; KNOWLEDGE</p>
              <h2>Technical skills<span> ({String(skillGroups.length).padStart(2, '0')})</span></h2>
            </div>
            <p className="section-note">Grouped by area; no proficiency<br />levels are implied.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <SkillCard key={group.name} group={group} index={index} />)}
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
          <div className="certification-filters" aria-label="Filter certifications">
            {certificationCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={selectedCertificationCategory === category ? 'is-selected' : ''}
                aria-pressed={selectedCertificationCategory === category}
                onClick={() => setSelectedCertificationCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="certification-grid">
            {visibleCertifications.map((certification, index) => (
              <article className="certification-card" key={certification.name}>
                <span className="certification-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p className="certification-issuer">{certification.issuer}</p>
                  <h3>{certification.name}</h3>
                  <span className="certification-category">{certification.category}</span>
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
                <p>I&apos;m an Information Technology student at Southwestern University PHINMA building a foundation in application development, data systems, and IT infrastructure. I enjoy turning practical needs into usable software and learning through projects, coursework, and certifications.</p>
                <div className="about-meta">
                  <p><span>TECHNICAL INTERESTS</span>Web development, databases,<br />cybersecurity, networking</p>
                  <p><span>CAREER OBJECTIVE</span>Grow into an IT professional who<br />builds reliable, useful systems.</p>
                  <p><span>LEARNING APPROACH</span>Hands-on projects, academic work,<br />and continued technical study.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="education-section page-width" id="education">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ACADEMIC BACKGROUND</p>
              <h2>Education<span> (03)</span></h2>
            </div>
            <p className="section-note">Learning and growth at every stage.</p>
          </div>
          <div className="education-grid">
            {education.map((item, index) => <EducationCard key={item.institution} item={item} index={index} />)}
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <p className="eyebrow"><span className="status-dot" /> GET IN TOUCH</p>
          <h2>Have a project<br />or question? <span>Let&apos;s connect.</span></h2>
          <p className="contact-intro">Connect with me on GitHub or LinkedIn. I&apos;m open to learning, collaboration, and new opportunities.</p>
          <div className="contact-actions">
            <a className="contact-link" href="https://github.com/Teodoro123s" target="_blank" rel="noreferrer">Connect on GitHub <span>↗</span></a>
            <a className="contact-link" href="https://www.linkedin.com/in/edzhel-teodoro" target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a>
          </div>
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
