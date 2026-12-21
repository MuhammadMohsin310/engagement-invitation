import { eventDate } from '../data/invitationData'
import { useCountdown } from '../hooks/useCountdown'

const pad = (n) => String(n).padStart(2, '0')

export default function CountdownTimer() {
  const c = useCountdown(eventDate)

  if (c.status === 'live') {
    return (
      <div className="countdown-message" role="status">
        <p className="cd-big">The celebration has begun!</p>
        <p className="cd-small">We are so happy you are here.</p>
      </div>
    )
  }
  if (c.status === 'past') {
    return (
      <div className="countdown-message" role="status">
        <p className="cd-big">Thank you for celebrating with us</p>
        <p className="cd-small">Your love and blessings mean the world to our family.</p>
      </div>
    )
  }

  const units = [
    ['Days', c.days],
    ['Hours', c.hours],
    ['Minutes', c.minutes],
    ['Seconds', c.seconds],
  ]
  return (
    <div className="countdown" role="timer" aria-label={`${c.days} days, ${c.hours} hours, ${c.minutes} minutes to go`}>
      {units.map(([label, v]) => (
        <div className="cd-unit" key={label} data-reveal>
          <span className="cd-num" key={v}>
            {label === 'Days' ? v : pad(v)}
          </span>
          <span className="cd-label">{label.toUpperCase()}</span>
        </div>
      ))}
    </div>
  )
}
