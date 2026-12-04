const projects = [
  {
    number: '01',
    name: 'Goodkind',
    type: 'Brand identity · E-commerce',
    description: 'A warmer, more human way to shop for everyday essentials.',
    theme: 'goodkind',
    mark: 'goodkind',
    tag: 'GOOD THINGS, MADE WELL',
  },
  {
    number: '02',
    name: 'Fieldnotes',
    type: 'Product design · Mobile app',
    description: 'A little space to slow down and notice more.',
    theme: 'fieldnotes',
    mark: 'fieldnotes',
    tag: 'TAKE NOTE OF TODAY',
  },
  {
    number: '03',
    name: 'Offscript',
    type: 'Creative direction · Web design',
    description: 'A new home for independent voices and fresh perspectives.',
    theme: 'offscript',
    mark: 'offscript.',
    tag: 'STORIES, WITHOUT A SCRIPT',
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
]

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className={`project-art ${project.theme}`} href="mailto:hello@example.com" aria-label={`Ask about the ${project.name} project`}>
        <div className="art-topline">
          <span>{project.tag}</span>
          <span>© 2025</span>
        </div>
        <span className="art-mark">{project.mark}</span>
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-bottomline">A concept project by Your Name</span>
      </a>
      <div className="project-info">
        <div>
          <p className="project-type">{project.number} / {project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
        </div>
        <a className="round-link" href="mailto:hello@example.com" aria-label={`Ask about ${project.name}`}>↗</a>
      </div>
    </article>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Your Name, home">yn<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#certifications">Certifications</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="eyebrow"><span className="status-dot" /> INDEPENDENT DESIGNER & DEVELOPER</div>
          <h1>Making the<br />internet feel a<br /><span>little more human.</span></h1>
          <div className="hero-bottom">
            <p>I&apos;m Your Name — a designer and developer partnering with good people to make useful, thoughtful things for the web.</p>
            <a className="scroll-link" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
          <span className="hero-spark" aria-hidden="true">✳</span>
        </section>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW RECENT FAVORITES</p>
              <h2>Selected work<span> (03)</span></h2>
            </div>
            <p className="section-note">A mix of identities, digital products<br />and the details in between.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section className="certifications-section page-width" id="certifications">
          <div className="section-heading">
            <div>
              <p className="eyebrow">LEARNING, VERIFIED</p>
              <h2>Certifications<span> (09)</span></h2>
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
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <div className="about-copy">
              <h2>Curious by nature.<br /><span>Considered by design.</span></h2>
              <div className="about-details">
                <p>I&apos;m a multidisciplinary creative who loves turning complicated problems into clear, delightful experiences. I care about the big picture, sweat the small stuff, and believe the best work comes from making it together.</p>
                <div className="about-meta">
                  <p><span>BASED IN</span>Your City, Your Country</p>
                  <p><span>GOOD AT</span>Creative direction, UI/UX, front-end</p>
                  <p><span>IN MY DOWNTIME</span>Long walks, short stories, good coffee</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO SELECT PROJECTS</p>
          <h2>Have a good one<br />in mind? <span>Let&apos;s make it.</span></h2>
          <a className="contact-link" href="mailto:hello@example.com">hello@example.com <span>↗</span></a>
          <div className="contact-bottom">
            <span>GOOD THINGS START WITH A HELLO.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <span>© {new Date().getFullYear()} Your Name</span>
        <span>DESIGNED WITH CARE, BUILT FOR THE WEB.</span>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
      </footer>
    </>
  )
}

export default App
