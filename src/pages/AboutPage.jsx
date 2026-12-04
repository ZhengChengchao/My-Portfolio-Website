import { About } from '../components/SiteSections.jsx'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="about-page">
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
            <ul className="about-credentials">
              {achievements.map((achievement) => (
                <li key={achievement.title}>
                  <h4>{achievement.title}</h4>
                  <p>{achievement.issuer}</p>
                  <a className="credential-row__link" href={achievement.url} target="_blank" rel="noopener noreferrer" aria-label={`View Certificate: ${achievement.title} (opens in a new tab)`}>
                    View Certificate <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
          <article className="about-record">
            <h3>Certifications & Training</h3>
            <ul className="about-credentials">
              {credentials.map((credential) => (
                <li className="credential-row" key={credential.title}>
                  <svg className="credential-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="12" cy="8" r="5" /><path d="m8 12-2 9 6-3 6 3-2-9" />
                  </svg>
                  <div className="credential-row__content">
                    <h4>{credential.title}</h4>
                    <p>{credential.issuer} · {credential.date}</p>
                    {credential.url && <a className="credential-row__link" href={credential.url} target="_blank" rel="noopener noreferrer" aria-label={`View Credential: ${credential.title} (opens in a new tab)`}>View Credential <span aria-hidden="true">↗</span></a>}
                  </div>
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
// Cisco badge titles and recipient checked on the supplied Credly pages.
// Other entries retain their resume-supplied details without invented links.
const credentials = [
  // User-supplied Accredify mapping; independent inspection remains pending.
  { title: 'Certification in AI Ethics & Governance (Associate)', issuer: 'Singapore Computer Society', date: 'October 2026', url: 'https://dashboard.accredify.io/public/assertions/b28a543d-889f-4e69-b532-ecc1a2a95944' },
  { title: 'DevNet Associate', issuer: 'Cisco Networking Academy', date: 'July 2026', url: 'https://www.credly.com/badges/689b1594-b546-4111-a7b8-235eb44e6fb1' },
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy', date: 'August 2025', url: 'https://www.credly.com/badges/b8aa23b5-fdf8-43b4-a1af-4acf7334f0ae' },
  { title: 'Computer Hardware Basics', issuer: 'Cisco Networking Academy', date: 'April 2025', url: 'https://www.credly.com/badges/438dad5b-6068-4a8c-98a1-26da7bb21447' },
  { title: 'Peer Supporter Training (Level 1) & Peer Support Leaders Training (Level 2)', issuer: 'Republic Polytechnic', date: '2025–2026' },
]

// User-verified semester-to-certificate mappings; independent inspection pending.
const achievements = [
  { title: "Director's Roll of Honour — AY2025 Semester 1", issuer: 'Republic Polytechnic', url: 'https://drive.google.com/file/d/1s6VAQ6Ae3V0cEUhpXKqZFjk0pAsxLmKE/view?usp=sharing' },
  { title: "Director's Roll of Honour — AY2025 Semester 2", issuer: 'Republic Polytechnic', url: 'https://drive.google.com/file/d/1xXeb7U6S65HVD510ee9XPaacf5HDmthj/view?usp=sharing' },
  { title: "Director's Roll of Honour — AY2026 Semester 1", issuer: 'Republic Polytechnic', url: 'https://drive.google.com/file/d/1KcvxPME0m-2ziLS8OKBydt1DfjWhidir/view?usp=sharing' },
]
