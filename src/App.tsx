import { useEffect, useState, type ReactNode } from 'react'

type IconName =
  | 'arrow'
  | 'briefcase'
  | 'code'
  | 'database'
  | 'external'
  | 'github'
  | 'layers'
  | 'linkedin'
  | 'lock'
  | 'mail'
  | 'menu'
  | 'settings'
  | 'spark'
  | 'terminal'
  | 'x'

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 12h18" /></>,
  code: <><path d="m8 9-4 3 4 3" /><path d="m16 9 4 3-4 3" /><path d="m14 5-4 14" /></>,
  database: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v6c0 1.66 3.13 3 7 3s7-1.34 7-3V5" /><path d="M5 11v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" /></>,
  external: <><path d="M15 4h5v5" /><path d="m10 14 10-10" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>,
  github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.36 6.8-1.62 6.8-7.25A5.7 5.7 0 0 0 19.3 3.3 5.3 5.3 0 0 0 19.15.4S18 0 15 1.9a13.4 13.4 0 0 0-7 0C5 0 3.85.4 3.85.4A5.3 5.3 0 0 0 3.7 3.3a5.7 5.7 0 0 0-1.5 3.95c0 5.62 3.5 6.88 6.8 7.25A4.8 4.8 0 0 0 8 18v4m-4-5c-3 .9-3-1.5-4-2" />,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
  lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 17h16" /></>,
  settings: <><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
  spark: <><path d="m12 3-1.4 3.6a6.2 6.2 0 0 1-3.5 3.5L3.5 11.5l3.6 1.4a6.2 6.2 0 0 1 3.5 3.5L12 20l1.4-3.6a6.2 6.2 0 0 1 3.5-3.5l3.6-1.4-3.6-1.4a6.2 6.2 0 0 1-3.5-3.5L12 3Z" /></>,
  terminal: <><path d="m4 17 6-6-6-6" /><path d="M12 19h8" /></>,
  x: <><path d="M5 5l14 14" /><path d="M19 5 5 19" /></>,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}

type Project = {
  index: string
  title: string
  type: string
  description: string
  stack: string[]
  featured: boolean
  accent: string
  categories: string[]
  href: string
}

type PortfolioData = {
  profile: {
    name: string
    headline: string
    headlineAccent: string
    intro: string
    aboutLead: string
    aboutFirst: string
    aboutSecond: string
    email: string
  }
  socials: { label: string; href: string; icon: IconName }[]
  projects: Project[]
  skillGroups: { title: string; icon: IconName; skills: string[] }[]
  journey: { date: string; title: string; text: string }[]
}

const initialPortfolio: PortfolioData = {
profile: {
  name: 'Ghazanfar Mehmood',
  headline: 'Building Digital Products.',
  headlineAccent: 'Exploring Intelligent Systems.',
  intro: 'a Software Engineering student, full-stack developer, and AI/ML enthusiast building thoughtful products at the intersection of code and intelligence.',
  aboutLead: 'I’m a Software Engineering student at PUCIT, passionate about translating ambitious ideas into dependable digital products.',
  aboutFirst: 'My work spans full-stack web and mobile development, with a growing focus on AI-powered systems. I enjoy understanding the whole product—from the first line of backend logic to the final interaction on screen.',
  aboutSecond: 'I’m most energized by meaningful problems, fast learning, and building software that feels as good as it works.',
  email: 'ghazanfar@example.com',
},
socials: [
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' as IconName },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' as IconName },
  { label: 'Email', href: 'mailto:ghazanfar@example.com', icon: 'mail' as IconName },
],

