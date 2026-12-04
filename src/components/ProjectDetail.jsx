
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { isFieldReady, projectTypeLabels } from '../data/projects.js'
import Lightbox from './Lightbox.jsx'

// Readiness is editorial: do not probe external websites from the browser.
function isResourceReady(field) {
  if (!field || !isFieldReady(field) || typeof field.value !== 'string') return false
  if (field.available === false || ['offline', 'unavailable'].includes(field.availability)) return false
  const value = field.value.trim()
  if (!value || /\[|\]|placeholder|link needed/i.test(value)) return false
  if (/^\/(?!\/).+\.mp4(?:[?#]|$)/i.test(value)) return true
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !['example.com', 'www.example.com'].includes(url.hostname)
  } catch {
    return false
  }
}

function PendingContent({ field, compact = false }) {
  return (
    <div
      className={`pending-content ${compact ? 'pending-content--compact' : ''}`}
      role="note"
    >
      <span>Pending content</span>
      <strong>{field.label}</strong>
      <p>{field.guidance}</p>
    </div>
  )
}

function DetailSection({ title, className = '', children }) {
  return (
    <section className={`detail-section ${className}`}>
      <div className="detail-section__heading">
        <h2>{title}</h2>
        <i aria-hidden="true" />
      </div>
      {children}
    </section>
  )
}

function TextField({ field }) {
  if (!isFieldReady(field)) {
    return <PendingContent field={field} />
  }

  const paragraphs = Array.isArray(field.value)
    ? field.value
    : [field.value]

  return paragraphs.map((paragraph) => (
    <p key={paragraph}>{paragraph}</p>
  ))
}

function ListField({ field }) {
  if (!isFieldReady(field)) {
    return <PendingContent field={field} />
  }

  return (
    <ul className="detail-list">
      {field.value.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function TechnologiesField({ field }) {
  if (!isFieldReady(field)) {
    return <PendingContent field={field} />
  }

  return (
    <ul className="technology-list" aria-label="Technologies used">
      {field.value.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  )
}

function ProcessField({ field }) {
  const steps = field.value ?? []

  return (
    <>
      {!isFieldReady(field) && (
        <PendingContent field={field} compact />
      )}

      <ol className="process-grid" data-count={steps.length}>
        {steps.map((step, index) => (
          <li
            className="process-card"
            key={`${field.label}-${index + 1}`}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title ?? `Step ${index + 1} pending`}</h3>
            <p>{step.description ?? 'Add a verified process step.'}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

function ChallengesField({ field }) {
  if (!isFieldReady(field)) {
    return <PendingContent field={field} />
  }

  return (
    <div className="challenge-list" data-count={field.value.length}>
      {field.value.map((item, index) => (
        <article key={`${item.challenge}-${index}`}>
          <p>
            Challenge {String(index + 1).padStart(2, '0')}
          </p>
          <h3>{item.challenge}</h3>
          <strong>Solution</strong>
          <p>{item.solution}</p>
        </article>
      ))}
    </div>
  )
}

function OutcomeField({ field, groups, travelGallery = false }) {
  const items = field.value ?? []
  const images = items.filter((item) => typeof item?.src === 'string' && item.src.trim())
  const [selectedIndex, setSelectedIndex] = useState(null)
  const openerRef = useRef(null)

  const openLightbox = (event, item) => {
    // Preserve normal link behaviour for Ctrl/Cmd-click and opening a new tab.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    openerRef.current = event.currentTarget
    openerRef.current.focus()
    setSelectedIndex(images.indexOf(item))
  }

  const closeLightbox = () => {
    setSelectedIndex(null)
    openerRef.current?.focus()
  }

  const renderImage = (item) => {
    const index = items.indexOf(item)
    return (
      <figure
        className="outcome-card"
        key={`${field.label}-${index + 1}`}
      >
        {images.includes(item) ? (
          <a
            className="outcome-card__image-link"
            href={item.src}
            aria-label={`Enlarge screenshot ${index + 1}: ${item.alt ?? item.caption ?? 'Project screenshot'}`}
            aria-haspopup="dialog"
            onClick={(event) => openLightbox(event, item)}
          >
            <img
              src={item.src}
              alt={item.alt ?? ''}
              loading="lazy"
              style={item.background ? { background: item.background, objectFit: 'contain' } : undefined}
            />
          </a>
        ) : (
          <div className="outcome-card__placeholder">
            <span>Screenshot {index + 1}</span>
            <strong>Pending</strong>
          </div>
        )}

        <figcaption>
          {item.caption ?? '[Verified caption to add]'}
        </figcaption>
      </figure>
    )
  }

  return (
    <>
      {!isFieldReady(field) && (
        <PendingContent field={field} compact />
      )}

      {groups ? (
        <div className="artwork-groups">
          {groups.map((group) => (
            <section className={`artwork-group artwork-group--${group.layout}`} key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              <div className="artwork-group__images">
                {group.files.map((file) => items.find((item) => item.src?.endsWith('/' + file))).filter(Boolean).map(renderImage)}
              </div>
            </section>
          ))}
        </div>
      ) : <div className={`outcome-grid${travelGallery ? ' outcome-grid--travel' : ''}`}>{items.map(renderImage)}</div>}
      {selectedIndex !== null && images.length > 0 && (
        <Lightbox
          images={images}
          initialIndex={selectedIndex}
          onClose={closeLightbox}
        />
      )}
    </>
  )
}

// Only recognised YouTube hosts and video IDs become embedded players.
function getYouTubeId(value) {
  try {
    const url = new URL(value)
    let id = null
    if (url.hostname === 'youtu.be') id = url.pathname.split('/')[1]
    if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
      id = url.pathname === '/watch' ? url.searchParams.get('v')
        : /^\/(embed|shorts)\//.test(url.pathname) ? url.pathname.split('/')[2] : null
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id ?? '') ? id : null
  } catch {
    return null
  }
}

function DemoVideo({ field, projectTitle }) {
  if (!isResourceReady(field)) return null

  const youtubeId = getYouTubeId(field.value)
  const isMp4 = /\.mp4(?:[?#]|$)/i.test(field.value)

  return (
    <article className="project-demo">
      <h3>Demo Video</h3>
      {youtubeId ? (
        <iframe
          className="project-demo-player"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={`${projectTitle} — demonstration video`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : isMp4 ? (
        <video className="project-demo-player" controls playsInline preload="metadata"
          aria-label={`${projectTitle} — demonstration video`}>
          <source src={field.value} type="video/mp4" />
          Your browser cannot play this video. Use the Watch Demo Video link below.
        </video>
      ) : null}
      <a className="project-demo__fallback" href={field.value} target="_blank" rel="noopener noreferrer">
        Watch Demo Video <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}

function ResourceCard({ field, label, description, repository }) {
  if (!isResourceReady(field)) return null

  return (
    <a className="resource-card" href={field.value} target="_blank" rel="noopener noreferrer">
      <svg className="resource-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {repository ? <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" /></> : <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>}
      </svg>
      <span className="resource-card__copy">
        <span className="resource-card__title">{label}</span>
        <span className="resource-card__description">{description}</span>
      </span>
      <span className="resource-card__arrow" aria-hidden="true">↗</span>
    </a>
  )
}

function ProjectDetail({ project }) {
  const title = isFieldReady(project.title)
    ? project.title.value
    : `[${project.category} project title pending]`

  // Check whether a real thumbnail is available.
  const hasThumbnail = isFieldReady(project.thumbnail)
  const hasVideo = isResourceReady(project.detail.demoVideo)
  const resourceLinks = [
    { field: project.detail.repository, label: 'GitHub Repository', description: 'Explore the source code', repository: true },
    { field: project.detail.liveDemo, label: 'Live Demo', description: 'Explore the live application', repository: false },
  ].filter(({ field }) => isResourceReady(field))

  return (
    <article className={`project-detail ${project.mobile ? 'project-detail--mobile' : ''} ${project.artwork ? 'project-detail--artwork' : ''}`}>
      <div className="shell">
        <Link
          className="project-detail__back"
          to="/portfolio"
        >
          <span aria-hidden="true">←</span>
          Back to Portfolio
        </Link>

        <header className="project-detail__hero">
          <div className="project-detail__title-row">
            <div>
              <p className="eyebrow">
                {project.category}
              </p>

              <h1>{title}</h1>
            </div>

            <span className="project-detail__status">
              {projectTypeLabels[project.projectType]} · {project.caseStudyStatus ?? 'Documentation in preparation'}
            </span>
          </div>

          {/* Project Hero Image */}
          <div
            className={`project-detail__hero-media ${
              hasThumbnail ? 'has-image' : ''
            }`}
          >
            {hasThumbnail ? (
              <img
                src={project.thumbnail.value}
                alt={`${title} ${project.artwork ? 'campaign artwork' : 'application overview'}`}
                className="project-detail__hero-image"
              />
            ) : (
              <>
                <span>{project.thumbnail.label} pending</span>
              </>
            )}
          </div>
        </header>

        <DetailSection
          title="Project Overview"
        >
          <div className="detail-grid detail-grid--two">
            <div className="detail-content">
              <h3>Overview</h3>
              <TextField field={project.detail.overview} />
            </div>

            <div className="detail-content">
              <h3>Objectives</h3>
              <ListField field={project.detail.objectives} />
            </div>
          </div>
        </DetailSection>

        <DetailSection
          title="Role and Technology"
        >
          <div className="detail-grid detail-grid--two">
            <div className="detail-content">
              <h3>My Role and Contributions</h3>
              <ListField
                field={project.detail.roleAndContributions}
              />
            </div>

            <div className="detail-content">
              <h3>Technologies Used</h3>
              <TechnologiesField
                field={project.detail.technologies}
              />
            </div>
          </div>
        </DetailSection>

        <DetailSection
          title="Development Process"
        >
          <ProcessField
            field={project.detail.developmentProcess}
          />
        </DetailSection>

        <DetailSection
          title="Challenges and Solutions"
        >
          <ChallengesField
            field={project.detail.challengesAndSolutions}
          />
        </DetailSection>

        <DetailSection
          title="Screenshots and Final Outcome"
        >
          <div className="gallery-outcome">
            <OutcomeField
              field={project.detail.screenshotsAndOutcome}
              groups={project.artworkGroups}
              travelGallery={project.id === 'travel-list-app'}
            />
            {project.detail.outcome && <div className="detail-content final-outcome"><h3>Final outcome</h3><TextField field={project.detail.outcome} /></div>}
          </div>
        </DetailSection>

        {(hasVideo || resourceLinks.length > 0) && <DetailSection
          title="Project Links"
        >
          {hasVideo && <DemoVideo field={project.detail.demoVideo} projectTitle={title} />}
          {resourceLinks.length > 0 && <div className="resource-grid" data-count={resourceLinks.length}>
            {resourceLinks.map((resource) => <ResourceCard key={resource.label} {...resource} />)}
          </div>}
        </DetailSection>}

      </div>
    </article>
  )
}

export default ProjectDetail
