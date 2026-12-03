import Section from './Section'
import Experience from './Experience'
import { Education, Awards } from './Academics'
import Beyond from './Beyond'
import PurpleButton from './PurpleButton'
import resumePDF from '../assets/CV/CV.pdf'
import './AboutMe.css'

function SubHeading({ children }) {
  return (
    <h3 className="about-subheading">
      <span className="sub-slash" aria-hidden="true">//</span>{' '}
      <span className="sub-text">{children}</span>
    </h3>
  )}

function AboutMe() {
  return (
    <Section id="about" title="About">
      <div className="about-block">   
        <SubHeading>experience</SubHeading>
        <Experience />
      </div>

      <div className="about-block">
        <SubHeading>education</SubHeading>
        <Education />
      </div>

      <div className="about-block">
        <SubHeading>awards</SubHeading>
        <Awards />
      </div>

      <div className="about-block cv-cta-wrap">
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
        <SubHeading>beyond academics</SubHeading>
        <Beyond />
      </div>

    </Section>
  )
}

export default AboutMe