const focusAreas = [
  {
    number: '01',
    name: 'Web Apps',
    type: 'Web application development',
    description: 'Building practical web applications with thoughtful, user-friendly interfaces.',
    theme: 'goodkind',
    mark: 'web apps',
    tag: 'WEB APPLICATION DEVELOPMENT',
  },
  {
    number: '02',
    name: 'Data Systems',
    type: 'Database management',
    description: 'Organizing, managing, and analyzing data to support useful decisions.',
    theme: 'fieldnotes',
    mark: 'data systems',
    tag: 'DATABASES & DATA ANALYSIS',
  },
  {
    number: '03',
    name: 'Cybersecurity',
    type: 'Security · Networking · Systems',
    description: 'Developing knowledge across cybersecurity, networking, and system administration.',
    theme: 'offscript',
    mark: 'secure systems',
    tag: 'SECURITY & INFRASTRUCTURE',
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

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.theme}`}>
        <div className="art-topline">
          <span>{project.tag}</span>
          <span>{project.number} / 03</span>
        </div>
        <span className="art-mark">{project.mark}</span>
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-bottomline">AREA OF FOCUS</span>
      </div>
      <div className="project-info">
        <div>
          <p className="project-type">{project.number} / {project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
        </div>
      </div>
    </article>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Edzhel Teodoro, home">et<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Focus</a>
          <a href="#certifications">Certifications</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="eyebrow"><span className="status-dot" /> INFORMATION TECHNOLOGY · WEB · CYBERSECURITY</div>
          <h1>Building useful<br />things for a<br /><span>connected world.</span></h1>
          <div className="hero-bottom">
            <p>I&apos;m Edzhel M. Teodoro. My Information Technology background spans web application development, data management, cybersecurity, and system administration.</p>
            <a className="scroll-link" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
          <span className="hero-spark" aria-hidden="true">✳</span>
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
            {focusAreas.map((project) => <ProjectCard key={project.number} project={project} />)}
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
              <article className="certification-card" key={certification.name}>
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
            <div className="about-copy">
              <h2>Technology with<br /><span>a thoughtful purpose.</span></h2>
              <div className="about-details">
                <p>My education includes a Bachelor of Science in Information Technology at Southwestern University PHINMA. I&apos;m interested in building useful applications and understanding the systems and data behind them.</p>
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
    </>
  )
}

export default App
