import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ProjectCard from './ProjectCard.jsx'
import { projects, isFieldReady } from '../data/projects.js'
import { skills } from '../data/skills.js'

const focusAreas = [
  { number: '01', title: 'Programming', skills: skills.programming },
  { number: '02', title: 'Web & Databases', skills: skills.webAndDatabases },
  { number: '03', title: 'DevOps & Automation', skills: skills.devopsAndAutomation },
  { number: '04', title: 'Design', skills: skills.design },
]

// Match explicit technology names only, rather than guessing from a project type.
const normaliseTechnology = (name) => name.toLowerCase().replaceAll(' ', '')

function SkillEvidence({ skill }) {
  const matchingProjects = projects.filter((project) =>
    isFieldReady(project.title) && isFieldReady(project.detail.technologies) &&
    project.detail.technologies.value.some((technology) =>
      normaliseTechnology(technology) === normaliseTechnology(skill) ||
      (skill === 'HTML/CSS' && ['HTML', 'CSS'].every((name) => project.detail.technologies.value.includes(name))) ||
      (skill === 'PostgreSQL' && technology === 'Supabase PostgreSQL') ||
      (skill === 'Supabase' && technology === 'Supabase PostgreSQL'),
    ),
  )

  return (
    <li>
      <h4>{skill}</h4>
      {matchingProjects.length > 0 ? (
        <ul className="skill-project-links" aria-label={`${skill} projects`}>
          {matchingProjects.map((project) => (
            <li key={project.id}><Link to={`/portfolio/${project.id}`}>{project.title.value}</Link></li>
          ))}
        </ul>
      ) : <p>Coursework and practice; project evidence not yet linked.</p>}
    </li>
  )
}

