import { About, Skills } from '../components/SiteSections.jsx'

export default function AboutPage() {
  return (
    <>
      <div className="shell page-intro"><h1>About Me</h1></div>
      <About />
      <Skills />
      <section className="section shell" aria-labelledby="experience-title">
        <h2 id="experience-title">Relevant Experience and Activities</h2>
        <p>Details and supporting evidence are being prepared.</p>
        <h2>Resume / CV</h2>
        <p>A verified CV is not available to download yet.</p>
      </section>
    </>
  )
}
