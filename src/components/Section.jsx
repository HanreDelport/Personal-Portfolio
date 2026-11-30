import './Section.css'

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-heading">
        <h2 className="section-title">
          <span className="section-tag section-tag-open" aria-hidden="true">&lt;h2&gt;</span>
          {' '}<span className="section-text">{title}</span>{' '}
          <span className="section-tag section-tag-close" aria-hidden="true">&lt;/h2&gt;</span>
        </h2>
      </div>
      {children}
    </section>
  )
}

export default Section