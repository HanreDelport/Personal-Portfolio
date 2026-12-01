import Section from './Section'
import ItemGrid from './ItemGrid'
import TagList from './TagList'

import conceptIcon from '../assets/icons/concepts.png'
import databaseIcon from '../assets/icons/database.png'
import frameworkIcon from '../assets/icons/framework.png'
import inventoryIcon from '../assets/icons/inventory.png'
import programmingIcon from '../assets/icons/programming.png'
import toolsIcon from '../assets/icons/tools.png'

const skillItems = [
  {
  title: 'Programming',
  icon: programmingIcon,
  content: <TagList tags={['Python', 'Java', 'C#', 'C++', 'SQL', 'JavaScript']} color="purple" />,
},
{
  title: 'Frameworks',
  icon: frameworkIcon,
  content: <TagList tags={['FastAPI', '.NET MAUI', 'React Native', 'Streamlit']} color="purple" />,
},
{
  title: 'Databases',
  icon: databaseIcon,
  content: <TagList tags={['MySQL', 'SQLite', 'Firebase Realtime Database', 'Oracle', 'SQL Server']} color="purple" />,
},
{
  title: 'Tools',
  icon: toolsIcon,
  content: <TagList tags={['Git', 'GitHub', 'Docker', 'Visual Studio', 'VS Code', 'MATLAB', 'Simulink', 'Figma']} color="purple" />,
},
{
  title: 'Concepts',
  icon: conceptIcon,
  content: <TagList tags={['REST APIs', 'OOP', 'Data Structures', 'Software Design', 'Networking Fundamentals', 'Mathematical Optimization', 'Data visualization', 'Deep Learning', 'Machine Learning']} color="purple" />,
},
]

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ItemGrid items={skillItems} />
    </Section>
  )
}

export default Skills