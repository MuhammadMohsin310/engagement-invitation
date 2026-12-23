/**
 * ─────────────────────────────────────────────────────────────
 *  ALL EVENT DETAILS LIVE HERE.
 *  Every component reads from this file — edit only this file
 *  to update names, date, venue or music.
 * ─────────────────────────────────────────────────────────────
 */
export const invitationData = {
  bride: 'Ashba Naz',
  groom: 'Muhammad Junaid',

  // Letters shown in the gold monogram seal (A & J)
  monogram: 'AJ',

  brideParents: ['Muhammad Ahmed', 'Farah Naz Ahmed'],
  groomFather: 'Muhammad Arif',

  occasion: 'Engagement Ceremony',

  // Event date & time (local time at the venue)
  date: '2027-01-02', // YYYY-MM-DD
  time: '20:00', // 24h HH:mm
  timezone: 'Asia/Karachi',
  utcOffset: '+05:00', // Pakistan has no daylight saving, so this never changes

  // Used only for "Add to Calendar" (an end time is required by calendars)
  calendarDurationHours: 3,

  familyMessage:
    'Ashba Naz, daughter of Muhammad Ahmed and Farah Naz Ahmed, and family are waiting to welcome you to celebrate this beautiful occasion.',

  /**
   * VENUE — when confirmed, set `confirmed: true` and fill in the fields.
   * The venue name, address, optional image and a "Get Directions"
   * button will then appear automatically.
   *   image: put a file in /public/images/ and write e.g. '/images/venue.jpg'
   *   mapsUrl: paste the "Share" link from Google Maps
   */
  venue: {
    confirmed: true,
    name: '', // optional, e.g. a hall name, shown above the address
    address: 'Plot No R-3, Sector 34/1, Korangi No. 3, Karachi',
    image: '',
    mapsUrl: 'https://maps.app.goo.gl/eb6QeZq3GPu7LjpY9',
  },

  /**
   * FAMILY CONTACT — WhatsApp RSVP button.
   *   whatsapp: international format, digits only (0313… → 92313…)
   */
  contact: {
    label: 'Family Contact',
    whatsapp: '923135669542',
    display: '0313 5669542',
    rsvpMessage:
      'Assalam o Alaikum! I received the invitation for the engagement of Ashba Naz & Muhammad Junaid. In sha Allah, I will be there.',
  },

  /**
   * MUSIC — place your MP3 at: public/music/romantic-instrumental.mp3
   * If the file is missing, the music button hides itself automatically.
   */
  music: {
    enabled: true,
    src: '/music/romantic-instrumental.mp3',
  },

  /**
   * Public link used by the WhatsApp share button.
   * Leave empty to use whatever address the site is opened from.
   */
  siteUrl: 'https://engagement-invitation-tawny-one.vercel.app/',

  // Small "made by" credit at the very bottom of the page
  credit: {
    name: 'Mohsin',
    url: 'https://github.com/MuhammadMohsin310',
  },
}

/* ───────── Derived helpers (no need to edit below) ───────── */

export const eventDate = new Date(
  `${invitationData.date}T${invitationData.time}:00${invitationData.utcOffset}`,
)

const fmt = (opts) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: invitationData.timezone, ...opts }).format(eventDate)

export const display = {
  weekday: fmt({ weekday: 'long' }), // Saturday
  day: fmt({ day: '2-digit' }), // 02
  month: fmt({ month: 'long' }), // January
  year: fmt({ year: 'numeric' }), // 2027
  time: new Intl.DateTimeFormat('en-US', {
    timeZone: invitationData.timezone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(eventDate), // 8:00 PM
}

display.dateLong = `${display.day} ${display.month} ${display.year}` // 02 January 2027
display.dateFull = `${display.weekday}, ${display.dateLong}` // Saturday, 02 January 2027
display.monogram = invitationData.monogram
