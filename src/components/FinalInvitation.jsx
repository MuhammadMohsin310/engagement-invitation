import { useState } from 'react'
import { CalendarPlus, Download, MessageCircle } from 'lucide-react'
import { rsvpLink } from './EventDetails'
import { eventDate, invitationData as d, display } from '../data/invitationData'
import { Corners, Divider, FloralSpray, Monogram } from './Ornaments'
import Reveal from './Reveal'

const toICSDate = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

function calendarInfo() {
  const end = new Date(eventDate.getTime() + d.calendarDurationHours * 3600000)
  const title = `${d.bride} & ${d.groom} — ${d.occasion}`
  const location = d.venue.confirmed ? [d.venue.name, d.venue.address].filter(Boolean).join(', ') : 'Venue details to be shared'
  const details = [d.familyMessage, d.venue.confirmed && d.venue.mapsUrl ? `Location: ${d.venue.mapsUrl}` : ''].filter(Boolean).join('\n\n')
  const google =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${toICSDate(eventDate)}/${toICSDate(end)}` +
    `&ctz=${encodeURIComponent(d.timezone)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(location)}`
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Engagement Invitation//EN',
    'BEGIN:VEVENT',
    `UID:engagement-${d.date}@invitation`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(eventDate)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details.replace(/\n/g, '\\n')}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return { google, ics }
}

export default function FinalInvitation({ reduced }) {
  const [calOpen, setCalOpen] = useState(false)
  const cal = calendarInfo()

  const downloadICS = () => {
    const blob = new Blob([cal.ics], { type: 'text/calendar;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'ashba-junaid-engagement.ics'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  return (
    <section className="section final-section">
      <div className="final-glow" aria-hidden="true" />
      <Reveal reduced={reduced} className="final-card" stagger={0.18}>
        <Corners />
        <FloralSpray className="spray-tl" />
        <FloralSpray className="spray-br" flip />
        <Monogram letters={display.monogram} className="final-monogram" />
        <p className="final-lead" data-reveal>
          YOUR PRESENCE WILL MAKE OUR CELEBRATION MORE SPECIAL.
        </p>
        <Divider />
        <p className="final-name foil-dark" data-reveal>{d.bride.toUpperCase()}</p>
        <p className="final-amp" data-reveal>&amp;</p>
        <p className="final-name foil-dark" data-reveal>{d.groom.toUpperCase()}</p>
        {d.groomFather && (
          <p className="final-son-of" data-reveal>
            son of {d.groomFather}
          </p>
        )}
        <p className="final-time" data-reveal>{display.time}</p>

        <div className="final-actions" data-reveal>
          {d.contact?.whatsapp && (
            <a className="gold-btn" href={rsvpLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> RSVP on WhatsApp
            </a>
          )}
          <button type="button" className="outline-btn" onClick={() => setCalOpen((o) => !o)} aria-expanded={calOpen}>
            <CalendarPlus size={18} aria-hidden="true" /> Add to Calendar
          </button>
        </div>
        {calOpen && (
          <div className="cal-options">
            <a className="outline-btn small" href={cal.google} target="_blank" rel="noopener noreferrer">
              Google Calendar
            </a>
            <button type="button" className="outline-btn small" onClick={downloadICS}>
              <Download size={16} aria-hidden="true" /> Apple / Outlook (.ics)
            </button>
          </div>
        )}
      </Reveal>
      <p className="footer-note">With love, the family of {d.bride}</p>
      {d.credit?.name && (
        <p className="made-by">
          Invitation crafted with <span aria-label="love">♥</span> by{' '}
          <a href={d.credit.url} target="_blank" rel="noopener noreferrer">
            {d.credit.name}
          </a>
        </p>
      )}
    </section>
  )
}
