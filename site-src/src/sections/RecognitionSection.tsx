import FadeIn from '../components/FadeIn'
import Disclosure from '../components/Disclosure'
import Section from '../components/Section'
import Bridge from '../components/Bridge'
import { HONOURS, SKILLS } from '../content'

const C = '#0C0C0C'

export default function RecognitionSection() {
  return (
    <Section id="recognition" tone="light" title="Recognition" kicker="Awards, leadership, and the working toolkit." z={60}>
      <div className="grid sm:grid-cols-2 gap-x-12">
        {HONOURS.map((h, i) => (
          <FadeIn key={h.title} delay={i * 0.07} className="py-6" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
            <p className="font-light uppercase tracking-[0.14em]" style={{ color: C, opacity: 0.5, fontSize: '0.62rem' }}>{h.sub}</p>
            <h3 className="font-semibold leading-snug mt-2" style={{ color: C, fontSize: 'clamp(0.98rem, 1.4vw, 1.2rem)' }}>{h.title}</h3>
            <p className="font-light leading-relaxed mt-2 max-w-[56ch]" style={{ color: C, opacity: 0.65, fontSize: '0.86rem' }}>{h.text}</p>
          </FadeIn>
        ))}
      </div>
      <div className="mt-8" style={{ borderBottom: '1px solid rgba(12,12,12,0.16)' }}>
        <Disclosure tone="light" title="Skills and languages" count={`${SKILLS.length} groups`}>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {SKILLS.map((s) => (
              <div key={s.name}>
                <dt className="font-medium uppercase tracking-[0.12em]" style={{ color: C, fontSize: '0.66rem', opacity: 0.6 }}>{s.name}</dt>
                <dd className="font-light leading-relaxed mt-1.5" style={{ color: C, opacity: 0.72, fontSize: '0.86rem' }}>{s.text}</dd>
              </div>
            ))}
          </dl>
        </Disclosure>
      </div>
      <Bridge to="#faq" label="common questions" tone="light" />
    </Section>
  )
}