projects: [
  {
    index: '01',
    title: 'Researchly',
    type: 'AI Research Platform',
    description: 'An intelligent research assistant that turns complex questions into grounded, source-aware answers through retrieval-augmented generation.',
    stack: ['Python', 'FastAPI', 'LangChain', 'RAG'],
    featured: true,
    accent: 'blue',
    categories: ['AI/ML', 'Python', 'Web'],
    href: '#',
  },
  {
    index: '02',
    title: 'TDSSignTest',
    type: 'Mobile Application',
    description: 'A polished React Native experience published on Google Play, designed to make sign-based testing simple and accessible.',
    stack: ['React Native', 'JavaScript', 'Android'],
    featured: false,
    accent: 'violet',
    categories: ['App'],
    href: '#',
  },
  {
    index: '03',
    title: 'MERN Inventory',
    type: 'Full-Stack System',
    description: 'A complete inventory management application with product tracking, robust workflows, and clear operational insights.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    featured: false,
    accent: 'cyan',
    categories: ['Web'],
    href: '#',
  },
  {
    index: '04',
    title: 'Python Apps',
    type: 'Productivity Suite',
    description: 'A collection of focused desktop utilities, including a secure password manager and a productivity-first Pomodoro timer.',
    stack: ['Python', 'Tkinter', 'Automation'],
    featured: false,
    accent: 'amber',
    categories: ['Python'],
    href: '#',
  },
],

skillGroups: [
  { title: 'Frontend', icon: 'layers' as IconName, skills: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS'] },
  { title: 'Backend', icon: 'terminal' as IconName, skills: ['Node.js', 'Express', 'Python', 'FastAPI'] },
  { title: 'AI / ML', icon: 'spark' as IconName, skills: ['LangChain', 'RAG', 'LLMs'] },
  { title: 'Databases', icon: 'database' as IconName, skills: ['MongoDB', 'PostgreSQL'] },
  { title: 'Tools', icon: 'code' as IconName, skills: ['Git', 'Docker', 'C++'] },
],

journey: [
  { date: 'Present', title: 'Advanced AI Systems', text: 'Deepening my work in RAG, LLM orchestration, and practical AI engineering.' },
  { date: '2024', title: 'Product Building', text: 'Built Researchly and shipped TDSSignTest to the Google Play Store.' },
  { date: '2023', title: 'Full-Stack Foundations', text: 'Developed end-to-end applications with the MERN stack and explored hackathons.' },
  { date: 'PUCIT', title: 'Software Engineering', text: 'Studying software engineering while turning theory into useful, real-world products.' },
],
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  )
}