function Monogram({ compact = false }) {
  return (
    <span className={`monogram ${compact ? 'monogram--compact' : ''}`}>
      <img src={compact ? '/brand/zc-dark.png' : '/brand/zc-light.png'} alt={compact ? '' : 'ZC monogram'} width={compact ? 192 : undefined} height={compact ? 130 : undefined} />
    </span>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M5 15 15 5M7 5h8v8" />
    </svg>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return

      if (menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const closeNavigation = () => {
    setMenuOpen(false)
  }


  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link className="brand" to="/" onClick={closeNavigation} aria-label="Zheng Chengchao — Home">
          <Monogram compact />
          <span className="brand__name">Zheng Chengchao</span>
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? 'is-active' : ''}`}
          type="button"
          ref={menuButtonRef}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => {
            setMenuOpen((current) => !current)
          }}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {[['/', 'Home'], ['/about', 'About'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']].map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={closeNavigation}
              className={({ isActive }) => `primary-nav__link ${isActive ? 'is-current' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">Hello, I&apos;m</p>
        <h1 id="hero-title">
          Zheng Chengchao
          <span>Aspiring full-stack developer</span>
        </h1>
        <p className="hero__intro">
          Currently studying for a Diploma in Information Technology at Republic Polytechnic,
          majoring in Full Stack Development.
        </p>
        <div className="hero__actions">
          <Link className="button" to="/portfolio">
            View featured work
            <ArrowIcon />
          </Link>
          <Link className="text-link" to="/about">
            More about me
            <span aria-hidden="true">↓</span>
          </Link>
        </div>
        <p className="hero__audience">
          Academic projects and development work · Singapore.
        </p>
      </div>

      <div className="hero-card" aria-label="Portfolio profile summary">
        <div className="hero-card__grid" aria-hidden="true" />
        <p className="hero-card__index" aria-hidden="true">ZC</p>
        <div className="hero-card__logo">
          <Monogram />
        </div>
        <div className="hero-card__details">
          <p>Current direction</p>
          <dl>
            <div>
              <dt>Programme</dt>
              <dd>Diploma in Information Technology</dd>
            </div>
            <div>
              <dt>Major</dt>
              <dd>Full Stack Development</dd>
            </div>
            <div>
              <dt>School</dt>
              <dd>Republic Polytechnic</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ id, label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <div className="section-heading__row">
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

export function Portfolio({ featured = false }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(projects.map((project) => project.filterLabel))]
  const visibleProjects = featured
    ? projects.filter((project) => isFieldReady(project.title)).slice(0, 3)
    : projects.filter((project) => category === 'All' || project.filterLabel === category)
  return (
    <section className={`section section--surface ${featured ? '' : 'portfolio-listing'}`} id="portfolio" aria-label="Portfolio projects">
      <div className="shell">
        {featured ? <SectionHeading
          id="portfolio-title"
          label="Selected overview"
          title={featured ? 'Featured work' : 'Portfolio'}
          description="Explore my academic projects, their development processes, technical challenges and my individual contributions."
        /> : <p className="portfolio-introduction">Explore {projects.length} academic projects, the skills behind them and my individual contributions. Projects identify any supporting evidence still being prepared.</p>}
        {!featured && (
          <nav className="category-filters" aria-label="Project categories">
            {categories.map((label) => (
              <button key={label} type="button" aria-pressed={category === label}
                onClick={() => setCategory(label)}>{label}</button>
            ))}
          </nav>
        )}
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
        {featured && <Link className="text-link portfolio-cta" to="/portfolio">View full Portfolio →</Link>}
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="section skills shell" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        label="Current focus"
        title="Technical Skills & Focus"
        description="Skills developed through academic projects and ongoing practice. Experience and proficiency vary across technologies."
      />
      <div className="focus-list">
        {focusAreas.map((area) => (
          <article className="focus-card" key={area.number}>
            <div>
              <h3>{area.title}</h3>
              <ul className="skill-evidence">{area.skills.map((skill) => <SkillEvidence key={skill} skill={skill} />)}</ul>
            </div>
            <span className="focus-card__mark" aria-hidden="true">+</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell about__grid">
        <div className="about__aside">
          <p className="eyebrow">About me</p>
        </div>
        <div className="about__content">
          <div className="about__profile">
          <div className="about__photo">
          <img
            src="/images/profile.jpg"
            alt="Portrait of Zheng Chengchao"
            loading="lazy"
          />
          </div>
        <a className="button" href="/resume/Zheng_Chengchao_Resume.pdf" download="Zheng_Chengchao_Resume.pdf">
          Download Resume <span aria-hidden="true">↓</span>
        </a>
          </div>
          <div className="about__text">
          <h1 id="about-title">
            Technical problem-solving,
            <span> shaped by creativity.</span>
          </h1>
          <p>
            I enjoy understanding how an application works, from the interface people
            use to the logic and data behind it. Through academic projects, I am
            developing my approach to solving problems, working with others and
            improving practical digital solutions.
          </p>
          <ul className="about-skill-tags" aria-label="Development interests">
            {['Full-Stack Development', 'Web Applications', 'Databases', 'Cloud & Automation'].map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactContent() {
  const contacts = [
    { label: 'Email', text: 'zhengchengchao07@gmail.com', href: 'mailto:zhengchengchao07@gmail.com' },
    { label: 'LinkedIn', text: 'linkedin.com/in/zhengchengchao', href: 'https://www.linkedin.com/in/zhengchengchao' },
    { label: 'GitHub', text: 'github.com/ZhengChengchao', href: 'https://github.com/ZhengChengchao' },
  ]

  return (
    <section className="contact-page shell" aria-labelledby="contact-heading">
      <h1 id="contact-heading">Let&apos;s start with a hello.</h1>
      <p className="contact-page__intro">Connect with me about development, collaboration and the projects in this portfolio.</p>
      <div className="contact-page__methods">
        {contacts.map((contact) => (
          <a className="contact-page__row" key={contact.label} href={contact.href}
            target={contact.label === 'Email' ? undefined : '_blank'}
            rel={contact.label === 'Email' ? undefined : 'noopener noreferrer'}>
            <span className="contact-page__label">{contact.label}</span>
            <span>{contact.text}</span>
            <span className="contact-page__arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__bottom">
        <Link className="brand brand--footer" to="/" aria-label="Zheng Chengchao — Home">
          <Monogram compact />
          <span className="brand__name">Zheng Chengchao</span>
        </Link>
        <nav aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <p>© {new Date().getFullYear()} ZC Portfolio</p>
      </div>
    </footer>
  )
}

