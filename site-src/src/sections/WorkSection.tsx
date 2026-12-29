import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import CountUp from '../components/CountUp'
import Disclosure from '../components/Disclosure'
import Section from '../components/Section'
import Bridge from '../components/Bridge'
import { LiveProjectButton } from '../components/Buttons'
import {
  LINKS, SOLANDOR_TEXT, SOLANDOR_FIGURES, BINDLER_TEXT, BINDLER_FIGURES,
  SHELVES, SHELF_LINKS, CATALOGUE, APIFY_TOOLS, AITOOLFINDER,
} from '../content'

const C = '#D7E2EA'

const VENTURES = [
  { n: '01', name: 'Solandor', role: 'Founder · 2025 to present', href: LINKS.solandor, hrefLabel: 'solandor.co', text: SOLANDOR_TEXT, figures: SOLANDOR_FIGURES, shot: 'shots/sol-home.jpg' },
  { n: '02', name: 'Bindler', role: 'Founder · 2026 to present', href: LINKS.bindler, hrefLabel: 'bindler.co', text: BINDLER_TEXT, figures: BINDLER_FIGURES, shot: 'shots/bin-home.jpg' },
  { n: '03', name: 'AIToolFinder', role: 'Founder · 2026', href: AITOOLFINDER.href, hrefLabel: 'Open it', text: AITOOLFINDER.text, figures: AITOOLFINDER.figures, shot: undefined as string | undefined },
]

function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4 pt-5" style={{ borderTop: '1px solid rgba(215,226,234,0.14)' }}>
      {items.map((s) => (
        <div key={s.label}>
          <div className="hero-heading font-black leading-none tabular-nums" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.75rem)' }}><CountUp value={s.value} /></div>
          <div className="font-light uppercase tracking-[0.14em] mt-1.5" style={{ color: C, opacity: 0.55, fontSize: 'clamp(0.55rem, 0.75vw, 0.68rem)' }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}

const EASE = [0.22, 1, 0.36, 1] as const

// Solandor: the screenshot is wiped in from the right behind a bright edge,
// the way a record set loads, and a scan line keeps crossing it.
function WipeShot({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div className="absolute inset-0" initial={{ clipPath: 'inset(0 0 0 100%)' }} whileInView={{ clipPath: 'inset(0 0 0 0%)' }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.3, ease: EASE }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" style={{ opacity: 0.85 }} />
      <span aria-hidden="true" className="fx-scan absolute top-0 bottom-0 w-[2px]" style={{ background: 'linear-gradient(180deg, transparent, #E8B84A, transparent)' }} />
    </motion.div>
  )
}

// Bindler: the screenshot sits under a sheet of cells that clear one by one,
// like a workbook recalculating.
const COLS = 8, ROWS = 6
function MosaicShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-0">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" style={{ opacity: 0.85 }} />
      <div aria-hidden="true" className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}>
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const order = ((i * 37) % (COLS * ROWS)) / (COLS * ROWS)
          return (
            <motion.span key={i} initial={{ opacity: 1 }} whileInView={{ opacity: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.25 + order * 1.1 }} style={{ background: i % 7 === 0 ? '#1b1b1b' : '#101010', outline: '1px solid rgba(215,226,234,0.12)' }} />
          )
        })}
      </div>
    </div>
  )
}

