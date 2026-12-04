import { About } from '../components/SiteSections.jsx'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="shell page-intro"><h1>About Me</h1></div>
      <About />
      <section className="section shell" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <article className="education-card">
          <h3>Diploma in Information Technology</h3>
          <p>Republic Polytechnic, Singapore</p>
          <dl>
            <div><dt>Major</dt><dd>Full Stack Development</dd></div>
            <div><dt>Expected Graduation</dt><dd>2028</dd></div>
          </dl>
        </article>
      </section>
      <section className="section shell" aria-labelledby="journey-title">
        <h2 id="journey-title">Development Journey</h2>
        <ol className="journey-timeline">
          {journey.map((stage) => (
            <li key={stage.title}>
              <p className="journey-timeline__date">{stage.date} · {stage.status}</p>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section shell" aria-labelledby="achievements-title">
        <h2 id="achievements-title">Achievements & Certifications</h2>
        <div className="about-records">
          <article className="about-record">
            <h3>Academic Achievements</h3>
            <h4>Director&apos;s Roll of Honour — 3 Consecutive Semesters</h4>
            <p>AY2025 Semesters 1 & 2; AY2026 Semester 1</p>
            <p>2025–2026</p>
          </article>
          <article className="about-record">
            <h3>Certifications & Training</h3>
            <ul className="about-credentials">
              {credentials.map((credential) => (
                <li key={credential.title}>
                  <h4>{credential.title}</h4>
                  <p>{credential.issuer} · {credential.date}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <section className="section shell" aria-labelledby="experience-title">
        <h2 id="experience-title">Relevant Experience and Activities</h2>
        <div className="about-activities">
          {activities.map((activity) => (
            <article className="about-record" key={activity.title}>
              <p className="about-record__date">{activity.date}</p>
              <h3>{activity.title}</h3>
              <p className="about-record__role">{activity.role}</p>
              <p>{activity.description}</p>
              {/* Add an actual activity photograph only when supplied. */}
              {activity.image && <img src={activity.image.src} alt={activity.image.alt} loading="lazy" />}
            </article>
          ))}
        </div>
        <h2>Resume / CV</h2>
        <a className="button" href="/resume/Zheng_Chengchao_Resume.pdf" download="Zheng_Chengchao_Resume.pdf">
          Download Resume <span aria-hidden="true">↓</span>
        </a>
      </section>
    </div>
  )
}

// Dates and stages supplied for the supervisor feedback; future work is planned.
const journey = [
  { date: '2025', status: 'Foundation', title: 'Foundation', description: 'Developed programming, web development and database fundamentals through coursework.' },
  { date: '2026', status: 'Ongoing learning', title: 'Academic Projects & Practice', description: 'Worked on CampusCycle and NourishLink with academic teams. Continuing to learn React, mobile development, cloud technologies and software testing.' },
  { date: '2027–2028', status: 'Planned', title: 'Professional Development', description: 'Plan to apply my skills through internship experience and learn from real-world development work.' },
]

const activities = [
  { title: 'SOI Year 1 Study Group', date: '2025–2026', role: 'Student Coordinator / Peer Teacher', description: 'Supported peer-led study sessions and practice questions.', image: null },
  { title: 'FreshStart@RP, Open House & Orientation', date: '2025–2026', role: 'Representative / Ambassador / Student Leader', description: 'Supported programme sharing, campus activities and incoming students.', image: null },
  { title: 'StegoSprint', date: '2026', role: 'Student Helper', description: 'Assisted with workshop setup, demonstrations and hands-on guidance.', image: null },
]

// Names, issuers and dates from the supplied Zheng_Chengchao_Resume.md.
// Certificate scans and download links have not been supplied.
const credentials = [
  { title: 'Certification in AI Ethics & Governance (Associate)', issuer: 'Singapore Computer Society', date: 'October 2026' },
  { title: 'DevNet Associate', issuer: 'Cisco Networking Academy', date: 'July 2026' },
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy', date: 'August 2025' },
  { title: 'Computer Hardware Basics', issuer: 'Cisco Networking Academy', date: 'April 2025' },
  { title: 'Peer Supporter Training (Level 1) & Peer Support Leaders Training (Level 2)', issuer: 'Republic Polytechnic', date: '2025–2026' },
]
