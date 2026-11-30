import { Link } from 'react-router-dom'
import { isFieldReady, projectTypeLabels } from '../data/projects.js'

function ProjectCard({ project }) {
  const title = isFieldReady(project.title)
    ? project.title.value
    : `[${project.category} project title pending]`

  const summary = isFieldReady(project.summary)
    ? project.summary.value
    : `[${project.summary.label} pending — update src/data/projects.js]`

  const hasThumbnail = isFieldReady(project.thumbnail)

  const technologies = isFieldReady(project.detail.technologies)
    ? project.detail.technologies.value.join(', ')
    : '[Technologies pending]'

  return (
    <article className="project-card" id={project.id}>
      <div className={`project-card__media ${hasThumbnail ? 'has-image' : ''} ${project.mobile ? 'project-card__media--mobile' : ''}`}>
        {hasThumbnail ? (
          <div className="project-card__preview">
            {!project.mobile && <div className="project-card__browser" aria-hidden="true">● ● ● <span>Application preview</span></div>}
          <img
            className="project-card__thumbnail"
            src={project.thumbnail.value}
            alt={`${title} project preview`}
            loading="lazy"
          />
          </div>
        ) : (
          <>
            <span>{project.thumbnail.label} pending</span>
            <strong aria-hidden="true">{project.number}</strong>
          </>
        )}
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <p className="project-card__category">{project.category}</p>
          <span>{projectTypeLabels[project.projectType]}</span>
        </div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <p>{project.caseStudyStatus}</p>
        <div className="project-card__footer">
          <span>{technologies}</span>
          <Link to={`/portfolio/${project.id}`}>
            Open project
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
