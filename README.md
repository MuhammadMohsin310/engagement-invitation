# Ashba Naz & Junaid — Engagement Invitation

Interactive 3D invitation book (React + Vite + GSAP).

## Run locally
    npm install
    npm run dev

## Edit event details
Everything lives in **src/data/invitationData.js** — names, date, time, venue, music.

### When the venue is confirmed
In `src/data/invitationData.js` set:

    venue: {
      confirmed: true,
      name: 'Venue name',
      address: 'Full address',
      image: '/images/venue.jpg',   // optional, put the file in public/images/
      mapsUrl: 'https://maps.app.goo.gl/...',  // Google Maps "Share" link
    }

The venue card and "Get Directions" button appear automatically.

## Music
Put an MP3 at **public/music/romantic-instrumental.mp3**.
It starts when the guest taps the book (never autoplays). If the file is missing, the music button stays hidden.

## WhatsApp preview
After deploying, change `og:image` in `index.html` to the full URL,
e.g. `https://your-site.vercel.app/og-image.jpg` (WhatsApp needs a full URL).

## Deploy (Vercel)
Framework preset: Vite · Build command: `npm run build` · Output: `dist`
