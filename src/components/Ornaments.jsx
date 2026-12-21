/* Hand-built SVG ornaments — gold foil corners, roses, dividers, petals.
   All gold uses the shared gradients defined in <GoldDefs/>. */

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D3A2" />
          <stop offset="0.35" stopColor="#C8A46A" />
          <stop offset="0.6" stopColor="#F3E2B8" />
          <stop offset="1" stopColor="#A9834A" />
        </linearGradient>
        <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A9834A" stopOpacity="0" />
          <stop offset="0.25" stopColor="#C8A46A" />
          <stop offset="0.5" stopColor="#F3E2B8" />
          <stop offset="0.75" stopColor="#C8A46A" />
          <stop offset="1" stopColor="#A9834A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="roseGrad" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#F7DDE1" />
          <stop offset="0.55" stopColor="#E8BFC5" />
          <stop offset="1" stopColor="#C98C99" />
        </radialGradient>
        <radialGradient id="roseDeep" cx="0.5" cy="0.45" r="0.7">
          <stop offset="0" stopColor="#E3A7B2" />
          <stop offset="1" stopColor="#8D5364" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export function GoldCorner({ className = '', style }) {
  return (
    <svg className={`gold-corner ${className}`} style={style} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="url(#gold)" strokeLinecap="round">
        <path d="M5 115 V42 C5 20 20 5 42 5 H115" strokeWidth="1.8" />
        <path d="M12 115 V48 C12 28 28 12 48 12 H115" strokeWidth="0.8" />
        <path d="M42 5 C38 20 26 26 17 20 C11 16 14 8 21 10" strokeWidth="1.2" />
        <path d="M5 42 C20 38 26 26 20 17" strokeWidth="1.2" />
        <path d="M60 5 C64 14 72 16 78 12" strokeWidth="0.9" />
        <path d="M5 60 C14 64 16 72 12 78" strokeWidth="0.9" />
      </g>
      <g fill="url(#gold)">
        <circle cx="24" cy="24" r="3" />
        <circle cx="84" cy="9" r="1.6" />
        <circle cx="9" cy="84" r="1.6" />
        <ellipse cx="33" cy="30" rx="6" ry="2.2" transform="rotate(45 33 30)" />
        <ellipse cx="70" cy="20" rx="5" ry="1.8" transform="rotate(-20 70 20)" />
        <ellipse cx="20" cy="70" rx="5" ry="1.8" transform="rotate(-70 20 70)" />
      </g>
    </svg>
  )
}

export function Corners() {
  return (
    <>
      <GoldCorner className="c-tl" />
      <GoldCorner className="c-tr" />
      <GoldCorner className="c-bl" />
      <GoldCorner className="c-br" />
    </>
  )
}

export function Divider({ className = '' }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 240 24" aria-hidden="true">
      <path d="M4 12 H96" stroke="url(#goldH)" strokeWidth="1" />
      <path d="M144 12 H236" stroke="url(#goldH)" strokeWidth="1" />
      <g fill="url(#gold)">
        <path d="M120 3 L127 12 L120 21 L113 12 Z" />
        <ellipse cx="104" cy="12" rx="7" ry="2.4" />
        <ellipse cx="136" cy="12" rx="7" ry="2.4" />
        <circle cx="92" cy="12" r="1.6" />
        <circle cx="148" cy="12" r="1.6" />
      </g>
      <path d="M120 7 L123.5 12 L120 17 L116.5 12 Z" fill="#FFF9F0" opacity=".7" />
    </svg>
  )
}

/** A layered rose seen from above: outer petals, inner petals, spiral bud */
const OUTER = 'M50 54 C26 52 12 30 26 16 C36 6 64 6 74 16 C88 30 74 52 50 54Z'
const INNER = 'M50 52 C34 50 28 34 38 26 C44 21 56 21 62 26 C72 34 66 50 50 52Z'
export function Rose({ size = 60, deep = false, className = '', style }) {
  const base = deep ? ['#C98C99', '#8D5364', '#B97483'] : ['#F2D3D8', '#E3A7B2', '#F7E1E4']
  return (
    <svg className={`rose ${className}`} style={style} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g stroke={deep ? '#633C49' : '#B97483'} strokeOpacity=".45" strokeWidth=".9">
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={OUTER} fill={base[1]} transform={`rotate(${r} 50 50)`} />
        ))}
        {[36, 108, 180, 252, 324].map((r) => (
          <path key={r} d={INNER} fill={base[0]} transform={`rotate(${r} 50 50) translate(0 2)`} />
        ))}
        <circle cx="50" cy="50" r="13" fill={base[2]} />
        <path d="M50 40 C60 40 62 52 54 56 C46 60 40 52 44 46 C47 42 54 44 53 49" fill="none" strokeWidth="1.3" strokeOpacity=".7" />
      </g>
      <circle cx="44" cy="40" r="5" fill="#fff" opacity=".25" />
    </svg>
  )
}

export function Leaf({ className = '', style }) {
  return (
    <svg className={`leaf ${className}`} style={style} viewBox="0 0 60 24" aria-hidden="true">
      <path d="M2 12 C16 0 42 0 58 12 C42 24 16 24 2 12Z" fill="url(#gold)" opacity=".85" />
      <path d="M4 12 H54" stroke="#FFF9F0" strokeOpacity=".6" strokeWidth=".8" />
    </svg>
  )
}

/** Cluster of roses + gold leaves, used on corners of cards */
export function FloralSpray({ className = '', flip = false }) {
  return (
    <div className={`floral-spray ${flip ? 'flip' : ''} ${className}`} aria-hidden="true">
      <Leaf style={{ width: 54, left: 30, top: 4, transform: 'rotate(-30deg)' }} />
      <Leaf style={{ width: 46, left: 2, top: 42, transform: 'rotate(70deg)' }} />
      <Leaf style={{ width: 40, left: 58, top: 40, transform: 'rotate(20deg)' }} />
      <Rose size={52} style={{ left: 8, top: 8 }} />
      <Rose size={34} deep style={{ left: 50, top: 18 }} />
      <Rose size={26} style={{ left: 14, top: 56 }} />
    </div>
  )
}

export function PetalShape({ color = '#E8BFC5' }) {
  return (
    <svg viewBox="0 0 30 40" aria-hidden="true">
      <path d="M15 2 C26 8 30 22 22 34 C18 39 12 39 8 34 C0 22 4 8 15 2Z" fill={color} />
      <path d="M15 6 C14 18 15 28 15 36" stroke="#fff" strokeOpacity=".35" strokeWidth="1" fill="none" />
    </svg>
  )
}

/** Monogram seal (A & J) used on cover and pages */
export function Monogram({ letters = 'AJ', className = '' }) {
  return (
    <svg className={`monogram ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="url(#gold)" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="48" fill="none" stroke="url(#gold)" strokeWidth=".6" strokeDasharray="2 3" />
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d="M60 2 L63 8 L60 14 L57 8Z" fill="url(#gold)" transform={`rotate(${r} 60 60)`} />
      ))}
      <text x="42" y="72" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="40" fontStyle="italic" fill="url(#gold)">
        {letters[0]}
      </text>
      <text x="60" y="66" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="18" fill="url(#gold)">
        &amp;
      </text>
      <text x="79" y="72" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="40" fontStyle="italic" fill="url(#gold)">
        {letters[1]}
      </text>
    </svg>
  )
}
