import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download } from 'lucide-react'

const OPTS = { errorCorrectionLevel: 'M', margin: 1, color: { dark: '#633C49', light: '#FFF9F0' } }

/** Gold-framed QR code for the Google Maps link, generated locally (no outside service). */
export default function VenueQR({ url }) {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    let alive = true
    QRCode.toString(url, { ...OPTS, type: 'svg' }).then((s) => alive && setSvg(s))
    return () => {
      alive = false
    }
  }, [url])

  const save = async () => {
    const data = await QRCode.toDataURL(url, { ...OPTS, width: 1024, margin: 2 })
    const a = document.createElement('a')
    a.href = data
    a.download = 'venue-location-qr.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  if (!svg) return <div className="qr-frame qr-loading" aria-hidden="true" />
  return (
    <div className="qr-wrap">
      {/* library-generated SVG markup for our own URL */}
      <div className="qr-frame" role="img" aria-label="QR code for the venue location on Google Maps" dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="qr-caption">Scan for the location</p>
      <button type="button" className="text-btn" onClick={save}>
        <Download size={14} aria-hidden="true" /> Save QR image
      </button>
    </div>
  )
}
