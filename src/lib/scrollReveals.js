import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// play when entering, reset only once fully out of view
const REPLAY = 'play reset play none'

function replay(trigger, tl, start = 'top 85%') {
  ScrollTrigger.create({ trigger, start, animation: tl, toggleActions: REPLAY })
  // scrolling up: reset only after the element has left the viewport bottom
  ScrollTrigger.create({ trigger, start: 'top bottom', onLeaveBack: () => tl.pause(0) })
}

function riseIn(trigger, targets, { y = 50, stagger = 0.12, start } = {}) {
  const tl = gsap.timeline({ paused: true }).from(targets, {
    opacity: 0,
    y,
    duration: 0.9,
    stagger,
    ease: 'power3.out',
  })
  replay(trigger, tl, start)
}

export function initScrollReveals() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return () => {}

  const ctx = gsap.context(() => {
    // section titles: tags sweep in from the sides, title rises and unblurs
    gsap.utils.toArray('.section-heading').forEach((el) => {
      const open = el.querySelector('.section-tag-open')
      const close = el.querySelector('.section-tag-close')
      const text = el.querySelector('.section-text')
      
      const tl = gsap
        .timeline({ paused: true })
        .from(open, { opacity: 0, x: -90, duration: 1.4, ease: 'power4.out' }, 0)
        .from(close, { opacity: 0, x: 90, duration: 1.4, ease: 'power4.out' }, 0)
        .from(
          text,
          {
            opacity: 0,
            y: 70,
            scale: 0.88,
            filter: 'blur(14px)',
            clearProps: 'filter',
            duration: 1.9,
            ease: 'expo.out',
          },
          0.15
        )

      replay(el, tl)
    })

    // about sub-headings: "//" slides in, text rises and unblurs
    gsap.utils.toArray('.about-subheading').forEach((el) => {
      const slash = el.querySelector('.sub-slash')
      const text = el.querySelector('.sub-text')

      const tl = gsap
        .timeline({ paused: true })
        .from(slash, { opacity: 0, x: -40, duration: 1, ease: 'power4.out' }, 0)
        .from(
          text,
          {
            opacity: 0,
            y: 30,
            filter: 'blur(8px)',
            clearProps: 'filter',
            duration: 1.2,
            ease: 'expo.out',
          },
          0.1
        )

      replay(el, tl)
    })

    gsap.utils.toArray('.item-grid').forEach((grid) => riseIn(grid, grid.children))
    gsap.utils.toArray('.projects-track').forEach((track) => riseIn(track, track.children))
    gsap.utils.toArray('.timeline').forEach((list) => riseIn(list, list.children))
    gsap.utils.toArray('.acad-grid').forEach((grid) => riseIn(grid, grid.children))
    gsap.utils.toArray('.beyond-grid').forEach((grid) => riseIn(grid, grid.children))
    
    riseIn('.cv-cta-wrap', '.cv-cta-wrap', { y: 40, start: 'top 90%' })
    gsap.utils.toArray('.bento').forEach((grid) => riseIn(grid, grid.children))
    riseIn('.contact-layout', '.contact-layout', { y: 40, start: 'top 90%' })
  })

  return () => ctx.revert()
}