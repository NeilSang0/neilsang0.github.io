import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import Section from '../components/Section'
import Bridge from '../components/Bridge'
import { ATHLETE } from '../content'

const C = '#D7E2EA'
const ORANGE = '#E0661A'

// A half court that draws itself as the section scrolls into place: baseline,
// key, free-throw circle, three-point arc, then the rim.
function Court() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'end 0.55'] })
  const a = useTransform(scrollYProgress, [0, 0.45], [0, 1])
  const b = useTransform(scrollYProgress, [0.2, 0.75], [0, 1])
  const c = useTransform(scrollYProgress, [0.45, 1], [0, 1])
  const p = { fill: 'none', stroke: ORANGE, strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke' as const, strokeLinecap: 'round' as const }
  return (
    <div ref={ref}>
    <svg viewBox="0 0 500 400" className="w-full h-auto" aria-hidden="true" focusable="false">
      <motion.path d="M10,390 L10,10 L490,10 L490,390" {...p} strokeOpacity={0.55} style={{ pathLength: a }} />
      <motion.path d="M190,10 L190,200 L310,200 L310,10" {...p} strokeOpacity={0.8} style={{ pathLength: b }} />
      <motion.path d="M190,200 A60,60 0 0 0 310,200" {...p} strokeOpacity={0.8} style={{ pathLength: b }} />
      <motion.path d="M190,200 A60,60 0 0 1 310,200" {...p} strokeOpacity={0.35} strokeDasharray="6 8" style={{ opacity: b }} />
      <motion.path d="M50,10 L50,110 A215,215 0 0 0 450,110 L450,10" {...p} strokeOpacity={0.8} style={{ pathLength: c }} />
      <motion.path d="M220,42 L280,42" {...p} strokeWidth={2.5} style={{ pathLength: c }} />
      <motion.circle cx="250" cy="58" r="14" {...p} strokeWidth={2} style={{ pathLength: c }} />
      <motion.path d="M210,48 A45,45 0 0 0 290,48" {...p} strokeOpacity={0.4} style={{ pathLength: c }} />
    </svg>
    </div>
  )
}

export default function AthleteSection() {
  return (
    <Section id="athlete" tone="dark" title="On the court" kicker="The other half of the week, since 2018." z={50} backdrop="none">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <FadeIn as="p" className="font-light leading-relaxed max-w-[58ch]" style={{ color: C, opacity: 0.75, fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)' }}>
            {ATHLETE.text}
          </FadeIn>
          <FadeIn delay={0.1} className="grid grid-cols-2 gap-x-8 gap-y-8 mt-10 pt-8" style={{ borderTop: '1px solid rgba(215,226,234,0.14)' }}>
            {ATHLETE.facts.map((f) => (
              <div key={f.label}>
                <div className="font-black leading-none" style={{ color: ORANGE, fontSize: 'clamp(1.4rem, 3vw, 2.4rem)' }}>{f.value}</div>
                <div className="font-light uppercase tracking-[0.14em] mt-2" style={{ color: C, opacity: 0.6, fontSize: 'clamp(0.58rem, 0.8vw, 0.72rem)' }}>{f.label}</div>
              </div>
            ))}
          </FadeIn>
          <FadeIn delay={0.2} as="ul" className="flex flex-wrap gap-2 mt-9">
            {ATHLETE.teams.map((t) => (
              <li key={t} className="rounded-full border px-3.5 py-1.5 uppercase tracking-wider" style={{ color: C, opacity: 0.8, fontSize: '0.63rem', borderColor: 'rgba(224,102,26,0.5)' }}>{t}</li>
            ))}
          </FadeIn>
        </div>
        <div className="relative max-w-[460px] w-full mx-auto lg:mx-0 lg:justify-self-end pb-16 pr-10 sm:pr-16">
          <div className="absolute -left-[18%] -top-[8%] w-[120%] opacity-60 pointer-events-none"><Court /></div>
          <FadeIn className="relative rounded-[24px] overflow-hidden" style={{ border: '1px solid rgba(224,102,26,0.45)' }}>
            <img src="photos/court.jpg" alt="Neil Sangwaiya in an RIT Dubai jersey during a timeout" width={1100} height={1533} loading="lazy" decoding="async" className="w-full h-auto block" />
          </FadeIn>
          <FadeIn delay={0.15} y={40} className="absolute right-0 bottom-0 w-[44%] rounded-[18px] overflow-hidden" style={{ border: '1px solid rgba(215,226,234,0.3)', boxShadow: '0 20px 50px -20px rgba(0,0,0,0.9)' }}>
            <img src="photos/gym.jpg" alt="Neil Sangwaiya in the gym" width={900} height={1162} loading="lazy" decoding="async" className="w-full h-auto block" />
          </FadeIn>
        </div>
      </div>
      <Bridge to="#recognition" label="awards and skills" />
    </Section>
  )
}
