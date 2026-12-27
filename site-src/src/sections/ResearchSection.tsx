import FadeIn from '../components/FadeIn'
import Section from '../components/Section'
import Bridge from '../components/Bridge'
import { LiveProjectButton } from '../components/Buttons'
import { PAPERS } from '../content'

export default function ResearchSection() {
  return (
    <Section id="research" tone="light" title="Research" kicker="Two working papers on SSRN, both built from primary sources with the full method and the replication package disclosed." z={20}>
      <div className="flex flex-col gap-10 sm:gap-14">
        {PAPERS.map((p, i) => (
          <FadeIn key={p.id} delay={i * 0.1} className="grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 items-start pt-8" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
            <div className="max-w-[62ch]">
              <p className="text-[#0C0C0C] font-light uppercase tracking-[0.16em]" style={{ fontSize: '0.65rem', opacity: 0.5 }}>{p.id} · {p.kind}</p>
              <h3 className="text-[#0C0C0C] font-medium leading-tight mt-3" style={{ fontSize: 'clamp(1.1rem, 2.1vw, 1.8rem)' }}>{p.title}</h3>
              <p className="text-[#0C0C0C] font-light leading-relaxed mt-4" style={{ fontSize: 'clamp(0.82rem, 1.15vw, 1rem)', opacity: 0.65 }}>{p.abstract}</p>
              <div className="mt-6"><LiveProjectButton href={p.href} label="Read on SSRN" tone="light" /></div>
            </div>
            <dl className="flex lg:flex-col gap-x-10 gap-y-5 flex-wrap lg:min-w-[190px]">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-[#0C0C0C] font-black leading-none tabular-nums" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 2.2rem)' }}>{s.value}</span>
                    <span className="block text-[#0C0C0C] font-light uppercase tracking-[0.14em] mt-1.5" style={{ fontSize: '0.62rem', opacity: 0.55 }}>{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        ))}
      </div>
      <Bridge to="#experience" label="where I have worked and studied" tone="light" />
    </Section>
  )
}
