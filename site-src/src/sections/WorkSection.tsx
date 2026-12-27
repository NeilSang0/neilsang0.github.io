import FadeIn from '../components/FadeIn'
import Disclosure from '../components/Disclosure'
import Section from '../components/Section'
import { LiveProjectButton } from '../components/Buttons'
import {
  LINKS, SOLANDOR_TEXT, SOLANDOR_FIGURES, BINDLER_TEXT, BINDLER_FIGURES,
  SHELVES, SHELF_LINKS, CATALOGUE, APIFY_TOOLS, AITOOLFINDER,
} from '../content'

const C = '#D7E2EA'

function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-5 pt-5" style={{ borderTop: '1px solid rgba(215,226,234,0.14)' }}>
      {items.map((s) => (
        <div key={s.label}>
          <div className="hero-heading font-black leading-none tabular-nums" style={{ fontSize: 'clamp(1.15rem, 2.4vw, 2rem)' }}>{s.value}</div>
          <div className="font-light uppercase tracking-[0.14em] mt-1.5" style={{ color: C, opacity: 0.55, fontSize: 'clamp(0.58rem, 0.8vw, 0.72rem)' }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}

function Venture({ n, name, role, href, hrefLabel, text, figures, shot, children }: {
  n: string; name: string; role: string; href: string; hrefLabel: string; text: string
  figures?: { value: string; label: string }[]; shot?: string; children?: React.ReactNode
}) {
  return (
    <FadeIn className="rounded-[28px] sm:rounded-[36px] border border-[rgba(215,226,234,0.22)] overflow-hidden">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-5">
          <div className="flex items-baseline gap-4">
            <span className="font-light tabular-nums" style={{ color: C, opacity: 0.4, fontSize: '0.8rem' }}>{n}</span>
            <div>
              <p className="font-light uppercase tracking-[0.16em]" style={{ color: C, opacity: 0.55, fontSize: '0.65rem' }}>{role}</p>
              <h3 className="hero-heading font-black uppercase leading-none mt-1.5" style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.8rem)' }}>{name}</h3>
            </div>
          </div>
          <p className="font-light leading-relaxed max-w-[56ch]" style={{ color: C, opacity: 0.7, fontSize: 'clamp(0.85rem, 1.2vw, 1.02rem)' }}>{text}</p>
          {figures && <Figures items={figures} />}
          <div className="mt-1"><LiveProjectButton href={href} label={hrefLabel} /></div>
          {children}
        </div>
        {shot && (
          <div className="relative min-h-[220px] lg:min-h-0 order-first lg:order-last">
            <img src={shot} alt={`${name} home page`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" style={{ opacity: 0.85 }} />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(12,12,12,0.25) 0%, rgba(12,12,12,0.05) 40%, rgba(12,12,12,0.88) 100%)' }} />
          </div>
        )}
      </div>
    </FadeIn>
  )
}

export default function WorkSection() {
  return (
    <Section id="work" tone="dark" title="What I built" kicker="Two live ventures and the tooling under them. Every link goes to the thing itself, not a case study." z={10}>
      <div className="flex flex-col gap-6 sm:gap-8">
        <Venture n="01" name="Solandor" role="Founder · 2025 to present" href={LINKS.solandor} hrefLabel="solandor.co" text={SOLANDOR_TEXT} figures={SOLANDOR_FIGURES} shot="shots/sol-home.jpg" />

        <Venture n="02" name="Bindler" role="Founder · 2026 to present" href={LINKS.bindler} hrefLabel="bindler.co" text={BINDLER_TEXT} figures={BINDLER_FIGURES} shot="shots/bin-home.jpg">
          <div className="mt-2">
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
            <Disclosure title="Data extraction tools" count="7 on Apify">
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
          </div>
        </Venture>

        <Venture n="03" name="AIToolFinder" role="Founder · 2026" href={AITOOLFINDER.href} hrefLabel="Open it" text={AITOOLFINDER.text} />
      </div>
    </Section>
  )
}