function Navbar({ projectPage = false }: { projectPage?: boolean }) {
  const [open, setOpen] = useState(false)
  const links = ['About', 'Projects', 'Skills', 'Journey', 'Contact']
  return (
    <header className="nav-shell">
      <nav className="nav container" aria-label="Main navigation">
        <a href={projectPage ? '/' : '#top'} className="brand" aria-label="Ghazanfar Mehmood home">GM<span>.</span></a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <a
              key={link}
              href={link === 'Projects' ? '/projects' : `${projectPage ? '/' : ''}#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a href={`${projectPage ? '/' : ''}#contact`} className="nav-cta" onClick={() => setOpen(false)}>Let’s talk <Icon name="arrow" size={16} /></a>
        </div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </nav>
    </header>
  )
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Abstract visualization of code and artificial intelligence">
      <div className="visual-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="code-window">
        <div className="window-bar"><span /><span /><span /><small>intelligence.py</small></div>
        <div className="code-lines">
          <p><i>01</i><span className="pink">class</span> <strong>Builder</strong>:</p>
          <p><i>02</i>&nbsp;&nbsp;<span className="pink">def</span> <b>create</b>(idea):</p>
          <p><i>03</i>&nbsp;&nbsp;&nbsp;&nbsp;product = <span className="blue">craft</span>(idea)</p>
          <p><i>04</i>&nbsp;&nbsp;&nbsp;&nbsp;<span className="pink">return</span> product.<b>ship</b>()</p>
          <p className="muted-line"><i>05</i></p>
          <p><i>06</i>future = <span className="blue">explore_ai</span>()</p>
        </div>
      </div>
      <div className="floating-chip chip-top"><span className="chip-icon"><Icon name="spark" size={16} /></span><div><small>Currently learning</small><strong>Agentic AI</strong></div></div>
      <div className="floating-chip chip-bottom"><span className="status-pulse" /><div><small>System status</small><strong>Ready to build</strong></div></div>
      <div className="node n1" /><div className="node n2" /><div className="node n3" />
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''} accent-${project.accent}`}>
      <div className="project-art">
        <div className="project-number">{project.index}</div>
        {project.title === 'Researchly' && <div className="art-search"><Icon name="spark" size={22} /><span>How can AI accelerate research?</span><Icon name="arrow" size={18} /></div>}
        {project.title === 'TDSSignTest' && <div className="phone"><div className="phone-top" /><span>TDS</span><strong>Sign Test</strong><div className="phone-button">Start test</div></div>}
        {project.title === 'MERN Inventory' && <div className="dashboard"><div className="dash-side" /><div className="dash-main"><span /><span /><div className="bars"><i /><i /><i /><i /></div></div></div>}
        {project.title === 'Python Apps' && <div className="timer"><small>FOCUS</small><strong>25:00</strong><div><i /><i /></div></div>}
      </div>
      <div className="project-content">
        <div className="project-meta"><span>{project.type}</span><a href={project.href} aria-label={`View ${project.title}`}><Icon name="external" size={18} /></a></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </article>
  )
}

function HomePage({ portfolio }: { portfolio: PortfolioData }) {
  const { profile, socials, projects, skillGroups, journey } = portfolio
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div id="top">
      <Navbar />
      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="availability"><span /> Available for opportunities</div>
            <h1>{profile.headline}<br /><em>{profile.headlineAccent}</em></h1>
            <p className="hero-intro">I’m <strong>{profile.name}</strong> — {profile.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="/projects">View projects <Icon name="arrow" size={18} /></a>
              <a className="button secondary" href="#contact">Contact me</a>
            </div>
            <div className="social-row">
              <span>Find me online</span>
              <div />
              {socials.map((social) => <a key={social.label} href={social.href} aria-label={social.label}><Icon name={social.icon} size={18} /></a>)}
            </div>
          </div>
          <HeroVisual />
        </section>

        <section id="about" className="section about container">
          <SectionHeading eyebrow="01 / About" title="Driven by curiosity. Grounded in craft." />
          <div className="about-grid">
            <Reveal className="about-lead"><p>{profile.aboutLead}</p></Reveal>
            <Reveal className="about-copy">
              <p>{profile.aboutFirst}</p>
              <p>{profile.aboutSecond}</p>
              <div className="principles">
                <span><b>01</b> Build with purpose</span>
                <span><b>02</b> Learn relentlessly</span>
                <span><b>03</b> Sweat the details</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <SectionHeading eyebrow="02 / Selected Work" title="Products, not just projects." copy="A selection of practical products built to solve real problems and explore emerging technology." />
            <div className="projects-grid">
              {projects.map((project) => <Reveal key={project.title}><ProjectCard project={project} /></Reveal>)}
            </div>
            <Reveal className="view-all-wrap">
              <a className="button secondary view-all-button" href="/projects">Explore all projects <Icon name="arrow" size={18} /></a>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section skills container">
          <SectionHeading eyebrow="03 / Toolkit" title="Technologies I build with." copy="A modern toolkit spanning interfaces, infrastructure, and intelligent systems." />
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <Reveal className={`skill-card skill-${i}`} key={group.title}>
                <div className="skill-title"><span><Icon name={group.icon} size={20} /></span><h3>{group.title}</h3></div>
                <div className="skill-list">{group.skills.map((skill) => <span key={skill}><i>{skill.slice(0, 2).toUpperCase()}</i>{skill}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="journey" className="section journey-section">
          <div className="container">
            <SectionHeading eyebrow="04 / Journey" title="Learning by building." copy="A path shaped by education, experimentation, hackathons, and shipping products." />
            <div className="timeline">
              {journey.map((item, i) => (
                <Reveal className="timeline-item" key={item.title}>
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-dot"><span>{String(i + 1).padStart(2, '0')}</span></div>
                  <div className="timeline-content"><h3>{item.title}</h3><p>{item.text}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section exploring container">
          <Reveal className="explore-panel">
            <div className="explore-copy"><span className="eyebrow">Now / Exploring</span><h2>Always learning.<br />Always <em>evolving.</em></h2><p>Following the edges of what’s possible, one experiment at a time.</p></div>
            <div className="explore-list">
              {['AI Engineering', 'Multi-Agent Systems', 'Advanced RAG', 'Open Source'].map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><Icon name="arrow" size={18} /></div>)}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="section contact container">
          <Reveal className="contact-inner">
            <span className="eyebrow">05 / Let’s Connect</span>
            <h2>Have an idea?<br /><em>Let’s build something.</em></h2>
            <p>I’m always open to interesting projects, collaborations, and conversations about technology.</p>
            <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <Icon name="arrow" size={24} /></a>
            <div className="contact-socials">
              {socials.slice(0, 2).map((social) => <a key={social.label} href={social.href}><Icon name={social.icon} size={18} />{social.label}<Icon name="external" size={14} /></a>)}
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a href="#top" className="brand">GM<span>.</span></a>
          <p>Designed &amp; built by {portfolio.profile.name}</p>
          <div>{socials.map((social) => <a key={social.label} href={social.href} aria-label={social.label}><Icon name={social.icon} size={17} /></a>)}</div>
        </div>
      </footer>
    </div>
  )
}

const defaultFilters = ['AI/ML', 'Python', 'Web', 'App', 'Robotics/Systems']

function ProjectsPage({ portfolio }: { portfolio: PortfolioData }) {
  const { projects, socials } = portfolio
  const filters = ['All', ...Array.from(new Set([...defaultFilters, ...projects.flatMap((project) => project.categories)]))]
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.categories.includes(activeFilter))

  return (
    <div id="top">
      <Navbar projectPage />
      <main className="all-projects-page">
        <section className="projects-hero container">
          <div className="projects-breadcrumb"><a href="/">Home</a><span>/</span><strong>Projects</strong></div>
          <div className="projects-hero-grid">
            <div>
              <span className="eyebrow">Project Archive</span>
              <h1>Work built with<br /><em>intent and curiosity.</em></h1>
            </div>
            <div className="projects-hero-copy">
              <p>A growing collection of intelligent systems, full-stack products, mobile experiences, and focused software experiments.</p>
              <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Projects<br />and counting</span></div>
            </div>
          </div>
        </section>

        <section className="projects-archive">
          <div className="container">
            <div className="filter-bar" aria-label="Filter projects by category">
              <span className="filter-label">Filter by</span>
              <div className="filter-options">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={activeFilter === filter ? 'active' : ''}
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={activeFilter === filter}
                  >
                    {filter}
                    <span>
                      {filter === 'All'
                        ? projects.length
                        : projects.filter((project) => project.categories.includes(filter)).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="archive-status">
              <p>Showing <strong>{visibleProjects.length}</strong> {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
              <span>{activeFilter}</span>
            </div>

            {visibleProjects.length > 0 ? (
              <div className="projects-grid archive-grid">
                {visibleProjects.map((project) => <ProjectCard key={`${activeFilter}-${project.title}`} project={project} />)}
              </div>
            ) : (
              <div className="empty-projects">
                <span><Icon name="terminal" size={26} /></span>
                <h2>Work in progress.</h2>
                <p>No projects in this category are ready to showcase yet. Check back soon as the archive keeps growing.</p>
                <button onClick={() => setActiveFilter('All')}>View all projects <Icon name="arrow" size={17} /></button>
              </div>
            )}
          </div>
        </section>

        <section className="archive-contact container">
          <div>
            <span className="eyebrow">Have a project in mind?</span>
            <h2>Let’s create the next one.</h2>
          </div>
          <a className="button primary" href="/#contact">Start a conversation <Icon name="arrow" size={18} /></a>
        </section>
      </main>
      <footer>
        <div className="container footer-inner">
          <a href="/" className="brand">GM<span>.</span></a>
          <p>Designed &amp; built by {portfolio.profile.name}</p>
          <div>{socials.map((social) => <a key={social.label} href={social.href} aria-label={social.label}><Icon name={social.icon} size={17} /></a>)}</div>
        </div>
      </footer>
    </div>
  )
}

type AdminSection = 'overview' | 'profile' | 'projects' | 'skills' | 'journey'

const adminSections: { id: AdminSection; label: string; icon: IconName }[] = [
  { id: 'overview', label: 'Overview', icon: 'layers' },
  { id: 'profile', label: 'Profile', icon: 'settings' },
  { id: 'projects', label: 'Projects', icon: 'briefcase' },
  { id: 'skills', label: 'Skills', icon: 'code' },
  { id: 'journey', label: 'Journey', icon: 'terminal' },
]

function AdminPage({
  portfolio,
  onChange,
  saveStatus,
}: {
  portfolio: PortfolioData
  onChange: (next: PortfolioData) => void
  saveStatus: 'saved' | 'saving' | 'error'
}) {
  const [section, setSection] = useState<AdminSection>('overview')
  const [editingProject, setEditingProject] = useState<string | null>(null)
  const [logoutError, setLogoutError] = useState('')
  const updateProfile = (key: keyof PortfolioData['profile'], value: string) => {
    const socials = key === 'email'
      ? portfolio.socials.map((social) => social.label.toLowerCase() === 'email' ? { ...social, href: `mailto:${value}` } : social)
      : portfolio.socials
    onChange({ ...portfolio, profile: { ...portfolio.profile, [key]: value }, socials })
  }
  const updateProject = (index: number, patch: Partial<Project>) => {
    onChange({ ...portfolio, projects: portfolio.projects.map((project, i) => i === index ? { ...project, ...patch } : project) })
  }
  const addProject = () => {
    const project: Project = {
      index: String(Math.max(0, ...portfolio.projects.map((item) => Number(item.index) || 0)) + 1).padStart(2, '0'),
      title: 'New project',
      type: 'Project type',
      description: '',
      stack: [],
      featured: false,
      accent: 'blue',
      categories: ['Web'],
      href: '#',
    }
    onChange({ ...portfolio, projects: [...portfolio.projects, project] })
    setEditingProject(project.index)
  }
  const signOut = async () => {
    setLogoutError('')
    try {
      const response = await fetch('/api/admin/auth', { method: 'DELETE' })
      if (!response.ok) throw new Error(`Logout failed with status ${response.status}`)
      window.location.assign('/admin/login')
    } catch (error) {
      console.error('Unable to sign out:', error)
      setLogoutError('Could not sign out. Please try again.')
    }
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a href="/" className="admin-brand"><span className="admin-brand-mark">G.</span><span>Portfolio<br /><small>CONTENT STUDIO</small></span></a>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav aria-label="Admin sections">
          {adminSections.map((item) => (
            <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => setSection(item.id)}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.id === 'projects' && <span className="admin-nav-count">{portfolio.projects.length}</span>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="/" className="admin-view-site"><Icon name="external" size={16} /> View live portfolio</a>
          <div className="admin-user"><span>GM</span><div><strong>{portfolio.profile.name}</strong><small>Portfolio owner</small></div></div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">Workspace <span>/</span> <strong>{adminSections.find((item) => item.id === section)?.label}</strong></div>
          <div className="admin-top-actions"><span className={`save-indicator ${saveStatus}`}><i />{saveStatus === 'error' ? 'Save failed' : saveStatus === 'saving' ? 'Saving changes' : 'All changes saved'}</span><button className="admin-logout-button" onClick={signOut}><Icon name="x" size={15} /> Sign out</button><a href="/" aria-label="Open portfolio"><Icon name="external" size={18} /></a></div>
        </header>

        <div className="admin-content">
          {logoutError && <p className="admin-logout-error" role="alert">{logoutError}</p>}
          {section === 'overview' && (
            <>
              <div className="admin-page-heading"><div><span className="admin-eyebrow">YOUR WORKSPACE</span><h1>Good to see you, {portfolio.profile.name.split(' ')[0]}.</h1><p>Keep your portfolio fresh by updating your profile, projects, and skills.</p></div><a className="admin-preview-button" href="/" target="_blank" rel="noreferrer"><Icon name="external" size={16} /> Preview portfolio</a></div>
              <div className="admin-stat-grid">
                <article><span>Published projects</span><strong>{String(portfolio.projects.length).padStart(2, '0')}</strong><small><Icon name="briefcase" size={15} /> In your portfolio</small></article>
                <article><span>Skill categories</span><strong>{String(portfolio.skillGroups.length).padStart(2, '0')}</strong><small><Icon name="code" size={15} /> Across your toolkit</small></article>
                <article><span>Journey entries</span><strong>{String(portfolio.journey.length).padStart(2, '0')}</strong><small><Icon name="terminal" size={15} /> Milestones shared</small></article>
              </div>
              <section className="admin-panel quick-actions"><div className="admin-panel-heading"><div><span className="admin-eyebrow">GET STARTED</span><h2>Manage your content</h2></div></div><div className="admin-action-grid">{adminSections.filter((item) => item.id !== 'overview').map((item) => <button key={item.id} onClick={() => setSection(item.id)}><span><Icon name={item.icon} size={19} /></span><strong>Edit {item.label.toLowerCase()}</strong><small>Update what visitors see on your site</small><Icon name="arrow" size={17} /></button>)}</div></section>
              <div className="admin-notice"><Icon name="settings" size={18} /><p><strong>Local editing mode</strong><br />Changes are saved in this browser only. To publish shared edits for everyone, connect a backend or CMS.</p></div>
            </>
          )}

          {section === 'profile' && (
            <>
              <div className="admin-page-heading"><div><span className="admin-eyebrow">PERSONAL DETAILS</span><h1>Profile content</h1><p>Shape the introduction and contact information on your homepage.</p></div></div>
              <section className="admin-panel">
                <div className="admin-panel-heading"><div><span className="admin-eyebrow">INTRODUCTION</span><h2>What visitors see first</h2></div></div>
                <div className="admin-form-grid">
                  <label className="admin-field"><span>Your name</span><input value={portfolio.profile.name} onChange={(event) => updateProfile('name', event.target.value)} /></label>
                  <label className="admin-field"><span>Contact email</span><input type="email" value={portfolio.profile.email} onChange={(event) => updateProfile('email', event.target.value)} /></label>
                  <label className="admin-field"><span>Headline</span><input value={portfolio.profile.headline} onChange={(event) => updateProfile('headline', event.target.value)} /></label>
                  <label className="admin-field"><span>Headline accent</span><input value={portfolio.profile.headlineAccent} onChange={(event) => updateProfile('headlineAccent', event.target.value)} /></label>
                  <label className="admin-field full"><span>Short introduction</span><textarea rows={3} value={portfolio.profile.intro} onChange={(event) => updateProfile('intro', event.target.value)} /></label>
                  <label className="admin-field full"><span>About highlight</span><textarea rows={2} value={portfolio.profile.aboutLead} onChange={(event) => updateProfile('aboutLead', event.target.value)} /></label>
                  <label className="admin-field full"><span>About paragraph</span><textarea rows={3} value={portfolio.profile.aboutFirst} onChange={(event) => updateProfile('aboutFirst', event.target.value)} /></label>
                  <label className="admin-field full"><span>About paragraph 2</span><textarea rows={3} value={portfolio.profile.aboutSecond} onChange={(event) => updateProfile('aboutSecond', event.target.value)} /></label>
                </div>
              </section>
              <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">SOCIAL LINKS</span><h2>Where to find you</h2></div><button className="admin-add-button" onClick={() => onChange({ ...portfolio, socials: [...portfolio.socials, { label: 'New link', href: 'https://', icon: 'external' }] })}>+ Add link</button></div>
                <div className="admin-social-list">{portfolio.socials.map((social, index) => <div className="admin-social-row" key={`${social.label}-${index}`}><label className="admin-field"><span>Label</span><input value={social.label} onChange={(event) => onChange({ ...portfolio, socials: portfolio.socials.map((item, i) => i === index ? { ...item, label: event.target.value } : item) })} /></label><label className="admin-field"><span>URL</span><input value={social.href} onChange={(event) => onChange({ ...portfolio, socials: portfolio.socials.map((item, i) => i === index ? { ...item, href: event.target.value } : item) })} /></label><button className="admin-remove-button" aria-label={`Remove ${social.label}`} onClick={() => onChange({ ...portfolio, socials: portfolio.socials.filter((_, i) => i !== index) })}>Remove</button></div>)}</div>
              </section>
            </>
          )}

          {section === 'projects' && (
            <>
              <div className="admin-page-heading"><div><span className="admin-eyebrow">YOUR SELECTED WORK</span><h1>Projects</h1><p>Add, update, and organize the work featured on your portfolio.</p></div><button className="admin-primary-button" onClick={addProject}>+ Add project</button></div>
              <section className="admin-panel admin-project-list">
                {portfolio.projects.length === 0 && <div className="admin-empty">No projects yet. Add one to get started.</div>}
                {portfolio.projects.map((project, index) => (
                  <article className="admin-project-row" key={`${project.index}-${index}`}>
                    <span className="admin-project-index">{project.index}</span>
                    <div className="admin-project-summary"><strong>{project.title || 'Untitled project'}</strong><span>{project.type || 'Add a project type'} · {project.stack.length ? project.stack.join(', ') : 'No technologies added'}</span></div>
                    {project.featured && <span className="admin-featured-pill">FEATURED</span>}
                    <button className="admin-text-button" onClick={() => setEditingProject(editingProject === project.index ? null : project.index)}>{editingProject === project.index ? 'Close' : 'Edit'}</button>
                    {editingProject === project.index && (
                      <div className="admin-project-editor">
                        <div className="admin-form-grid">
                          <label className="admin-field"><span>Project name</span><input value={project.title} onChange={(event) => updateProject(index, { title: event.target.value })} /></label>
                          <label className="admin-field"><span>Project type</span><input value={project.type} onChange={(event) => updateProject(index, { type: event.target.value })} /></label>
                          <label className="admin-field full"><span>Description</span><textarea rows={3} value={project.description} onChange={(event) => updateProject(index, { description: event.target.value })} /></label>
                          <label className="admin-field"><span>Technologies (comma separated)</span><input value={project.stack.join(', ')} onChange={(event) => updateProject(index, { stack: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} /></label>
                          <label className="admin-field"><span>Categories (comma separated)</span><input value={project.categories.join(', ')} onChange={(event) => updateProject(index, { categories: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} /></label>
                          <label className="admin-field"><span>Project link</span><input value={project.href} onChange={(event) => updateProject(index, { href: event.target.value })} /></label>
                          <label className="admin-field"><span>Accent</span><select value={project.accent} onChange={(event) => updateProject(index, { accent: event.target.value })}><option value="blue">Blue</option><option value="violet">Violet</option><option value="cyan">Cyan</option><option value="amber">Amber</option></select></label>
                          <label className="admin-checkbox"><input type="checkbox" checked={project.featured} onChange={(event) => updateProject(index, { featured: event.target.checked })} /><span>Feature this project</span></label>
                        </div>
                        <button className="admin-remove-button" onClick={() => { onChange({ ...portfolio, projects: portfolio.projects.filter((_, i) => i !== index) }); setEditingProject(null) }}>Delete project</button>
                      </div>
                    )}
                  </article>
                ))}
              </section>
            </>
          )}

          {section === 'skills' && (
            <>
              <div className="admin-page-heading"><div><span className="admin-eyebrow">TOOLS OF THE TRADE</span><h1>Skills</h1><p>Organize your toolkit into categories visitors can scan.</p></div><button className="admin-primary-button" onClick={() => onChange({ ...portfolio, skillGroups: [...portfolio.skillGroups, { title: 'New category', icon: 'code', skills: [] }] })}>+ Add category</button></div>
              <section className="admin-panel admin-list-editor">{portfolio.skillGroups.map((group, index) => <div className="admin-list-edit-row" key={`${group.title}-${index}`}><label className="admin-field"><span>Category</span><input value={group.title} onChange={(event) => onChange({ ...portfolio, skillGroups: portfolio.skillGroups.map((item, i) => i === index ? { ...item, title: event.target.value } : item) })} /></label><label className="admin-field"><span>Skills (comma separated)</span><input value={group.skills.join(', ')} onChange={(event) => onChange({ ...portfolio, skillGroups: portfolio.skillGroups.map((item, i) => i === index ? { ...item, skills: event.target.value.split(',').map((skill) => skill.trim()).filter(Boolean) } : item) })} /></label><button className="admin-remove-button" onClick={() => onChange({ ...portfolio, skillGroups: portfolio.skillGroups.filter((_, i) => i !== index) })}>Remove</button></div>)}</section>
            </>
          )}

          {section === 'journey' && (
            <>
              <div className="admin-page-heading"><div><span className="admin-eyebrow">YOUR STORY SO FAR</span><h1>Journey</h1><p>Share the milestones that shaped your path.</p></div><button className="admin-primary-button" onClick={() => onChange({ ...portfolio, journey: [...portfolio.journey, { date: 'Year', title: 'New milestone', text: '' }] })}>+ Add milestone</button></div>
              <section className="admin-panel admin-list-editor">{portfolio.journey.map((item, index) => <div className="admin-journey-edit-row" key={`${item.title}-${index}`}><label className="admin-field"><span>Date</span><input value={item.date} onChange={(event) => onChange({ ...portfolio, journey: portfolio.journey.map((entry, i) => i === index ? { ...entry, date: event.target.value } : entry) })} /></label><label className="admin-field"><span>Milestone</span><input value={item.title} onChange={(event) => onChange({ ...portfolio, journey: portfolio.journey.map((entry, i) => i === index ? { ...entry, title: event.target.value } : entry) })} /></label><label className="admin-field full"><span>Description</span><textarea rows={2} value={item.text} onChange={(event) => onChange({ ...portfolio, journey: portfolio.journey.map((entry, i) => i === index ? { ...entry, text: event.target.value } : entry) })} /></label><button className="admin-remove-button" onClick={() => onChange({ ...portfolio, journey: portfolio.journey.filter((_, i) => i !== index) })}>Remove milestone</button></div>)}</section>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) {
        setError(result.error || 'Unable to sign in. Please try again.')
        return
      }

      window.location.replace('/admin')
    } catch (error) {
      console.error('Unable to sign in:', error)
      setError('Unable to reach the sign-in service. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-login-page">
      <a href="/" className="admin-login-brand">GM<span>.</span></a>
      <section className="admin-login-card">
        <div className="admin-login-mark"><Icon name="lock" size={21} /></div>
        <span className="admin-eyebrow">PORTFOLIO ADMIN</span>
        <h1>Welcome back.</h1>
        <p>Sign in to manage your portfolio content.</p>
        <form onSubmit={submit}>
          <label className="admin-login-field" htmlFor="admin-username">Username</label>
          <input
            id="admin-username"
            autoComplete="username"
            autoFocus
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <label className="admin-login-field" htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error && <p className="admin-login-error" role="alert">{error}</p>}
          <button type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'} <Icon name="arrow" size={17} /></button>
        </form>
        <a className="admin-login-back" href="/">← Back to portfolio</a>
      </section>
      <span className="admin-login-caption">SECURE CONTENT STUDIO</span>
    </main>
  )
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-content')
      return saved ? { ...initialPortfolio, ...JSON.parse(saved) } : initialPortfolio
    } catch (error) {
      console.error('Unable to load saved portfolio content:', error)
      return initialPortfolio
    }
  })
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved')
  useEffect(() => {
    setSaveStatus('saving')
    try {
      window.localStorage.setItem('portfolio-content', JSON.stringify(portfolio))
      setSaveStatus('saved')
    } catch (error) {
      console.error('Unable to save portfolio content:', error)
      setSaveStatus('error')
    }
  }, [portfolio])

  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/admin/login') return <AdminLoginPage />
  if (path === '/admin') return <AdminPage portfolio={portfolio} onChange={setPortfolio} saveStatus={saveStatus} />
  if (path === '/projects') return <ProjectsPage portfolio={portfolio} />
  return <HomePage portfolio={portfolio} />
}
