import { useEffect, useMemo, useState } from 'react';
import {
  FiArrowRight,
  FiCloud,
  FiCommand,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMonitor,
  FiRadio,
  FiSend,
  FiShield,
  FiTerminal,
  FiZap,
} from 'react-icons/fi';
import useLenis from './effects/useLenis';
import { portfolioData } from './data/portfolio';

const sectionList = [
  { id: 'inicio', label: 'Solutions' },
  { id: 'perfil', label: 'Expertise' },
  { id: 'stack', label: 'Stack' },
  { id: 'proyectos', label: 'Studies' },
  { id: 'lab', label: 'Lab' },
  { id: 'experiencia', label: 'History' },
  { id: 'contacto', label: 'Contact' },
];

const stackIconMap = {
  backend: FiDatabase,
  frontend: FiMonitor,
  database: FiLayers,
  infra: FiCloud,
  cms: FiGlobe,
  ai: FiZap,
};

const highlightIcons = [FiCommand, FiShield, FiMonitor, FiCpu];
const nodeClasses = ['node-1', 'node-2', 'node-3', 'node-4', 'node-5', 'node-6'];

function App() {
  useLenis();

  const { personal, highlights, stackGroups, projects, experience, terminalCommands, contact } =
    portfolioData;

  const commandKeys = Object.keys(terminalCommands);
  const [activeSection, setActiveSection] = useState(sectionList[0].id);
  const [activeStack, setActiveStack] = useState(stackGroups[0]?.id ?? '');
  const [activeCommand, setActiveCommand] = useState(commandKeys[0] ?? '');
  const [heroOffset, setHeroOffset] = useState({ x: 0, y: 0 });

  const selectedStack = useMemo(
    () => stackGroups.find((item) => item.id === activeStack) ?? stackGroups[0],
    [activeStack, stackGroups]
  );

  useEffect(() => {
    const sections = document.querySelectorAll('[data-section]');

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-45% 0px -35% 0px',
        threshold: [0.2, 0.4, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleHeroMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;

    setHeroOffset({ x, y });
  };

  const handleHeroLeave = () => {
    setHeroOffset({ x: 0, y: 0 });
  };

  const terminalOutput = terminalCommands[activeCommand] ?? '';

  return (
    <div className="site-shell">
      <div className="page-noise" />

      <header className="topbar">
        <a href="#inicio" className="brandmark" aria-label="Ir al inicio">
          <span className="brandmark-core">ARCHITECT_CORE</span>
          <span className="brandmark-name">{personal.name}</span>
        </a>

        <nav className="topnav" aria-label="Primary navigation">
          {sectionList.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="topbar-cta">
          Hire Architect
        </a>
      </header>

      <main className="page">
        <section
          id="inicio"
          data-section
          className="hero-panel"
          onMouseMove={handleHeroMove}
          onMouseLeave={handleHeroLeave}
        >
          <div
            className="hero-grid-overlay"
            style={{
              transform: `translate(${heroOffset.x * -18}px, ${heroOffset.y * -18}px)`,
            }}
          />
          <div
            className="hero-glow hero-glow-primary"
            style={{
              transform: `translate(${heroOffset.x * 32}px, ${heroOffset.y * 24}px)`,
            }}
          />
          <div
            className="hero-glow hero-glow-secondary"
            style={{
              transform: `translate(${heroOffset.x * -20}px, ${heroOffset.y * -12}px)`,
            }}
          />

          <div className="hero-copy">
            <p className="section-label">Systems engineering v4.2</p>
            <h1 className="hero-title">
              <span className="hero-title-line">Construyendo</span>
              <span className="hero-title-line hero-title-accent">sistemas resilientes</span>
              <span className="hero-title-line">para operaciones reales.</span>
            </h1>
            <p className="hero-role">{personal.role}</p>
            <p className="hero-text">{personal.headline}</p>

            <div className="hero-actions">
              <a href="#proyectos" className="btn btn-primary">
                {personal.ctaPrimary}
                <FiArrowRight aria-hidden="true" />
              </a>
              <a href="#lab" className="btn btn-secondary">
                Command Center
              </a>
            </div>

            <div className="hero-badges">
              {personal.badges.map((badge) => (
                <span key={badge} className="micro-chip">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <article className="console-card">
              <div className="window-chrome">
                <span className="chrome-dot red" />
                <span className="chrome-dot amber" />
                <span className="chrome-dot green" />
                <p>profile.load()</p>
              </div>

              <div className="console-body">
                <p>
                  <span className="console-prompt">$</span> init kevin.profile
                </p>
                <p>
                  <span className="console-key">name</span>
                  <span className="console-value">{personal.name}</span>
                </p>
                <p>
                  <span className="console-key">role</span>
                  <span className="console-value">{personal.role}</span>
                </p>
                <p>
                  <span className="console-key">focus</span>
                  <span className="console-value">Business systems / data / automation</span>
                </p>
                <p>
                  <span className="console-key">location</span>
                  <span className="console-value">{personal.location}</span>
                </p>
              </div>
            </article>

            <div className="metric-grid">
              {personal.metrics.map((metric) => (
                <article key={metric.label} className="metric-card">
                  <p className="metric-value">{metric.value}</p>
                  <p className="metric-label">{metric.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-environment">
            <span className="environment-label">Current environment</span>
            <span className="environment-value">REMOTE / BUSINESS SYSTEMS / PRODUCTION READY</span>
          </div>
        </section>

        <section id="perfil" data-section className="section-band about-band">
          <div className="about-visual">
            <article className="portrait-panel">
              <p className="portrait-kicker">System profile</p>
              <div className="portrait-core">
                <span className="portrait-grid" />
                <span className="portrait-initials">KP</span>
              </div>
              <div className="portrait-meta">
                <p className="portrait-role">{personal.role}</p>
                <p className="portrait-copy">
                  Arquitectura, ejecucion y criterio tecnico aplicado a producto real.
                </p>
              </div>
              <div className="portrait-badge">
                <span className="portrait-badge-value">{personal.metrics[0]?.value}</span>
                <span className="portrait-badge-label">{personal.metrics[0]?.label}</span>
              </div>
            </article>
          </div>

          <div className="about-copy">
            <p className="section-label">The philosophy</p>
            <h2 className="section-title">El codigo cambia. La arquitectura sostiene.</h2>
            <p className="section-copy">{personal.summary}</p>

            <div className="principles-grid">
              {highlights.map((item, index) => {
                const Icon = highlightIcons[index] ?? FiCpu;

                return (
                  <article key={item.title} className="principle-card">
                    <span className="principle-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="stack" data-section className="section-band stack-band">
          <div className="section-heading centered">
            <p className="section-label">Technical infrastructure</p>
            <h2 className="section-title">Mapa tecnico con jerarquia visual clara.</h2>
            <p className="section-copy">
              El stack se presenta como un sistema vivo. Cada bloque resume contexto, uso real y
              especialidad, no solo una lista de herramientas.
            </p>
          </div>

          <div className="stack-grid">
            <article className="stack-feature">
              <div className="stack-feature-top">
                <p className="section-label">Active stack node</p>
                <h3>{selectedStack.label}</h3>
                <p>{selectedStack.detail}</p>
              </div>

              <div className="stack-feature-tools">
                {selectedStack.tools.map((tool) => (
                  <span key={tool} className="stack-chip">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="stack-feature-list">
                <p className="stack-subtitle">Aplicacion real</p>
                <ul>
                  {selectedStack.useCases.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>

            {stackGroups.map((group) => {
              const Icon = stackIconMap[group.id] ?? FiCpu;

              return (
                <button
                  key={group.id}
                  type="button"
                  className={`stack-tile ${activeStack === group.id ? 'active' : ''}`}
                  onClick={() => setActiveStack(group.id)}
                >
                  <span className="stack-tile-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="stack-tile-title">{group.label}</span>
                  <span className="stack-tile-copy">{group.tools.slice(0, 3).join(' / ')}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section id="proyectos" data-section className="section-band projects-band">
          <div className="section-heading split">
            <div>
              <p className="section-label">Project registry</p>
              <h2 className="section-title">Deployed assets</h2>
            </div>
            <div className="project-legend">
              <span>
                <i className="legend-dot success" />
                Live status
              </span>
              <span>
                <i className="legend-dot accent" />
                Technical depth
              </span>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`project-card ${index === 0 ? 'featured' : ''}`}
              >
                <div className={`project-visual ${project.id}`}>
                  <div className="project-visual-overlay" />
                  <span className="project-badge">{project.status}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-body">
                  <div className="project-head">
                    <div>
                      <h3>{project.title}</h3>
                      <p className="project-role">{project.role}</p>
                    </div>
                    <span className="project-arrow">
                      <FiArrowRight aria-hidden="true" />
                    </span>
                  </div>

                  <p className="project-summary">{project.challenge}</p>

                  <div className="project-detail-grid">
                    <article className="project-detail-block">
                      <span>Solucion</span>
                      <p>{project.solution}</p>
                    </article>
                    <article className="project-detail-block">
                      <span>Resultado</span>
                      <p>{project.result}</p>
                    </article>
                  </div>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item} className="stack-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="lab" data-section className="section-band lab-band">
          <div className="section-heading centered">
            <p className="section-label">Experimental</p>
            <h2 className="section-title">The visual playground</h2>
            <p className="section-copy">
              La parte interactiva no es decorativa. Funciona como un pequeno mapa tecnico para
              explorar servicios, stack y foco operativo.
            </p>
          </div>

          <div className="lab-stage">
            <div className="lab-diagram">
              <div className="lab-core" />
              {stackGroups.map((group, index) => {
                const Icon = stackIconMap[group.id] ?? FiCpu;

                return (
                  <button
                    key={group.id}
                    type="button"
                    className={`network-node ${nodeClasses[index]} ${
                      activeStack === group.id ? 'active' : ''
                    }`}
                    onClick={() => setActiveStack(group.id)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{group.label}</span>
                  </button>
                );
              })}
            </div>

            <article className="lab-console">
              <div className="window-chrome">
                <span className="chrome-dot red" />
                <span className="chrome-dot amber" />
                <span className="chrome-dot green" />
                <p>command-center.sh</p>
              </div>

              <div className="lab-console-body">
                <div className="command-list">
                  {commandKeys.map((command) => (
                    <button
                      key={command}
                      type="button"
                      className={`command-chip ${activeCommand === command ? 'active' : ''}`}
                      onClick={() => setActiveCommand(command)}
                    >
                      <FiTerminal aria-hidden="true" />
                      {command}
                    </button>
                  ))}
                </div>

                <div className="terminal-output">
                  <p className="terminal-line">
                    <span className="console-prompt">$</span>
                    run {activeCommand}
                  </p>
                  <p>{terminalOutput}</p>
                </div>

                <div className="lab-stack-preview">
                  <p className="stack-subtitle">Nodo activo</p>
                  <h3>{selectedStack.label}</h3>
                  <p>{selectedStack.detail}</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="experiencia" data-section className="section-band experience-band">
          <div className="section-heading">
            <div>
              <p className="section-label">Career evolution</p>
              <h2 className="section-title">Capacidad operativa explicada con claridad.</h2>
            </div>
          </div>

          <div className="timeline-list">
            {experience.map((item, index) => (
              <article key={item.title} className="timeline-item">
                <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" data-section className="contact-band">
          <div className="contact-copy">
            <p className="section-label">Initialize consultation</p>
            <h2 className="section-title">{contact.title}</h2>
            <p className="section-copy">{contact.subtitle}</p>

            <div className="contact-points">
              <div className="contact-point">
                <span className="contact-icon">
                  <FiMail aria-hidden="true" />
                </span>
                <div>
                  <p>Email</p>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>

              <div className="contact-point">
                <span className="contact-icon">
                  <FiMapPin aria-hidden="true" />
                </span>
                <div>
                  <p>Location</p>
                  <span>{personal.location}</span>
                </div>
              </div>

              <div className="contact-point">
                <span className="contact-icon">
                  <FiRadio aria-hidden="true" />
                </span>
                <div>
                  <p>Status</p>
                  <span>{personal.availability}</span>
                </div>
              </div>
            </div>

            <p className="contact-note">{contact.secondary}</p>
          </div>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label className="field">
              <span>Client identity</span>
              <input type="text" placeholder="Tu nombre" />
            </label>

            <label className="field">
              <span>Digital coordinate</span>
              <input type="email" placeholder="tuemail@empresa.com" />
            </label>

            <label className="field">
              <span>Project scope</span>
              <textarea
                rows="4"
                placeholder="Describe brevemente el tipo de sistema, vacante o problema a resolver."
              />
            </label>

            <button type="submit" className="btn btn-primary submit-button">
              Establish connection
              <FiSend aria-hidden="true" />
            </button>
          </form>
        </section>
      </main>

      <footer className="footer-shell">
        <div className="footer-brand">SYSTEMS ARCHITECT</div>
        <div className="footer-links">
          <a href="#stack">Specs</a>
          <a href="#lab">Terminal</a>
          <a href="#proyectos">Cases</a>
          <a href="#contacto">Contact</a>
        </div>
        <div className="footer-copy">Portfolio / encrypted delivery mode</div>
      </footer>
    </div>
  );
}

export default App;
