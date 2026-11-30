import { About, Skills } from '../components/SiteSections.jsx'

export default function AboutPage() {
  return (
    <>
      <div className="shell page-intro"><h1>About Me</h1></div>
      <About />
      <Skills />
      <section className="section shell" aria-labelledby="experience-title">
        <h2 id="experience-title">Relevant Experience and Activities</h2>
        <ul className="detail-list">
          <li>SOI Year 1 Study Group — Student Coordinator / Peer Teacher, 2025–2026. Supported peer-led study sessions and practice questions.</li>
          <li>FreshStart@RP, Open House & Orientation — Representative / Ambassador / Student Leader, 2025–2026. Supported programme sharing, campus activities and incoming students.</li>
          <li>StegoSprint — Student Helper, 2026. Assisted with workshop setup, demonstrations and hands-on guidance.</li>
        </ul>
        <h2>Resume / CV</h2>
        <p>A verified CV is not available to download yet.</p>
      </section>
    </>
  )
}
