import profileData from "../src/data/profile.json";

const profile = profileData.profile;
const projects = profileData.projects.filter((project) => project.featured);
const interviewProjects = profileData.interviewProjects;
const capabilities = profile.capabilities;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Vikas Bhat home">VB<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> QUALITY ENGINEERING / AI / SYSTEMS</p>
          <h1>Quality is<br />engineered.<br /><em>Reliability is proven.</em></h1>
          <p className="hero-lede">{profile.summary}</p>
          <p className="hero-detail">
            I’m {profile.name}. I build the systems behind reliable releases: automation architecture,
            AI evaluation gates, agent integrations, and cloud-native quality infrastructure.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore the work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Professional summary">
          <div className="aside-index">ENGINEERING PROFILE / 001</div>
          <div className="aside-rule" />
          <p className="aside-label">CURRENT FOCUS</p>
          <p className="aside-value">AI quality engineering<br />Agentic systems<br />Automation architecture</p>
          <div className="aside-rule" />
          <p className="aside-label">FOUNDATION</p>
          <p className="aside-value">{profile.experience} engineering quality<br />M.Tech · Cloud Computing<br />IIT Patna</p>
          <div className="aside-bottom">{profile.location.toUpperCase()} <span>·</span> OPEN TO OPPORTUNITIES</div>
        </aside>
        <div className="hero-index">01 — ENGINEERING PROFILE</div>
      </section>

      <section className="metrics-band" aria-label="Career snapshot">
        <div className="section-shell metrics-grid">
          {profileData.metrics.map((metric) => (
            <article className="metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
          <article className="metric metric-note">
            <strong>Evidence</strong>
            <span>Linked code, merged PRs, and reproducible validation</span>
          </article>
        </div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-grid">
          <p className="eyebrow">THE PRINCIPLE</p>
          <p className="intro-statement">
            Not more test cases. Better engineering decisions — backed by <strong>observable behavior,
            repeatable evidence, and systems that hold up under failure.</strong>
          </p>
        </div>
      </section>

      <section className="section-shell work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED ENGINEERING WORK</p>
            <h2>Built. Tested.<br /><em>Contributed.</em></h2>
          </div>
          <p className="section-summary">
            Four focused projects across open-source engineering, AI quality, cloud research,
            and translation evaluation. Each project is labelled by its actual maturity.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <p className="project-category">{project.category}</p>
                <h3><a href={project.href} target="_blank" rel="noreferrer">{project.name} <span aria-hidden="true">↗</span></a></h3>
                <p className="project-description">{project.description}</p>
                <p className="project-stack">{project.stack}</p>
                {project.links.length > 0 && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                    ))}
                  </div>
                )}
              </div>
              <div className="project-status">{project.status}</div>
            </article>
          ))}
        </div>
        <p className="work-footnote">Project descriptions and links are synchronized from the structured data embedded in my <a href="https://github.com/Vikas1024/Vikas1024#readme" target="_blank" rel="noreferrer">GitHub profile README ↗</a>.</p>
      </section>

      <section className="interview-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SUPPORTING WORK</p>
              <h2>Interview projects<br /><em>& assessments.</em></h2>
            </div>
            <p className="section-summary">
              Technical assignments retained as supporting evidence. They are intentionally
              separated from original projects and upstream engineering contributions.
            </p>
          </div>
          <div className="interview-grid">
            {interviewProjects.map((project) => (
              <a className="interview-item" href={project.href} target="_blank" rel="noreferrer" key={project.href}>
                <span>{project.name}</span><span aria-hidden="true">↗</span>
                {project.description && <small>{project.description}</small>}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-grid">
          <div>
            <p className="eyebrow">03 / ENGINEERING APPROACH</p>
            <h2>Quality is an<br /><em>engineering property.</em></h2>
          </div>
          <div className="principles">
            <article><span>01</span><div><h3>Start with risk.</h3><p>Identify what can damage users, data, security, reliability, or delivery before choosing the test technique.</p></div></article>
            <article><span>02</span><div><h3>Make behavior observable.</h3><p>Design clear contracts, state transitions, diagnostics, and evidence so failures can be explained.</p></div></article>
            <article><span>03</span><div><h3>Test the boundaries.</h3><p>Validate authorization, lifecycle, concurrency, retries, timeouts, and failure recovery — not only happy paths.</p></div></article>
            <article><span>04</span><div><h3>Keep AI evaluation honest.</h3><p>Separate deterministic checks from semantic judgments. Use reviewed datasets and human oversight where needed.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section-shell about-section" id="about">
        <div>
          <p className="eyebrow">04 / ABOUT</p>
          <h2>Architecture mindset.<br /><em>Hands-on execution.</em></h2>
        </div>
        <div className="about-copy">
          <p>
            I bring {profile.experience} of experience in quality engineering, automation, test architecture,
            and technical leadership. My work spans enterprise delivery, scalable automation, API ecosystems,
            cloud-native infrastructure, and emerging AI systems.
          </p>
          <p>
            I’ve led QA teams, shaped engineering standards, built automation platforms, and contributed
            fixes and integrations to open-source agent infrastructure. I stay close to implementation
            because architecture only matters when it survives contact with real systems.
          </p>
          <div className="education-block">
            <p className="eyebrow">EDUCATION</p>
            {profile.education.map((item) => (
              <p key={item.degree}><strong>{item.degree}</strong><br />{item.institution} · {item.status}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-shell">
          <p className="eyebrow">05 / CAPABILITIES</p>
          <h2>Tools are useful.<br /><em>Engineering judgment matters more.</em></h2>
          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <div className="capability" key={capability}><span>{String(index + 1).padStart(2, "0")}</span>{capability}</div>
            ))}
          </div>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="section-shell">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Build something<br /><em>that holds up.</em></h2>
          <p className="contact-copy">Open to senior quality engineering, QA architecture, Staff SDET, and AI quality engineering opportunities.</p>
          <div className="contact-links">
            <a className="button button-primary" href={"mailto:" + profile.email}>Email me ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://github.com/Vikas1024/vikas-portfolio" target="_blank" rel="noreferrer">Portfolio source ↗</a>
          </div>
          <div className="footer-bottom"><span>© 2026 VIKAS BHAT</span><span>BUILT WITH INTENT. TESTED WITH EVIDENCE.</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
