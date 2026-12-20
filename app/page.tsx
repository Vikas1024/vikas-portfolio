const projects = [
  {
    number: "01",
    name: "Hachi",
    category: "Open-source agent framework · upstream contributions",
    description:
      "Engineering contributions across GitHub and GitLab integrations, agent execution reliability, gateway and filesystem security, SQLite recovery, and CI quality infrastructure.",
    stack: "Python · FastAPI · TypeScript · React · OAuth · SQLite · pytest",
    href: "https://github.com/OpenGigantic/hachi",
    links: [
      { label: "GitHub / GitLab integrations", href: "https://github.com/OpenGigantic/hachi/pull/750" },
      { label: "Execution reliability", href: "https://github.com/OpenGigantic/hachi/pull/757" },
      { label: "Gateway security", href: "https://github.com/OpenGigantic/hachi/pull/755" },
    ],
    status: "Merged upstream contributions",
  },
  {
    number: "02",
    name: "AI Support Quality Gate",
    category: "AI quality engineering · reference implementation",
    description:
      "A deterministic release gate for an AI-assisted support-summary workflow. Validates citations, ticket ownership, approval eligibility, API behavior, and recovery paths.",
    stack: "Playwright · TypeScript · API testing · CI/CD",
    href: "https://github.com/Vikas1024/ai-support-quality-gate",
    links: [],
    status: "Assessment-sized reference implementation",
  },
  {
    number: "03",
    name: "Predictive Autoscaler",
    category: "Cloud-native ML research · IIT Patna",
    description:
      "A Kubernetes research prototype exploring multi-horizon CPU forecasting, workload experiments, Prometheus telemetry, and bounded predictive scaling.",
    stack: "Python · scikit-learn · Kubernetes · Prometheus · Docker",
    href: "https://github.com/Vikas1024/ai-predictive-autoscaler",
    links: [
      { label: "Predictive controller", href: "https://github.com/Vikas1024/ai-predictive-autoscaler/pull/1" },
      { label: "Recovery and capacity hardening", href: "https://github.com/Vikas1024/ai-predictive-autoscaler/pull/2" },
    ],
    status: "Experimental · shadow-first",
  },
  {
    number: "04",
    name: "Sycamore Automation",
    category: "Automation architecture · UI and API",
    description:
      "A Playwright and TypeScript framework with Page Objects, reusable fixtures, API clients, environment-aware configuration, and failure diagnostics.",
    stack: "Playwright · TypeScript · API automation · Fixtures",
    href: "https://github.com/Vikas1024/sycamore_automation",
    links: [],
    status: "Framework engineering",
  },
  {
    number: "05",
    name: "AI Translation Evaluation",
    category: "LLM evaluation · early-stage project",
    description:
      "An evolving benchmark framework with dataset validation, an OpenAI translation adapter, deterministic checks, structured LLM-as-a-judge scoring, regression baselines, and JSON/CSV exports.",
    stack: "Python · Pydantic · pytest · OpenAI API",
    href: "https://github.com/Vikas1024/ai-translation-eval",
    links: [],
    status: "In progress",
  },
] as const;

const capabilities = [
  "Quality engineering strategy",
  "Test architecture and platform design",
  "Playwright and TypeScript",
  "Python and Java automation",
  "API and distributed-system testing",
  "LLM and agentic AI evaluation",
  "MCP and Git provider integrations",
  "Docker, Kubernetes and cloud",
  "CI/CD and release quality gates",
  "Reliability, security and observability",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Vikas Bhat home">VB<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> QUALITY ENGINEERING · AI · SYSTEMS</p>
          <h1>Make complex<br />software <em>trustworthy.</em></h1>
          <p className="hero-lede">
            I’m Vikas Bhat — a Quality Engineering Architect and automation platform builder with 11+ years across test strategy, engineering leadership, and hands-on delivery.
          </p>
          <p className="hero-detail">
            I build the systems behind reliable releases: automation frameworks, AI evaluation gates, agent integrations, and cloud-native test infrastructure.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="mailto:aerovikas24@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Professional summary">
          <div className="aside-index">PROFILE / 001</div>
          <div className="aside-rule" />
          <p className="aside-label">CURRENT FOCUS</p>
          <p className="aside-value">AI quality engineering<br />Agentic systems<br />Automation architecture</p>
          <div className="aside-rule" />
          <p className="aside-label">FOUNDATION</p>
          <p className="aside-value">11+ years engineering quality<br />M.Tech · Cloud Computing<br />IIT Patna</p>
          <div className="aside-bottom">NEW DELHI, INDIA <span>·</span> OPEN TO OPPORTUNITIES</div>
        </aside>
        <div className="hero-index">01 — ENGINEERING PROFILE</div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-grid">
          <p className="eyebrow">THE WORK</p>
          <p className="intro-statement">
            Not just more tests. Better engineering decisions — backed by <strong>observable behavior, repeatable evidence, and systems that hold up under failure.</strong>
          </p>
        </div>
      </section>

      <section className="section-shell work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>Built, tested,<br /><em>contributed.</em></h2>
          </div>
          <p className="section-summary">
            Five projects across open-source engineering, AI quality, cloud research, and automation architecture. Each is labelled by its actual maturity.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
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
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-grid">
          <div>
            <p className="eyebrow">02 / ENGINEERING APPROACH</p>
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
          <p className="eyebrow">03 / ABOUT</p>
          <h2>Architecture mindset.<br /><em>Hands-on execution.</em></h2>
        </div>
        <div className="about-copy">
          <p>
            I bring 11+ years of experience in quality engineering, automation, test architecture, and technical leadership. My work spans enterprise delivery, scalable automation, API ecosystems, cloud-native infrastructure, and emerging AI systems.
          </p>
          <p>
            I’ve led QA teams, shaped engineering standards, built automation platforms, and contributed fixes and integrations to open-source agent infrastructure. I stay close to implementation because architecture only matters when it survives contact with real systems.
          </p>
          <div className="education-block">
            <p className="eyebrow">EDUCATION</p>
            <p><strong>M.Tech, Cloud Computing</strong><br />IIT Patna · expected Dec 2026</p>
            <p><strong>B.Tech, Aerospace Engineering</strong><br />Hindustan Aviation Academy · Bengaluru</p>
          </div>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-shell">
          <p className="eyebrow">04 / CAPABILITIES</p>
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
          <p className="eyebrow">05 / CONTACT</p>
          <h2>Build something<br /><em>that holds up.</em></h2>
          <p className="contact-copy">Open to senior quality engineering, QA architecture, Staff SDET, and AI quality engineering opportunities.</p>
          <div className="contact-links">
            <a className="button button-primary" href="mailto:aerovikas24@gmail.com">Email me ↗</a>
            <a href="https://www.linkedin.com/in/vikas-bhat-727b2556/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Vikas1024" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <div className="footer-bottom"><span>© 2026 VIKAS BHAT</span><span>BUILT WITH INTENT. TESTED WITH EVIDENCE.</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
