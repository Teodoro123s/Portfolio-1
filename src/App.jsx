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
