import { invitationData as d, display } from '../data/invitationData'
import { Corners, Divider, FloralSpray, Monogram } from './Ornaments'

/* The four printed surfaces inside the book. Pure layout — animation lives in InvitationBook. */

export function CoverFront() {
  return (
    <div className="cover-face cover-front-face">
      <div className="cover-frame">
        <Corners />
        <div className="cover-content">
          <Monogram letters={display.monogram} className="cover-monogram" />
          <p className="cover-name foil">{d.bride.toUpperCase()}</p>
          <p className="cover-amp">&amp;</p>
          <p className="cover-name foil">{d.groom.toUpperCase()}</p>
          <Divider className="cover-divider" />
          <p className="cover-sub">ENGAGEMENT INVITATION</p>
        </div>
      </div>
      <div className="cover-sheen" />
    </div>
  )
}

export function CoverInside() {
  return (
    <div className="cover-face cover-inside-face">
      <div className="endpaper">
        <svg className="endpaper-art" viewBox="0 0 300 430" aria-hidden="true">
          <defs>
            <pattern id="damask" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M13 3 L16 13 L13 23 L10 13 Z" fill="#C8A46A" opacity=".16" />
              <circle cx="0" cy="0" r="1.4" fill="#C8A46A" opacity=".22" />
              <circle cx="26" cy="26" r="1.4" fill="#C8A46A" opacity=".22" />
            </pattern>
            <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFF1CF" />
              <stop offset=".4" stopColor="#C8A46A" />
              <stop offset=".7" stopColor="#F3E2B8" />
              <stop offset="1" stopColor="#9C7640" />
            </linearGradient>
            <radialGradient id="archGlow" cx=".5" cy=".45" r=".55">
              <stop offset="0" stopColor="#F3E2B8" stopOpacity=".28" />
              <stop offset="1" stopColor="#F3E2B8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="300" height="430" fill="url(#damask)" />

          {/* Mughal arch: glow, double gold outline */}
          <path className="arch-fill" d="M48 400 V178 C48 132 96 112 124 92 C138 82 146 66 150 40 C154 66 162 82 176 92 C204 112 252 132 252 178 V400 Z" fill="url(#archGlow)" />
          <path d="M48 400 V178 C48 132 96 112 124 92 C138 82 146 66 150 40 C154 66 162 82 176 92 C204 112 252 132 252 178 V400 Z" fill="none" stroke="url(#gold)" strokeWidth="2" />
          <path d="M58 400 V182 C58 142 102 122 130 102 C141 94 147 82 150 62 C153 82 159 94 170 102 C198 122 242 142 242 182 V400 Z" fill="none" stroke="url(#gold)" strokeWidth=".8" strokeDasharray="1 3" />
          <path d="M150 22 L155 34 L150 46 L145 34 Z" fill="url(#gold)" />
          <circle cx="150" cy="16" r="3" fill="url(#gold)" />

          {/* hanging bells */}
          <g className="bells" stroke="url(#gold)" strokeWidth=".8" fill="url(#gold)">
            {[[96, 128, 44], [150, 92, 54], [204, 128, 44]].map(([x, y, len], i) => (
              <g key={i} className={`bell bell-${i}`} style={{ transformOrigin: `${x}px ${y}px` }}>
                <line x1={x} y1={y} x2={x} y2={y + len} />
                <circle cx={x} cy={y + len * 0.45} r="1.6" stroke="none" />
                <path d={`M${x - 5} ${y + len + 7} Q${x} ${y + len - 4} ${x + 5} ${y + len + 7} Z`} stroke="none" />
                <circle cx={x} cy={y + len + 9} r="1.4" stroke="none" />
              </g>
            ))}
          </g>

          {/* interlocked engagement rings */}
          <g className="rings">
            <circle cx="132" cy="236" r="30" fill="none" stroke="#5a2e3c" strokeOpacity=".35" strokeWidth="8" transform="translate(1.5 2)" />
            <circle cx="168" cy="236" r="30" fill="none" stroke="#5a2e3c" strokeOpacity=".35" strokeWidth="8" transform="translate(1.5 2)" />
            <circle cx="132" cy="236" r="30" fill="none" stroke="url(#ringGold)" strokeWidth="6" />
            <circle cx="168" cy="236" r="30" fill="none" stroke="url(#ringGold)" strokeWidth="6" />
            {/* re-draw the overlap so the rings look linked */}
            <path d="M150 212 A30 30 0 0 1 162 236" fill="none" stroke="url(#ringGold)" strokeWidth="6" />
            {/* diamond */}
            <g className="diamond" transform="translate(132 196)">
              <path d="M-10 0 L-5 -7 H5 L10 0 L0 13 Z" fill="#FFFFFF" stroke="#C8A46A" strokeWidth="1" />
              <path d="M-10 0 H10 M-5 -7 L-2 0 L0 13 M5 -7 L2 0 L0 13" fill="none" stroke="#E3D3B8" strokeWidth=".7" />
              <path d="M-4 -12 L-3 -9 M0 -15 V-11 M4 -12 L3 -9" stroke="#FFF6DE" strokeWidth="1" />
            </g>
          </g>
          <path className="ring-sparkle" d="M188 200 L190 206 L196 208 L190 210 L188 216 L186 210 L180 208 L186 206 Z" fill="#FFF6DE" />
          <path className="ring-sparkle s2" d="M112 268 L113.5 272 L117.5 273.5 L113.5 275 L112 279 L110.5 275 L106.5 273.5 L110.5 272 Z" fill="#FFF6DE" />
        </svg>

        <div className="endpaper-text">
          <p className="ep-line">Two hearts</p>
          <p className="ep-small">·&nbsp;one promise&nbsp;·</p>
          <Divider className="ep-divider" />
          <p className="ep-names">
            {d.bride}
            <br />
            <span>&amp;</span> {d.groom}
          </p>
        </div>

        <FloralSpray className="ep-spray-l" />
        <FloralSpray className="ep-spray-r" flip />
      </div>
    </div>
  )
}

export function TitlePage() {
  return (
    <div className="page page-right">
      <Corners />
      <div className="page-content center">
        <p className="bismillah" lang="ar" dir="rtl">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="bismillah-en">In the name of Allah, the Most Gracious, the Most Merciful</p>
        <Divider className="bismillah-divider" />
        <p className="eyebrow">The Engagement of</p>
        <p className="couple-name">{d.bride}</p>
        <p className="couple-amp">&amp;</p>
        <p className="couple-name">{d.groom}</p>
        <Divider />
        <Monogram letters={display.monogram} className="page-monogram" />
      </div>
    </div>
  )
}

export function JoyPage() {
  return (
    <div className="page page-left">
      <Corners />
      <FloralSpray className="spray-tl" />
      <FloralSpray className="spray-br" flip />
      <div className="page-content center">
        <h2 className="page-heading">WITH GREAT JOY</h2>
        <Divider />
        <p className="page-text">A special occasion deserves to be celebrated with the people who make life beautiful.</p>
        <p className="page-text">You are warmly invited to join us for an unforgettable celebration of love and family.</p>
      </div>
    </div>
  )
}

export function MainInvitationPage() {
  return (
    <div className="page page-right">
      <Corners />
      <div className="page-content center main-invite">
        <p className="eyebrow">TOGETHER WITH THEIR FAMILY</p>
        <p className="parents">
          {d.brideParents[0]} &amp; {d.brideParents[1]}
        </p>
        <p className="small-serif">request the pleasure of your company</p>
        <p className="small-serif">at the engagement celebration of their beloved daughter</p>
        <p className="couple-name big">{d.bride.toUpperCase()}</p>
        <p className="couple-with">with</p>
        <p className="couple-name big">{d.groom.toUpperCase()}</p>
        {d.groomFather && <p className="son-of">son of {d.groomFather}</p>}
        <Divider />
        <p className="date-row">Pull the tassel below to reveal the date</p>
      </div>
    </div>
  )
}
