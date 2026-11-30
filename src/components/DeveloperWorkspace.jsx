import { useState } from 'react'

const files = [
  { name: 'about.js', language: 'JavaScript', content: `const developer = {
  name: "Zheng Chengchao",
  role: "Aspiring Full-Stack Developer",
  education: "Diploma in Information Technology",
  major: "Full Stack Development",
  school: "Republic Polytechnic",
  focus: ["Web Development", "UI Implementation", "Problem-Solving"]
};` },
  { name: 'skills.json', language: 'JSON', content: `{
  "frontend": ["HTML", "CSS", "JavaScript", "React"],
  "backend": ["Node.js", "Express.js"],
  "database": ["MySQL"],
  "tools": ["Git", "GitHub", "Figma", "VS Code"]
}` },
  { name: 'projects.jsx', language: 'JSX', content: `<Project
  name="CampusCycle"
  type="Student Marketplace"
  stack={["Node.js", "Express.js", "MySQL", "EJS"]}
  status="Case study available"
/>` },
]

export default function DeveloperWorkspace() {
  const [activeIndex, setActiveIndex] = useState(0)
  const file = files[activeIndex]

  const handleTabKey = (event, index) => {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % files.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + files.length) % files.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = files.length - 1
    else return
    event.preventDefault()
    setActiveIndex(nextIndex)
    event.currentTarget.parentElement.children[nextIndex].focus()
  }

  return (
    <div className="dev-workspace">
      <div className="dev-workspace__title">
        <span><span className="dev-workspace__dot" /> developer.workspace</span>
        <span>personal / portfolio</span>
      </div>
      <div className="dev-workspace__tabs" role="tablist" aria-label="Developer profile files">
        {files.map((item, index) => (
          <button key={item.name} type="button" role="tab" id={`workspace-tab-${index}`}
            aria-controls="workspace-panel" aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)} onKeyDown={(event) => handleTabKey(event, index)}>
            <span aria-hidden="true">{index === 0 ? 'JS' : index === 1 ? '{ }' : '</>'}</span> {item.name}
          </button>
        ))}
      </div>
      <div className="dev-workspace__code" role="tabpanel" id="workspace-panel"
        aria-labelledby={`workspace-tab-${activeIndex}`} tabIndex={0}>
        <p className="dev-workspace__comment">// A little about the developer behind the work.</p>
        <pre><code>{file.content.split('\n').map((line, index) => (
          <span className="dev-workspace__line" key={`${file.name}-${index}`}>
            <span className="dev-workspace__number" aria-hidden="true">{index + 1}</span>
            <span>{line || ' '}</span>
          </span>
        ))}</code></pre>
      </div>
      <div className="dev-workspace__terminal" aria-label="Current focus">
        <p><span>&gt;</span> currently_building: <strong>portfolio case studies</strong></p>
        <p><span>&gt;</span> status: <strong>open to internship opportunities</strong></p>
      </div>
      <div className="dev-workspace__status"><span>UTF-8 · {file.language}</span><span>Learning. Building. Improving.</span></div>
    </div>
  )
}
