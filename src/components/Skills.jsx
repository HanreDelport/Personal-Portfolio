import Section from './Section'
import TagList from './TagList'
import './Skills.css'

import conceptIcon from '../assets/icons/concepts.png'
import databaseIcon from '../assets/icons/database.png'
import frameworkIcon from '../assets/icons/framework.png'
import programmingIcon from '../assets/icons/programming.png'
import toolsIcon from '../assets/icons/tools.png'

// array order = reading order; the grid placement lives in the CSS
const skills = [
  {
    area: 'programming',
    title: 'Programming',
    icon: programmingIcon,
    tags: ['Python', 'Java', 'C#', 'C++', 'SQL', 'JavaScript'],
  },
  {
    area: 'frameworks',
    title: 'Frameworks',
    icon: frameworkIcon,
    tags: ['FastAPI', '.NET MAUI', 'React Native', 'Streamlit'],
  },
  {
    area: 'tools',
    title: 'Tools',
    icon: toolsIcon,
    tags: ['Git', 'GitHub', 'Docker', 'Visual Studio', 'VS Code', 'MATLAB', 'Simulink', 'Figma'],
  },
  {
    area: 'databases',
    title: 'Databases',
    icon: databaseIcon,
    tags: ['MySQL', 'SQLite', 'Firebase Realtime Database', 'Oracle', 'SQL Server'],
  },
  {
    area: 'concepts',
    title: 'Concepts',
    icon: conceptIcon,
    tags: [
      'REST APIs', 'OOP', 'Data Structures', 'Software Design', 'Networking Fundamentals',
      'Mathematical Optimization', 'Data visualization', 'Deep Learning', 'Machine Learning',
    ],
  },
]

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="bento">
        {skills.map((skill) => (
          // the wrapper gets GSAP's transform; the card inside gets the hover
          <div key={skill.area} className={`bento-item bento-${skill.area}`}>
            <article className="bento-card">
              <header className="bento-header">
                <img src={skill.icon} alt="" className="bento-icon" width="28" height="28" />
                <h3 className="bento-title">{skill.title}</h3>
              </header>
              <TagList tags={skill.tags} color="purple" />
            </article>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills