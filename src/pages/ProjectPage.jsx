import { Link, useParams } from 'react-router-dom'
import ProjectDetail from '../components/ProjectDetail.jsx'
import { projects } from '../data/projects.js'

export default function ProjectPage() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return <section className="section shell"><h1>Project not found</h1><Link to="/portfolio">Back to Portfolio</Link></section>
  }

  return <ProjectDetail key={project.id} project={project} />
}
