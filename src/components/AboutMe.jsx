import Section from './Section'
import Experience from './Experience'
import { Education, Awards } from './Academics'
import Beyond from './Beyond'
import PurpleButton from './PurpleButton'
import resumePDF from '../assets/CV/CV.pdf'
import './AboutMe.css'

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

      <div className="about-block">
        <div className="cv-cta">
          <div>
            <h3 className="cv-cta-title">
              Interested<span>?</span>
            </h3>
            <p className="cv-cta-text">Grab my CV for the full picture.</p>
          </div>
          <PurpleButton as="a" href={resumePDF} target="_blank">
            View CV →
          </PurpleButton>
        </div>
      </div>

      <div className="about-block about-block--beyond">
        <h3 className="about-subheading">// Beyond Programming and Academics</h3>
        <Beyond />
      </div>

    </Section>
  )
}

export default AboutMe