// AIToolFinder: a search line that types the names of tools the directory
// lists on its front page, with a ring sweeping behind it.
const QUERIES = ['ChatGPT', 'Claude', 'Midjourney', 'Cursor']
function SearchPanel() {
  const [q, setQ] = useState(0)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(QUERIES[0].length); return }
    const word = QUERIES[q]
    const done = n >= word.length
    const t = window.setTimeout(() => {
      if (done) { setN(0); setQ((q + 1) % QUERIES.length) } else setN(n + 1)
    }, done ? 1500 : 110)
    return () => window.clearTimeout(t)
  }, [q, n])
  return (
    <div aria-hidden="true" className="relative min-h-[200px] lg:min-h-0 order-first lg:order-last flex items-center justify-center overflow-hidden" style={{ borderLeft: '1px solid rgba(215,226,234,0.12)' }}>
      <svg className="absolute" width="420" height="420" viewBox="0 0 420 420">
        {[70, 120, 170, 205].map((r) => <circle key={r} cx="210" cy="210" r={r} fill="none" stroke="#D7E2EA" strokeOpacity="0.1" />)}
        <g className="fx-spin" style={{ animationDuration: '7s' }}>
          <path d="M210,210 L210,5 A205,205 0 0 1 355,65 Z" fill="#7621B0" fillOpacity="0.22" />
          <line x1="210" y1="210" x2="210" y2="5" stroke="#B600A8" strokeOpacity="0.8" />
        </g>
      </svg>
      <div className="relative flex items-center gap-3 rounded-full px-5 py-3" style={{ background: 'rgba(12,12,12,0.85)', border: '1px solid rgba(215,226,234,0.35)', minWidth: 230 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#D7E2EA" strokeWidth="1.5"><circle cx="7" cy="7" r="5" /><path d="M11 11l4 4" strokeLinecap="round" /></svg>
        <span className="font-light" style={{ color: C, fontSize: '0.95rem' }}>{QUERIES[q].slice(0, n)}<span className="fx-caret">|</span></span>
      </div>
    </div>
  )
}

// How each card arrives: Solandor rises, Bindler tips open like a cover,
// AIToolFinder comes into focus.
const ENTRANCE = [
  { initial: { opacity: 0, y: 70 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, rotateX: 28, y: 60 }, animate: { opacity: 1, rotateX: 0, y: 0 } },
  { initial: { opacity: 0, filter: 'blur(18px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
]

// The cards stack: each one sticks at the top of the viewport and the card
// under it shrinks a little as the next arrives, so the set reads as a pile
// rather than a list. Scaling only, no layout work, so the scroll stays cheap.
function StickyVenture({ v, i, total, progress }: { v: (typeof VENTURES)[number]; i: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - i) * 0.04
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  return (
    <div className="md:sticky md:h-[100svh] md:top-0 flex items-center justify-center mb-6 md:mb-0">
      <motion.article
        initial={ENTRANCE[i].initial}
        whileInView={ENTRANCE[i].animate}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE }}
        style={{ transformPerspective: 1400, scale, top: `calc(-8vh + ${i * 26}px)`, position: 'relative', background: '#101010' }}
        className="w-full rounded-[28px] sm:rounded-[36px] border border-[rgba(215,226,234,0.22)] overflow-hidden shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] lg:min-h-[480px]"
      >
        <div className={`grid h-full lg:min-h-[480px] lg:grid-cols-[1.1fr_1fr]`}>
          <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center gap-4 sm:gap-5">
            <div className="flex items-baseline gap-4">
              <span className="font-light tabular-nums" style={{ color: C, opacity: 0.4, fontSize: '0.78rem' }}>{v.n}</span>
              <div>
                <p className="font-light uppercase tracking-[0.16em]" style={{ color: C, opacity: 0.55, fontSize: '0.63rem' }}>{v.role}</p>
                <h3 className="hero-heading font-black uppercase leading-none mt-1.5" style={{ fontSize: 'clamp(1.45rem, 3.2vw, 2.6rem)' }}>{v.name}</h3>
              </div>
            </div>
            <p className="font-light leading-relaxed max-w-[56ch]" style={{ color: C, opacity: 0.7, fontSize: 'clamp(0.82rem, 1.1vw, 0.98rem)' }}>{v.text}</p>
            {v.figures && <Figures items={v.figures} />}
            <div className="mt-1"><LiveProjectButton href={v.href} label={v.hrefLabel} /></div>
          </div>
          {v.shot ? (
            <div className="relative min-h-[200px] lg:min-h-0 order-first lg:order-last overflow-hidden">
              {i === 0 ? <WipeShot src={v.shot} alt={`${v.name} home page`} /> : <MosaicShot src={v.shot} alt={`${v.name} home page`} />}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(16,16,16,0.25) 0%, rgba(16,16,16,0.05) 40%, rgba(16,16,16,0.9) 100%)' }} />
            </div>
          ) : (
            <SearchPanel />
          )}
        </div>
      </motion.article>
    </div>
  )
}

function Panel({ children }: { children: ReactNode }) {
  return <div style={{ borderBottom: '1px solid rgba(215,226,234,0.16)' }}>{children}</div>
}

export default function WorkSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <Section id="work" tone="dark" title="What I built" kicker="Two live ventures and the tooling under them. Every link goes to the thing itself, not a case study." z={10} backdrop="top">
      <div ref={ref}>
        {VENTURES.map((v, i) => (
          <StickyVenture key={v.name} v={v} i={i} total={VENTURES.length} progress={scrollYProgress} />
        ))}
      </div>

      {/* The long lists live under the stack, so every card stays the same size. */}
      <FadeIn className="mt-14 sm:mt-20">
        <h3 className="font-medium uppercase tracking-[0.18em] mb-2" style={{ color: C, opacity: 0.55, fontSize: '0.68rem' }}>What is inside Bindler</h3>
        <Panel>
          <Disclosure title="The catalogue" count={`${CATALOGUE.reduce((n, g) => n + g.items.length, 0)} links`}>
            <p className="font-light mb-5" style={{ color: C, opacity: 0.6, fontSize: '0.85rem' }}>
              {SHELVES}{' '}
              {SHELF_LINKS.map(([l, h], i) => (
                <span key={h}>
                  <a href={h} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-70">{l}</a>
                  {i < SHELF_LINKS.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {CATALOGUE.map((g) => (
                <div key={g.group}>
                  <h4 className="font-medium uppercase tracking-[0.14em] mb-2.5" style={{ color: C, fontSize: '0.68rem', opacity: 0.8 }}>{g.group}</h4>
                  <ul className="flex flex-col gap-1.5">
                    {g.items.map(([label, href]) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="font-light hover:opacity-70 transition-opacity duration-200" style={{ color: C, opacity: 0.72, fontSize: '0.88rem' }}>{label} ↗</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Disclosure>
          <Disclosure title="Data extraction tools" count={`${APIFY_TOOLS.length} on Apify`}>
            <ul className="flex flex-col gap-4">
              {APIFY_TOOLS.map((t) => (
                <li key={t.name}>
                  <p className="font-medium" style={{ color: C, fontSize: '0.92rem' }}>{t.name}</p>
                  <p className="font-light leading-relaxed max-w-[70ch] mt-1" style={{ color: C, opacity: 0.6, fontSize: '0.85rem' }}>{t.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              <a href={LINKS.apify} target="_blank" rel="noopener noreferrer" className="font-light underline underline-offset-4 hover:opacity-70" style={{ color: C, opacity: 0.8, fontSize: '0.85rem' }}>apify.com/bindler ↗</a>
            </p>
          </Disclosure>
        </Panel>
      </FadeIn>
      <Bridge to="#research" label="the two papers" />
    </Section>
  )
}
