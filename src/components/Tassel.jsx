import { forwardRef, useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Gold-thread tassel on a blush ribbon. `swing` = gentle idle sway. */
const Tassel = forwardRef(function Tassel({ className = '', reduced, swing = true, ribbonLength = 60 }, ref) {
  const innerRef = useRef(null)
  useEffect(() => {
    if (reduced || !swing) return
    const tw = gsap.to(innerRef.current, {
      rotation: 6,
      duration: 2.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      transformOrigin: '50% 0%',
      startAt: { rotation: -6 },
    })
    return () => tw.kill()
  }, [reduced, swing])

  const h = ribbonLength + 100
  return (
    <div className={`tassel ${className}`} ref={ref} aria-hidden="true">
      <svg ref={innerRef} viewBox={`0 0 40 ${h}`} style={{ height: h, width: 40 }}>
        <defs>
          <linearGradient id="ribbonGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#C98C99" />
            <stop offset=".5" stopColor="#F2D3D8" />
            <stop offset="1" stopColor="#C98C99" />
          </linearGradient>
        </defs>
        {/* blush satin ribbon with gold edges */}
        <rect className="tassel-ribbon" x="15" y="0" width="10" height={ribbonLength} fill="url(#ribbonGrad)" />
        <path d={`M15 0 V${ribbonLength} M25 0 V${ribbonLength}`} stroke="url(#gold)" strokeWidth="1" />
        {/* knot + cap */}
        <circle cx="20" cy={ribbonLength + 6} r="7" fill="url(#gold)" />
        <circle cx="18" cy={ribbonLength + 4} r="2" fill="#FFF3D6" opacity=".8" />
        <path d={`M12 ${ribbonLength + 14} Q20 ${ribbonLength + 8} 28 ${ribbonLength + 14} L30 ${ribbonLength + 28} Q20 ${ribbonLength + 32} 10 ${ribbonLength + 28} Z`} fill="url(#gold)" />
        <path d={`M11 ${ribbonLength + 22} H29`} stroke="#8D5364" strokeOpacity=".5" strokeWidth="1.2" />
        {/* fringe */}
        <g stroke="url(#gold)" strokeWidth="1.3" strokeLinecap="round">
          {Array.from({ length: 11 }, (_, i) => {
            const x = 10.5 + i * 1.9
            const len = 52 + Math.sin(i * 1.7) * 6
            return <path key={i} d={`M${x} ${ribbonLength + 30} Q${x + (i - 5) * 0.6} ${ribbonLength + 30 + len / 2} ${x + (i - 5) * 0.9} ${ribbonLength + 30 + len}`} fill="none" />
          })}
        </g>
      </svg>
    </div>
  )
})

export default Tassel
