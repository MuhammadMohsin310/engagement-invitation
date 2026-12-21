import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react'
import { invitationData as d, display } from '../data/invitationData'
import { Corners, Divider, Rose } from './Ornaments'
import Reveal from './Reveal'
import VenueQR from './VenueQR'

export const rsvpLink = () => `https://wa.me/${d.contact.whatsapp}?text=${encodeURIComponent(d.contact.rsvpMessage)}`

/** The single event card + venue block (venue shows once `venue.confirmed` is true in invitationData.js) */
export default function EventDetails({ reduced }) {
  const v = d.venue
  const hasVenue = v.confirmed && (v.name.trim() || v.address.trim())
  return (
    <section className="section event-section">
      <Reveal reduced={reduced} className="section-head">
        <p className="eyebrow" data-reveal>The occasion</p>
        <h2 className="section-title" data-reveal>Engagement Details</h2>
      </Reveal>

      <Reveal reduced={reduced} className="event-card" y={50}>
        <Corners />
        <Rose size={46} className="event-rose" />
        <h3 className="event-title" data-reveal>{d.occasion.toUpperCase()}</h3>
        <Divider />
        <div className="event-rows">
          <div className="event-row" data-reveal>
            <Clock size={20} aria-hidden="true" />
            <span>{display.time}</span>
          </div>
          <div className="event-row" data-reveal>
            <MapPin size={20} aria-hidden="true" />
            <span>{hasVenue ? v.name || v.address : 'Venue details will be shared soon.'}</span>
          </div>
        </div>
      </Reveal>

      <Reveal reduced={reduced} className="venue-block">
        <p className="venue-lead" data-reveal>Your presence is what matters most.</p>
        {hasVenue ? (
          <div className="venue-card" data-reveal>
            <Corners />
            {v.image && <img className="venue-img" src={v.image} alt={v.name || 'Venue'} loading="lazy" />}
            <p className="eyebrow">The venue</p>
            {v.name && <h3 className="venue-name">{v.name}</h3>}
            {v.address && <p className="venue-address">{v.address}</p>}
            {v.mapsUrl && (
              <>
                <a className="gold-btn" href={v.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation size={18} aria-hidden="true" /> Get Directions
                </a>
                <VenueQR url={v.mapsUrl} />
              </>
            )}
          </div>
        ) : (
          <p className="venue-soon" data-reveal>Location to be announced</p>
        )}

        {d.contact?.whatsapp && (
          <div className="contact-card" data-reveal>
            <p className="eyebrow">{d.contact.label}</p>
            <p className="contact-number">{d.contact.display}</p>
            <a className="wa-btn" href={rsvpLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> RSVP on WhatsApp
            </a>
          </div>
        )}
      </Reveal>
    </section>
  )
}
