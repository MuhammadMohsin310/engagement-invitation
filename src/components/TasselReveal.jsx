import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronsDown } from 'lucide-react'
import gsap from 'gsap'
import { display } from '../data/invitationData'
import Tassel from './Tassel'
import { Corners, Divider } from './Ornaments'
import { sparkleBurst } from './Atmosphere'
import CountdownTimer from './CountdownTimer'
import Reveal from './Reveal'

/** Folded panel with a hanging tassel. Pull (drag down) or tap the tassel to unfold it. */
export default function TasselReveal({ reduced, onRevealed, unlocked }) {
  const [revealed, setRevealed] = useState(false)
  const tasselRef = useRef(null)
  const flapRef = useRef(null)
  const innerRef = useRef(null)
  const sparkRef = useRef(null)
  const drag = useRef(null)
  const handleRef = useRef(null)
  const nudgeRef = useRef(null)
  const continueRef = useRef(null)

  /* Idle nudge: the tassel gives a little tug every few seconds until it is pulled */
  useEffect(() => {
    if (reduced || revealed) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: 1.5 })
    tl.to(tasselRef.current, { y: 16, duration: 0.35, ease: 'power2.in' })
      .to(tasselRef.current, { y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' })
    nudgeRef.current = tl
    return () => tl.kill()
  }, [reduced, revealed])

  const reveal = () => {
    if (revealed) return
    setRevealed(true)
    nudgeRef.current?.kill()
    gsap.set(tasselRef.current, { y: 0 })
    const tl = gsap.timeline({ onComplete: () => onRevealed?.() })
    tl.to(tasselRef.current, { y: 34, duration: 0.25, ease: 'power2.out' })
      .to(tasselRef.current, { y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' })
      .to(tasselRef.current, { rotation: 18, duration: 0.35, ease: 'sine.out', transformOrigin: '50% 0%' }, 0.25)
      .to(tasselRef.current, { rotation: 0, duration: 2.2, ease: 'elastic.out(1.1, 0.2)' }, 0.6)
      .to(tasselRef.current, { opacity: 0, y: -20, duration: 0.6 }, 1.4)
      .to(handleRef.current, { height: 0, marginTop: 0, paddingBottom: 0, duration: 0.8, ease: 'power2.inOut' }, 2)
      .to(flapRef.current, { rotationX: -178, duration: 1.6, ease: 'power3.inOut' }, 0.4)
      .to(flapRef.current, { opacity: 0, duration: 0.4 }, 1.8)
      .fromTo(innerRef.current.querySelectorAll('[data-in]'), { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.18, ease: 'power3.out' }, 1.1)
      .add(() => sparkleBurst(sparkRef.current, reduced ? 0 : 28), 1.5)
      .add(() => sparkleBurst(sparkRef.current, reduced ? 0 : 16), 2.1)
      .add(() => {}, 3.2) // let the date settle before the rest of the invitation unlocks
    if (reduced) tl.timeScale(5)
  }

  const onDown = (e) => {
    if (revealed) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, moved: false }
  }
  const onMove = (e) => {
    const s = drag.current
    if (!s) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.abs(dx) + Math.abs(dy) > 6) s.moved = true
    gsap.set(tasselRef.current, { y: Math.max(0, Math.min(dy * 0.6, 70)), rotation: gsap.utils.clamp(-25, 25, -dx * 0.25), transformOrigin: '50% 0%' })
    if (dy > 55) {
      drag.current = null
      reveal()
    }
  }
  const onUp = (e) => {
    const s = drag.current
    drag.current = null
    if (!s) return
    const dy = e.clientY - s.y
    if (!s.moved || dy > 30) reveal()
    else gsap.to(tasselRef.current, { y: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)' })
  }

  return (
    <section className="section tassel-section" id="save-the-date">
      <Reveal reduced={reduced} className="section-head">
        <p className="eyebrow" data-reveal>A little something for you</p>
        <h2 className="section-title" data-reveal>{revealed ? 'Save the Date' : 'Pull the Tassel'}</h2>
      </Reveal>

      <div className="std-card-wrap">
        <div className="std-card" ref={sparkRef}>
          <Corners />
          <div className="std-inner" ref={innerRef}>
            <p className="std-kicker" data-in>SAVE THE DATE</p>
            <Divider className="std-divider" />
            <p className="std-weekday" data-in>{display.weekday.toUpperCase()}</p>
            <p className="std-date" data-in>
              <span className="std-day">{display.day}</span>
              <span className="std-month">{display.month.toUpperCase()}</span>
              <span className="std-year">{display.year}</span>
            </p>
            <p className="std-time" data-in>{display.time}</p>
          </div>
          <div className="std-flap" ref={flapRef} aria-hidden={revealed} onClick={reveal}>
            <div className="flap-face">
              <Corners />
              <p className="flap-text">A date to remember</p>
              <Divider />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="tassel-handle"
          ref={handleRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => (drag.current = null)}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), reveal())}
          aria-label="Pull the tassel to reveal the date"
          disabled={revealed}
        >
          <Tassel ref={tasselRef} reduced={reduced} ribbonLength={50} />
        </button>
        {!revealed && (
          <div className="tassel-hint-wrap" aria-hidden="true">
            <p className="tassel-hint">Tap the card or pull the tassel</p>
            <ChevronDown className="hint-arrow" size={22} />
          </div>
        )}
      </div>

      {revealed && (
        <Reveal reduced={reduced} className="countdown-wrap" stagger={0.1}>
          <p className="eyebrow" data-reveal>Counting down to the celebration</p>
          <CountdownTimer />
          {unlocked && (
          <button
            type="button"
            className="continue-btn"
            ref={continueRef}
            onClick={() => document.getElementById('family')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Continue <ChevronsDown size={18} aria-hidden="true" />
          </button>
          )}
        </Reveal>
      )}
    </section>
  )
}
