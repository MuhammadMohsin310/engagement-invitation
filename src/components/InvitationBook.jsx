import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, ChevronsDown } from 'lucide-react'
import { CoverFront, CoverInside, JoyPage, MainInvitationPage, TitlePage } from './InvitationPages'
import Tassel from './Tassel'

/* Book geometry. The book element's LEFT edge (the spine) sits at the
   horizontal centre of the stage; the stage is panned to frame what we read. */
function measure() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const mobile = vw < 820
  const ratio = 0.7
  const w = mobile
    ? Math.min(vw * 0.84, 390, vh * 0.66 * ratio)
    : Math.min(vw * 0.36, 440, vh * 0.72 * ratio)
  return { mobile, w: Math.round(w), h: Math.round(w / ratio), t: Math.round(Math.max(16, w * 0.07)) }
}

/*  Reading steps
    desktop: 0 = closed, 1 = title page, 2 = full spread
    mobile : 0 = closed, 1 = inside cover, 2 = title page, 3 = left page, 4 = right page   */

export default function InvitationBook({ reduced, onOpened, onFirstTap }) {
  const [dim, setDim] = useState(measure)
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false)

  const sceneRef = useRef(null)
  const stageRef = useRef(null)
  const bookRef = useRef(null)
  const coverRef = useRef(null)
  const sheetRef = useRef(null)
  const shadowRef = useRef(null)
  const hintRef = useRef(null)
  const idleRef = useRef(null)
  const stepRef = useRef(0)
  useLayoutEffect(() => {
    stepRef.current = step
  }, [step])

  const lastStep = dim.mobile ? 4 : 2
  const flipAt = dim.mobile ? 3 : 2

  /* Where things sit for a given step — used for animation targets and for resize snapping */
  const poseFor = useCallback(
    (s, { w, t, mobile }) => {
      const open = s >= 1
      const flipped = s >= (mobile ? 3 : 2)
      let x = -w / 2 // closed or reading a right-hand page on mobile
      if (open && !mobile) x = 0 // desktop: centre the whole spread
      if (mobile && (s === 1 || s === 3)) x = w / 2 // mobile: frame a left-hand page
      return {
        stage: { x },
        cover: { rotationY: open ? -179.5 : 0, z: open ? -t / 2 + 1 : t / 2 },
        sheet: { rotationY: flipped ? -179 : 0, z: flipped ? -t / 2 + 3 : t / 2 - 2 },
        book: open ? { rotationX: 0, rotationY: 0, rotationZ: 0, y: 0 } : null,
        // shadow's left edge sits on the stage origin; closed = under the book, open = under the whole spread
        shadow: { scaleX: open ? 2 : 1, x: open ? x - w / 2 : x },
      }
    },
    [],
  )

  /* Resize: re-measure and snap to current pose */
  useEffect(() => {
    let raf
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setDim(measure()))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useLayoutEffect(() => {
    let s = stepRef.current
    if (!dim.mobile && s > 2) s = 2
    const p = poseFor(s, dim)
    gsap.set(stageRef.current, p.stage)
    gsap.set(coverRef.current, p.cover)
    gsap.set(sheetRef.current, p.sheet)
    gsap.set(shadowRef.current, p.shadow)
    if (s !== stepRef.current) setStep(s)
  }, [dim, poseFor])

  /* Entrance + idle float while closed */
  useEffect(() => {
    const book = bookRef.current
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(book, { rotationX: 10, rotationY: -14 })
        return
      }
      gsap
        .timeline()
        .from(book, { y: 120, rotationX: 60, rotationZ: -8, opacity: 0, duration: 2, ease: 'power3.out' })
        .from(shadowRef.current, { opacity: 0, scaleX: 0.4, duration: 1.6 }, 0.3)
        .from(hintRef.current, { opacity: 0, y: 20, duration: 1 }, 1.4)
        .add(() => {
          idleRef.current = gsap
            .timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
            .to(book, { y: -10, rotationY: -10, rotationX: 12, duration: 3.2 })
            .to(book, { y: 0, rotationY: -18, rotationX: 16, rotationZ: -1, duration: 3.2 })
        })
      gsap.set(book, { rotationX: 16, rotationY: -18, rotationZ: -2 })
    }, sceneRef)
    return () => {
      idleRef.current?.kill()
      ctx.revert()
    }
  }, [reduced])

  const goTo = useCallback(
    (target) => {
      if (busy || target === stepRef.current || target < 1 || target > lastStep) return
      const from = stepRef.current
      const p = poseFor(target, dim)
      setBusy(true)
      const tl = gsap.timeline({
        onComplete: () => {
          setBusy(false)
          setStep(target)
          if (target === lastStep) onOpened?.()
        },
      })
      const flipping = (from < flipAt) !== (target < flipAt)
      if (flipping) {
        tl.to(sheetRef.current, { rotationY: p.sheet.rotationY, duration: 1.5, ease: 'power2.inOut' }, 0)
          .to(sheetRef.current, { z: p.sheet.z, duration: 1.5, ease: 'power1.inOut' }, 0)
          .fromTo(sheetRef.current.querySelectorAll('.turn-shade'), { opacity: 0 }, { opacity: 0.55, duration: 0.75, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
      }
      tl.to(stageRef.current, { x: p.stage.x, duration: 1.2, ease: 'power3.inOut' }, flipping ? 0.7 : 0)
      tl.to(shadowRef.current, { x: p.shadow.x, duration: 1.2, ease: 'power3.inOut' }, flipping ? 0.7 : 0)
      if (reduced) tl.timeScale(6)
      setStep(target) // optimistic so the indicator updates during the turn
    },
    [busy, dim, lastStep, flipAt, poseFor, onOpened, reduced],
  )

  const openBook = useCallback(() => {
    if (stepRef.current !== 0 || busy) return
    onFirstTap?.()
    setBusy(true)
    idleRef.current?.kill()
    const p = poseFor(1, dim)
    const tl = gsap.timeline({
      onComplete: () => {
        setBusy(false)
        setStep(1)
        // desktop: after a breath, turn to the full spread automatically
        if (!dim.mobile) gsap.delayedCall(reduced ? 0.2 : 1.1, () => goToRef.current(2))
      },
    })
    tl.to(hintRef.current, { opacity: 0, y: 10, duration: 0.5 }, 0)
      // settle flat onto the table
      .to(bookRef.current, { rotationX: 0, rotationY: 0, rotationZ: 0, y: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
      // lift the cover slightly, then swing it open around the spine
      .to(coverRef.current, { rotationY: -14, duration: 0.6, ease: 'power2.out' }, 0.8)
      .to(coverRef.current, { rotationY: p.cover.rotationY, duration: 2.1, ease: 'power2.inOut' }, 1.4)
      .to(coverRef.current, { z: p.cover.z, duration: 2.1, ease: 'power1.in' }, 1.4)
      .fromTo(coverRef.current.querySelector('.cover-turn-shade'), { opacity: 0 }, { opacity: 0.6, duration: 1.05, yoyo: true, repeat: 1 }, 1.4)
      .to(stageRef.current, { x: p.stage.x, duration: 2.2, ease: 'power2.inOut' }, 1.3)
      .to(shadowRef.current, { scaleX: p.shadow.scaleX, x: p.shadow.x, duration: 2.2, ease: 'power2.inOut' }, 1.3)
      .fromTo(sceneRef.current.querySelector('.light-sweep'), { xPercent: -120, opacity: 0 }, { xPercent: 120, opacity: 1, duration: 1.8, ease: 'power1.inOut' }, 2.6)
    if (reduced) tl.timeScale(6)
    setStep(1)
  }, [busy, dim, poseFor, reduced, onFirstTap])

  const goToRef = useRef(goTo)
  useEffect(() => {
    goToRef.current = goTo
  }, [goTo])

  /* Swipe anywhere, or tap the pages like a real book:
     desktop: right-hand page = forward, left-hand page = back
     mobile (one page in view): right half of the page = forward, left half = back */
  const swipe = useRef(null)
  const onPointerDown = (e) => (swipe.current = { x: e.clientX, y: e.clientY })
  const onPointerUp = (e) => {
    const s = swipe.current
    swipe.current = null
    if (!s || step === 0 || busy) return
    if (e.target.closest('.page-controls')) return // arrow buttons handle themselves
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      goTo(step + (dx < 0 ? 1 : -1))
      return
    }
    // a tap (finger barely moved) on the book itself
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return
    if (!e.target.closest('.book')) return
    const spineX = bookRef.current.getBoundingClientRect().left
    const forward = dim.mobile ? e.clientX > window.innerWidth / 2 : e.clientX > spineX
    if (forward) {
      if (step < lastStep) goTo(step + 1)
      else document.getElementById('save-the-date')?.scrollIntoView({ behavior: 'smooth' })
    } else if (step > 1) {
      goTo(step - 1)
    }
  }

  const style = { '--bw': `${dim.w}px`, '--bh': `${dim.h}px`, '--bt': `${dim.t}px` }

  const label =
    step === 0 ? '' : dim.mobile ? ['', 'Welcome', 'Title', 'Page 1', 'Page 2'][step] : ['', 'Title', 'Invitation'][step]

  return (
    <div className={`book-scene ${step > 0 ? 'is-open' : ''}`} ref={sceneRef} style={style} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <div className="book-shadow" ref={shadowRef} />
      <div className="book-stage" ref={stageRef}>
        <div className="book" ref={bookRef}>
          <div className="back-cover" />
          <div className="spine">
            <span className="spine-band" />
            <span className="spine-band" />
            <span className="spine-band" />
          </div>
          <div className="edge edge-right" />
          <div className="edge edge-bottom" />
          <div className="edge edge-top" />

          <div className="sheet sheet-b">
            <div className="face">
              <MainInvitationPage />
            </div>
          </div>

          <div className="sheet sheet-a" ref={sheetRef}>
            <div className="face">
              <TitlePage />
              <div className="turn-shade" />
            </div>
            <div className="face face-back">
              <JoyPage />
              <div className="turn-shade" />
            </div>
          </div>

          <button
            type="button"
            className="cover"
            ref={coverRef}
            onClick={openBook}
            aria-label="Open the invitation"
            tabIndex={step === 0 ? 0 : -1}
          >
            <div className="face">
              <CoverFront />
            </div>
            <div className="face face-back">
              <CoverInside />
            </div>
            <div className="cover-turn-shade" />
          </button>

          <Tassel className="book-tassel" reduced={reduced} />
        </div>
      </div>
      <div className="light-sweep" />

      <p className="tap-hint" ref={hintRef} aria-hidden={step !== 0}>
        Tap to Open Your Invitation
      </p>

      {step > 0 && (
        <div className="page-controls">
          <button type="button" className="round-btn" onClick={() => goTo(step - 1)} disabled={busy || step <= 1} aria-label="Previous page">
            <ChevronLeft size={20} />
          </button>
          <span className="page-label">{label}</span>
          {step < lastStep ? (
            <button type="button" className="round-btn pulse" onClick={() => goTo(step + 1)} disabled={busy} aria-label="Turn the page">
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="round-btn pulse"
              onClick={() => document.getElementById('save-the-date')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Continue to the next section"
            >
              <ChevronsDown size={20} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
