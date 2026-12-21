import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Fades/slides children in (staggered) when scrolled into view. */
export default function Reveal({ as: Tag = 'div', children, className = '', stagger = 0.14, y = 34, reduced, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const items = el.querySelectorAll('[data-reveal]')
    const targets = items.length ? items : [el]
    if (reduced) return
    gsap.set(targets, { opacity: 0, y })
    let tween
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tween = gsap.to(targets, { opacity: 1, y: 0, duration: 1.1, stagger, ease: 'power3.out' })
          io.disconnect()
        }
      },
      { threshold: 0.18 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      tween?.kill()
    }
  }, [reduced, stagger, y])
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
