import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Counts to a printed figure such as "14,477" or "1,596 GW" once it is seen,
// keeping the separators and the unit the figure was written with.
export default function CountUp({ value, duration = 1.5 }: { value: string; duration?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/)
  const to = m ? parseInt(m[2].replace(/,/g, ''), 10) : 0
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!m || !seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const c = animate(0, to, { duration, ease: [0.25, 0.1, 0.25, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [seen, to])
  if (!m) return <span>{value}</span>
  return <span ref={ref} className="tabular-nums">{m[1]}{v.toLocaleString('en-US')}{m[3]}</span>
}
