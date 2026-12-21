import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { invitationData as d } from '../data/invitationData'

/** Floating music button. Never autoplays: `start()` is called from the guest's first tap.
    Hides itself completely if the audio file is missing or can't play. */
const MusicController = forwardRef(function MusicController({ visible }, ref) {
  const audioRef = useRef(null)
  const [available, setAvailable] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!d.music.enabled) return
    const a = new Audio()
    a.loop = true
    a.preload = 'auto'
    a.volume = 0
    const ok = () => setAvailable(true)
    const bad = () => setAvailable(false)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    a.addEventListener('canplay', ok)
    a.addEventListener('error', bad)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.src = d.music.src
    audioRef.current = a
    return () => {
      a.pause()
      a.removeAttribute('src')
      a.load()
      a.removeEventListener('canplay', ok)
      a.removeEventListener('error', bad)
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
    }
  }, [])

  const fadeTo = (target, ms = 1500) => {
    const a = audioRef.current
    if (!a) return
    const start = a.volume
    const t0 = performance.now()
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms)
      a.volume = start + (target - start) * k
      if (k < 1) requestAnimationFrame(tick)
      else if (target === 0) a.pause()
    }
    requestAnimationFrame(tick)
  }

  const play = () => {
    const a = audioRef.current
    if (!a || a.error) return
    a.play()
      .then(() => fadeTo(0.55, 2500))
      .catch(() => setPlaying(false))
  }

  useImperativeHandle(ref, () => ({ start: play }))

  if (!available || !visible) return null
  return (
    <button
      type="button"
      className={`music-btn ${playing ? 'is-playing' : ''}`}
      onClick={() => (playing ? fadeTo(0, 600) : play())}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
    >
      {playing ? <Pause size={18} /> : <Music size={18} />}
      <span className="eq" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  )
})

export default MusicController
