import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import Section from '../components/Section'
import Bridge from '../components/Bridge'
import Backdrop from '../components/Backdrop'
import { SIMULATIONS, UNDP, POSITION_GREEN, UNU } from '../content'

const C = '#0C0C0C'
const EASE = [0.25, 0.1, 0.25, 1] as const
const simCount = SIMULATIONS.reduce((n, t) => n + t.items.length, 0)

function Firm({ n, firm, what }: { n: number; firm: string; what: string }) {
  return (
    <li className="flex gap-4 py-3.5" style={{ borderTop: '1px solid rgba(12,12,12,0.14)' }}>
      <span className="font-light tabular-nums flex-none pt-[0.2em]" style={{ color: C, opacity: 0.35, fontSize: '0.68rem' }}>{String(n).padStart(2, '0')}</span>
      <span className="min-w-0">
        <span className="block font-semibold leading-tight" style={{ color: C, fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)' }}>{firm}</span>
        <span className="block font-light mt-1" style={{ color: C, opacity: 0.62, fontSize: 'clamp(0.78rem, 1vw, 0.9rem)' }}>{what}</span>
      </span>
    </li>
  )
}

// The three tracks sit side by side on one long rail. The section pins, and
// scrolling down moves the rail sideways, so eighteen programmes pass as
// three screens and never as one wall of text. Below the md breakpoint there
// is no pin: the tracks simply follow each other.
function SimulationRail() {
  const ref = useRef<HTMLDivElement>(null)
  const n = SIMULATIONS.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${((n - 1) / n) * 100}%`])
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(n - 1, Math.round(v * (n - 1)))))
  let count = 0
  const starts = SIMULATIONS.map((t) => { const s = count; count += t.items.length; return s })

  return (
    <>
      <div ref={ref} className="hidden md:block" style={{ height: `${n * 80}vh` }}>
        <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden">
          <Backdrop tone="light" opacity={0.28} seed={4242} extras="low" />
          <div className="relative flex items-end justify-between gap-8 mb-8">
            <div>
              <h3 className="font-black uppercase leading-none tracking-tight" style={{ color: C, fontSize: 'clamp(1.5rem, 3.4vw, 2.8rem)' }}>Job simulations</h3>
              <p className="font-light mt-2" style={{ color: C, opacity: 0.6, fontSize: '0.9rem' }}>{simCount} programmes issued by the firms through Forage. Every certificate is verifiable.</p>
            </div>
            <ol className="flex gap-8 lg:gap-10 flex-none">
              {SIMULATIONS.map((t, i) => (
                <li key={t.track} className="transition-opacity duration-300" style={{ opacity: i === active ? 1 : 0.32 }}>
                  <span className="block font-light tabular-nums" style={{ color: C, fontSize: 'clamp(0.8rem, 1vw, 0.95rem)' }}>{`0${i + 1} / 0${n}`}</span>
                  <span className="block font-semibold uppercase tracking-[0.1em] leading-snug mt-1.5 max-w-[15ch]" style={{ color: C, fontSize: 'clamp(0.9rem, 1.25vw, 1.15rem)' }}>{t.track}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative h-px w-full mb-2" style={{ background: 'rgba(12,12,12,0.12)' }}>
            <motion.div className="h-px" style={{ scaleX: scrollYProgress, transformOrigin: '0 50%', background: 'linear-gradient(90deg,#B600A8,#7621B0,#BE4C00)', height: 2 }} />
          </div>
          <motion.div className="relative flex" style={{ x, width: `${n * 100}%` }}>
            {SIMULATIONS.map((t, ti) => (
              <div key={t.track} className="pr-16" style={{ width: `${100 / n}%` }}>
                <div className="grid grid-cols-[auto_1fr] gap-x-10 items-start pt-6">
                  <span className="font-black leading-none select-none" style={{ color: C, opacity: 0.07, fontSize: 'clamp(5rem, 13vw, 11rem)' }}>{`0${ti + 1}`}</span>
                  <ul className="grid grid-cols-2 gap-x-10">
                    {t.items.map(([firm, what], i) => <Firm key={firm + i} n={starts[ti] + i + 1} firm={firm} what={what} />)}
                  </ul>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="md:hidden">
        <h3 className="font-black uppercase leading-none tracking-tight" style={{ color: C, fontSize: '1.5rem' }}>Job simulations</h3>
        <p className="font-light mt-2 mb-6" style={{ color: C, opacity: 0.6, fontSize: '0.85rem' }}>{simCount} programmes issued by the firms through Forage. Every certificate is verifiable.</p>
        {SIMULATIONS.map((t, ti) => (
          <FadeIn key={t.track} className="mb-8">
            <h4 className="font-medium uppercase tracking-[0.14em] mb-2" style={{ color: C, fontSize: '0.66rem', opacity: 0.6 }}>{t.track}</h4>
            <ul>{t.items.map(([firm, what], i) => <Firm key={firm + i} n={starts[ti] + i + 1} firm={firm} what={what} />)}</ul>
          </FadeIn>
        ))}
      </div>
    </>
  )
}

function CountUp({ to, suffix = '%' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const c = animate(0, to, { duration: 1.4, ease: EASE, onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [seen, to])
  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>
}

// Each assessed course is a bar that fills to its own score as it comes into
// view, so the six results read as a chart before they read as a table.
function Scores() {
  return (
    <div>
      <div className="flex items-end justify-between gap-6 mb-5">
        <div>
          <h4 className="font-semibold" style={{ color: C, fontSize: '1.05rem' }}>{UNDP.title}</h4>
          <p className="font-light mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.8rem' }}>United Nations Development Programme · six assessed courses</p>
        </div>
        <div className="text-right flex-none">
          <div className="font-black leading-none" style={{ color: C, fontSize: 'clamp(2rem, 4.6vw, 3.6rem)' }}><CountUp to={98} /></div>
          <div className="font-light uppercase tracking-[0.14em] mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.6rem' }}>Overall average</div>
        </div>
      </div>
      <ul className="flex flex-col gap-4">
        {UNDP.courses.map(([name, score], i) => {
          const pct = parseInt(score, 10)
          return (
            <li key={name}>
              <div className="flex justify-between items-baseline gap-4 mb-1.5">
                <span className="font-light" style={{ color: C, fontSize: '0.9rem' }}>{name}</span>
                <span className="font-semibold flex-none" style={{ color: C, fontSize: '0.9rem' }}><CountUp to={pct} /></span>
              </div>
              <div className="h-[6px] w-full overflow-hidden" style={{ background: 'rgba(12,12,12,0.08)' }}>
                <motion.div
                  className="h-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: pct / 100 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 1.2, delay: i * 0.09, ease: EASE }}
                  style={{ transformOrigin: '0 50%', background: pct === 100 ? '#0C0C0C' : 'linear-gradient(90deg,#7621B0,#BE4C00)' }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function TrainingSection() {
  return (
    <Section id="training" tone="light" title="Training" kicker="What I studied on top of the degree: the firms' own job simulations, and the sustainability finance courses the research leans on." z={40} backdrop="none">
      <SimulationRail />

      <div className="mt-16 md:mt-10 pt-12" style={{ borderTop: '1px solid rgba(12,12,12,0.16)' }}>
        <FadeIn as="h3" className="font-black uppercase leading-none tracking-tight" style={{ color: C, fontSize: 'clamp(1.5rem, 3.4vw, 2.8rem)' }}>Sustainability credentials</FadeIn>
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 mt-10">
          <Scores />
          <div className="flex flex-col gap-10">
            <div>
              <h4 className="font-semibold" style={{ color: C, fontSize: '1.05rem' }}>{POSITION_GREEN.title}</h4>
              <p className="font-light mt-1 mb-4" style={{ color: C, opacity: 0.55, fontSize: '0.8rem' }}>{POSITION_GREEN.sub}</p>
              <ul className="flex flex-wrap gap-2">
                {POSITION_GREEN.items.map((it, i) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
                    className="border px-3 py-1.5 font-light"
                    style={{ color: C, borderColor: 'rgba(12,12,12,0.25)', fontSize: '0.8rem' }}
                  >
                    {it}
                  </motion.li>
                ))}
              </ul>
            </div>
            <FadeIn>
              <h4 className="font-semibold" style={{ color: C, fontSize: '1.05rem' }}>{UNU.title}</h4>
              <p className="font-light mt-1 mb-3" style={{ color: C, opacity: 0.55, fontSize: '0.8rem' }}>{UNU.sub}</p>
              <p className="font-light leading-relaxed max-w-[52ch]" style={{ color: C, opacity: 0.7, fontSize: '0.88rem' }}>{UNU.text}</p>
            </FadeIn>
          </div>
        </div>
      </div>
      <Bridge to="#athlete" label="the court" tone="light" />
    </Section>
  )
}
