import FadeIn from '../components/FadeIn'
import Section, { rule } from '../components/Section'
import Bridge from '../components/Bridge'
import { EXPERIENCE, SCHOOLS } from '../content'

const C = '#D7E2EA'

function Row({ title, sub, when, text, tags }: { title: string; sub: string; when: string; text?: string; tags?: string[] }) {
  return (
    <div className="py-6 sm:py-7" style={{ borderTop: rule('dark') }}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="font-medium" style={{ color: C, fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)' }}>{title}</h4>
        <span className="font-light uppercase tracking-[0.14em] flex-none" style={{ color: C, opacity: 0.5, fontSize: '0.63rem' }}>{when}</span>
      </div>
      <p className="font-light mt-1" style={{ color: C, opacity: 0.6, fontSize: '0.85rem' }}>{sub}</p>
      {text && <p className="font-light leading-relaxed mt-3 max-w-[68ch]" style={{ color: C, opacity: 0.58, fontSize: 'clamp(0.8rem, 1.1vw, 0.97rem)' }}>{text}</p>}
      {tags && (
        <ul className="flex flex-wrap gap-2 mt-3">
          {tags.map((t) => <li key={t} className="rounded-full border px-3 py-1 uppercase tracking-wider" style={{ color: C, opacity: 0.7, fontSize: '0.6rem', borderColor: 'rgba(215,226,234,0.25)' }}>{t}</li>)}
        </ul>
      )}
    </div>
  )
}

export default function PathSection() {
  return (
    <Section id="experience" tone="dark" title="Experience" kicker="Where I have worked and studied." z={30}>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <FadeIn>
          <h3 className="font-medium uppercase tracking-[0.18em] mb-2" style={{ color: C, opacity: 0.55, fontSize: '0.68rem' }}>Roles</h3>
          {EXPERIENCE.map((e) => (
            <Row key={e.role} title={e.role} sub={e.org} when={e.when} text={e.text} tags={e.tags} />
          ))}
        </FadeIn>
        <FadeIn delay={0.12}>
          <h3 className="font-medium uppercase tracking-[0.18em] mb-2" style={{ color: C, opacity: 0.55, fontSize: '0.68rem' }}>Education</h3>
          {SCHOOLS.map((s) => (
            <Row key={s.name} title={s.name} sub={s.degree} when={s.when} text={s.text || undefined} />
          ))}
        </FadeIn>
      </div>
      <Bridge to="#training" label="the training on top of the degree" />
    </Section>
  )
}
