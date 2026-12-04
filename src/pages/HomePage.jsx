import { Link } from 'react-router-dom'
import DeveloperWorkspace from '../components/DeveloperWorkspace.jsx'
import { projects, isFieldReady } from '../data/projects.js'
import './HomePage.css'
import { skillGroups } from '../data/skills.js'


function SkillPanel({ group }) {
  // Each published project is shown once per category, using its existing record.
  const relatedProjects = projects.filter((project) =>
    group.projectIds.includes(project.id) &&
    isFieldReady(project.title) && isFieldReady(project.detail.overview) &&
    isFieldReady(project.detail.technologies),
  ).slice(0, 3)

  return (
    <article className="home-skill">
      <span className="home-skill__symbol" aria-hidden="true">{group.symbol}</span>
      <h3>{group.title}</h3>
      <ul className="home-tags">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      <div className="home-skill__projects">
        {relatedProjects.length > 0 ? (
          <>
            <h4>Projects demonstrating this skill</h4>
            <ul>
              {relatedProjects.map((project) => (
                <li key={project.id}>
                  <Link to={`/portfolio/${project.id}`}>
                    {project.title.value}<span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : <p>No published design project linked yet.</p>}
      </div>
    </article>
  )
}

export default function HomePage() {
  const project = projects.find((item) => item.id === 'campuscycle')

  return (
    <div className="developer-home">
      <section className="home-hero shell" aria-labelledby="home-heading">
        <div className="home-hero__copy">
          <p className="eyebrow"><span>01</span> Hello, I&apos;m</p>
          <h1 id="home-heading">Zheng<br />Chengchao<span className="home-hero__period">.</span></h1>
          <p className="home-hero__role">Aspiring Full-Stack Developer</p>
          <p className="home-hero__intro">Currently studying for a Diploma in Information Technology at Republic Polytechnic, majoring in Full Stack Development. I build practical digital solutions with a focus on usability, logic and continuous improvement.</p>
          <div className="home-actions">
            <a className="button" href="#featured-work">View featured work <span aria-hidden="true">↗</span></a>
            <Link className="text-link" to="/about">More about me <span aria-hidden="true">→</span></Link>
          </div>
          <p className="home-hero__note">Based in Singapore</p>
        </div>
        <DeveloperWorkspace />
      </section>

      <section className="home-section shell" id="featured-work" aria-labelledby="featured-heading">
        <div className="home-section__heading">
          <div><p className="eyebrow"><span>02</span> From learning to building</p><h2 id="featured-heading">Featured work<span>.</span></h2></div>
          <Link className="text-link" to="/portfolio">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        {project && (
          <article className="home-feature">
            <Link className="home-feature__preview" to={`/portfolio/${project.id}`} aria-label="View the CampusCycle project">
              <div className="home-feature__browser" aria-hidden="true"><span>● ● ●</span><span>CampusCycle / application preview</span></div>
              <img src={project.thumbnail.value} alt="CampusCycle student marketplace interface" loading="lazy" />
            </Link>
            <div className="home-feature__content">
              <p className="home-kicker">Development / Academic team project</p>
              <h3>{project.title.value}</h3>
              <p>{project.summary.value}</p>
              <p className="home-feature__contribution"><span>My focus</span> The reservation workflow, from requesting an item to arranging a meetup and completing the exchange.</p>
              <ul className="home-tags">{project.detail.technologies.value.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              <Link className="text-link" to={`/portfolio/${project.id}`}>Explore project <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        )}
      </section>

      <section className="home-section shell" aria-labelledby="snapshot-heading">
        <div className="home-section__heading"><div><p className="eyebrow"><span>03</span> My development toolkit</p><h2 id="snapshot-heading">Skills snapshot<span>.</span></h2></div><p>Connecting the interface, the logic and the data.</p></div>
        <p>Skills developed through academic projects and ongoing practice; experience varies by technology.</p>
        <div className="home-skills">{skillGroups.map((group) => <SkillPanel key={group.title} group={group} />)}</div>
      </section>

      <section className="home-section shell home-about" aria-labelledby="quick-about-heading">
        <div><p className="eyebrow"><span>04</span> The person behind the code</p><h2 id="quick-about-heading">Curious by nature.<br /><span>Developer in progress.</span></h2></div>
        <div><p>I enjoy combining technical problem-solving with creativity to build practical digital solutions. My focus is on making interfaces usable, thinking through the logic and improving as I learn.</p><p>I am working towards becoming a full-stack developer, with a focus on continuous learning and contributing to a team.</p><Link className="text-link" to="/about">Get to know me <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-section shell" aria-labelledby="home-contact-heading">
        <div className="home-contact">
          <p className="eyebrow"><span>05</span> Let&apos;s connect</p>
          <h2 id="home-contact-heading">Let&apos;s talk development.</h2>
          <p>I would be happy to talk about development, collaboration and the work in this portfolio.</p>
          <div className="home-actions">
            <a className="button" href="mailto:zhengchengchao07@gmail.com">Say hello <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://github.com/ZhengChengchao" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="text-link" href="https://www.linkedin.com/in/zhengchengchao" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </section>
    </div>
  )
}
