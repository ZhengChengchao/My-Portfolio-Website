// Supplied resume skills; listing a tool does not imply equal proficiency.
export const skills = {
  programming: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS'],
  webAndDatabases: ['React', 'Node.js', 'Express.js', 'Flask', 'REST APIs', 'MySQL', 'PostgreSQL', 'Supabase'],
  devopsAndAutomation: ['Git/GitHub', 'Docker', 'AWS EC2', 'Ansible', 'n8n'],
  design: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
}

export const skillGroups = [
  { title: 'Front-End', symbol: '</>', skills: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React'], projectIds: ['campuscycle', 'nourishlink', 'travel-list-app'] },
  { title: 'Back-End & Databases', symbol: '{ }', skills: ['Node.js', 'Express.js', 'Flask', 'MySQL', 'Supabase'], projectIds: ['campuscycle', 'nourishlink', 'modulego'] },
  { title: 'DevOps & Automation', symbol: '[ ]', skills: ['Git/GitHub', 'Docker', 'AWS EC2', 'Ansible', 'n8n'], projectIds: ['modulego', 'nourishlink'] },
  { title: 'Design & Tools', symbol: '⌘', skills: skills.design, projectIds: ['grow-with-the-flow'] },
]
