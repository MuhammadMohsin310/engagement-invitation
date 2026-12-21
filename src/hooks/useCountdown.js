import { useEffect, useState } from 'react'

const LIVE_WINDOW_MS = 4 * 60 * 60 * 1000 // event considered "in progress" for 4h

function calc(target) {
  const diff = target.getTime() - Date.now()
  if (diff <= 0) {
    return { status: diff > -LIVE_WINDOW_MS ? 'live' : 'past', days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  return {
    status: 'upcoming',
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function useCountdown(target) {
  const [state, setState] = useState(() => calc(target))
  useEffect(() => {
    const id = setInterval(() => setState(calc(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return state
}
