/**
 * Skill categories and technologies.
 * Icons are lucide-react component names, rendered by the Skills section.
 */

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'CodeXml',
    skills: [
      { name: 'HTML5', level: 'Comfortable' },
      { name: 'CSS3', level: 'Comfortable' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'React.js', level: 'Working knowledge' },
      { name: 'Tailwind CSS', level: 'Working knowledge' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    skills: [
      { name: 'Node.js', level: 'Working knowledge' },
      { name: 'Express.js', level: 'Working knowledge' },
      { name: 'REST APIs', level: 'Working knowledge' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: [
      { name: 'MongoDB', level: 'Working knowledge' },
      { name: 'Mongoose', level: 'Working knowledge' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    icon: 'Wrench',
    skills: [
      { name: 'Git', level: 'Daily use' },
      { name: 'GitHub', level: 'Daily use' },
      { name: 'Postman', level: 'Comfortable' },
      { name: 'VS Code', level: 'Daily use' },
      { name: 'Figma', level: 'Familiar' },
    ],
  },
]

/**
 * Technologies shown in the About section illustration.
 */
export const aboutTechs = [
  { name: 'HTML5', icon: 'Globe' },
  { name: 'CSS3', icon: 'Palette' },
  { name: 'JavaScript', icon: 'Braces' },
  { name: 'React', icon: 'Atom' },
  { name: 'Node.js', icon: 'Hexagon' },
  { name: 'Express', icon: 'Layers' },
  { name: 'MongoDB', icon: 'Leaf' },
  { name: 'Git', icon: 'GitBranch' },
  { name: 'GitHub', icon: 'FolderGit2' },
]

/**
 * Technology highlights shown in the hero.
 */
export const heroTechs = ['React.js', 'Node.js', 'Express.js', 'MongoDB']
