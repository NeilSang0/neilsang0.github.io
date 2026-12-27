import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import FadeIn from '../components/FadeIn'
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
          <div className="hero-heading font-black leading-none tabular-nums" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.75rem)' }}>{s.value}</div>
          <div className="font-light uppercase tracking-[0.14em] mt-1.5" style={{ color: C, opacity: 0.55, fontSize: 'clamp(0.55rem, 0.75vw, 0.68rem)' }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}

// The cards stack: each one sticks at the top of the viewport and the card
// under it shrinks a little as the next arrives, so the set reads as a pile
// rather than a list. Scaling only, no layout work, so the scroll stays cheap.
function StickyVenture({ v, i, total, progress }: { v: (typeof VENTURES)[number]; i: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - i) * 0.04
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  return (
    <div className="md:sticky md:h-[100svh] md:top-0 flex items-center justify-center mb-6 md:mb-0">
      <motion.article
        style={{ scale, top: `calc(-8vh + ${i * 26}px)`, position: 'relative', background: '#101010' }}
        className="w-full rounded-[28px] sm:rounded-[36px] border border-[rgba(215,226,234,0.22)] overflow-hidden shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] lg:min-h-[480px]"
      >
        <div className={`grid h-full lg:min-h-[480px] ${v.shot ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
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
          {v.shot && (
            <div className="relative min-h-[200px] lg:min-h-0 order-first lg:order-last">
              <img src={v.shot} alt={`${v.name} home page`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" style={{ opacity: 0.85 }} />
              <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(16,16,16,0.25) 0%, rgba(16,16,16,0.05) 40%, rgba(16,16,16,0.9) 100%)' }} />
            </div>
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
