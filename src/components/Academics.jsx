import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Academics.css'

const EDUCATION = [
  {
    title: 'BSc Information Technology',
    org: 'North-West University',
    date: '2024 – Present',
    type: 'Final year, in progress',
    stats: [{ value: 89, label: 'Current average (years 1–3)' }],
  },
  {
    title: 'National Senior Certificate',
    org: 'Hoër Volkskool Potchefstroom',
    date: 2023,
    type: 'National Senior Certificate (NSC)',
    stats: [
      { value: 88, label: 'Final average' },
      { value: 82, label: 'Alpha Mathematics (Nov 2023)' },
    ],
  },
]

// newest first
const AWARDS = [
  {
    title: 'Best Performer in IT, 2nd Year Level',
    org: 'NWU Faculty of Natural and Agricultural Sciences',
    date: 'April 2026',
  },
  {
    title: 'Golden Key Member',
    org: 'Golden Key International Honour Society',
    date: 'June 2025',
  },
  {
    title: "Dean's Award 2024",
    org: 'NWU Faculty of Natural and Agricultural Sciences',
    date: 'Received Feb 2025',
  },
]

// counts up from 0 the first time it scrolls into view
function CountUp({ to, suffix = '%' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const counter = { v: 0 }
    el.textContent = `0${suffix}`

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        gsap.to(counter, {
          v: to,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.v)}${suffix}`
          },
        })
      },
      { threshold: 0.6 }
    )
    io.observe(el)

    return () => {
      io.disconnect()
      gsap.killTweensOf(counter)
    }
  }, [to, suffix])

  return (
    <span ref={ref} className="stat-value">
      {to}
      {suffix}
    </span>
  )
}

export function Education() {
  return (
    <div className="acad-grid">
      {EDUCATION.map((item) => (
        <div key={item.title} className="acad-item">
          <article className="acad-card">
            {item.date && (
              <p className="acad-date">
                {item.date} <span className="acad-type">· {item.type}</span>
              </p>
            )}
            <h4 className="acad-title">{item.title}</h4>
            <p className="acad-org">{item.org}</p>
            <div className="acad-stats">
              {item.stats.map((s) => (
                <div key={s.label} className="stat">
                  <CountUp to={s.value} />
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}

export function Awards() {
  return (
    <div className="acad-grid">
      {AWARDS.map((award) => (
        <div key={award.title} className="acad-item">
          <article className="acad-card award-card">
            <span className="award-badge" aria-hidden="true">★</span>
            <div>
              <p className="acad-date">{award.date}</p>
              <h4 className="acad-title">{award.title}</h4>
              <p className="acad-org">{award.org}</p>
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}