import { Education, Awards } from './Academics'
import Experience from './Experience'
import './AboutMe.css'
import Section from './Section'
import ItemGrid from './ItemGrid'
import TagList from './TagList'

import interestsIcon from '../assets/icons/interests.png'
import dislikesIcon from '../assets/icons/dislikes.png'

const aboutMeItems = [
  {
    title: 'Hobbies',
    icon: interestsIcon,
    content: <TagList tags={['Theatre Plays', 'Golf', 'Gym', 'Padel', 'Gaming', 'Programming']} color="purple" />,
  },
  {
    title: 'Dislikes',
    icon: dislikesIcon,
    content: <TagList tags={['Slow Internet', 'Tangled Wires', 'Pessimists','Wet socks']} color="purple" />,
  },
]

function AboutMe() {
  return (
    <Section id="about" title="About">

      <div className="about-block">
        <h3 className="about-subheading">// experience</h3>
        <Experience />
      </div>

      <div className="about-block">
        <h3 className="about-subheading">// education</h3>
        <Education />
      </div>

      <div className="about-block">
        <h3 className="about-subheading">// awards</h3>
        <Awards />
      </div>

      <ItemGrid items={aboutMeItems} />
    </Section>
  )
}

export default AboutMe