import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { PetalShape } from './Ornaments'

const COLORS = ['#E8BFC5', '#F5E5E5', '#E3A7B2', '#F2D3D8', '#C98C99']

/** Rose petals drifting down + twinkling gold dust. Fixed, behind content. */
export default function Atmosphere({ reduced, density = 1 }) {
  const petalsRef = useRef(null)
  const dustRef = useRef(null)

  useEffect(() => {
    if (reduced) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const ctx = gsap.context(() => {
      petalsRef.current.querySelectorAll('.petal').forEach((el, i) => {
        const fall = () => {
          const x = gsap.utils.random(0, vw)
          gsap.set(el, { x, y: -60, rotation: gsap.utils.random(0, 360), opacity: 0 })
          const dur = gsap.utils.random(11, 19)
          gsap.timeline({ onComplete: fall })
            .to(el, { opacity: gsap.utils.random(0.3, 0.6), duration: 1.5 }, 0)
            .to(el, { y: vh + 80, duration: dur, ease: 'none' }, 0)
            .to(el, { x: x + gsap.utils.random(-140, 140), duration: dur, ease: 'sine.inOut' }, 0)
            .to(el, { rotation: `+=${gsap.utils.random(180, 540)}`, rotationX: gsap.utils.random(-180, 180), duration: dur, ease: 'none' }, 0)
            .to(el, { opacity: 0, duration: 2 }, dur - 2)
        }
        gsap.delayedCall(i * 1.3, fall)
      })
      dustRef.current.querySelectorAll('.dust').forEach((el) => {
        gsap.set(el, { x: gsap.utils.random(0, vw), y: gsap.utils.random(0, vh), scale: gsap.utils.random(0.4, 1.2) })
        gsap.to(el, {
          opacity: gsap.utils.random(0.4, 1),
          y: '-=40',
          duration: gsap.utils.random(2.5, 5),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: gsap.utils.random(0, 4),
        })
      })
    })
    return () => ctx.revert()
  }, [reduced])

  if (reduced) return null
  const mobile = window.innerWidth < 820
  const petalCount = Math.round((mobile ? 7 : 14) * density)
  const dustCount = mobile ? 18 : 34

  return (
    <div className="atmosphere" aria-hidden="true">
      <div ref={dustRef}>
        {Array.from({ length: dustCount }, (_, i) => (
          <span key={i} className="dust" />
        ))}
      </div>
      <div ref={petalsRef}>
        {Array.from({ length: petalCount }, (_, i) => (
          <div key={i} className="petal" style={{ width: 14 + (i % 4) * 5 }}>
            <PetalShape color={COLORS[i % COLORS.length]} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Burst of gold sparkles around an element (call `burst()` via ref) */
export function sparkleBurst(container, count = 22) {
  if (!container) return
  const rect = container.getBoundingClientRect()
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span')
    s.className = 'sparkle'
    container.appendChild(s)
    const angle = Math.random() * Math.PI * 2
    const dist = gsap.utils.random(rect.width * 0.25, rect.width * 0.6)
    gsap.set(s, { left: '50%', top: '50%', xPercent: -50, yPercent: -50, scale: 0 })
    gsap.to(s, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist * 0.6,
      scale: gsap.utils.random(0.6, 1.4),
      rotation: 180,
      duration: gsap.utils.random(0.9, 1.6),
      ease: 'power3.out',
      delay: Math.random() * 0.25,
    })
    gsap.to(s, {
      opacity: 0,
      duration: 0.6,
      delay: gsap.utils.random(0.9, 1.5),
      onComplete: () => s.remove(),
    })
  }
}
