import Disclosure from '../components/Disclosure'
import Section from '../components/Section'
import { SIMULATIONS, HONOURS, UNDP, POSITION_GREEN, UNU, SKILLS } from '../content'

const C = '#0C0C0C'
const simCount = SIMULATIONS.reduce((n, t) => n + t.items.length, 0)
const credCount = UNDP.courses.length + POSITION_GREEN.items.length + 1

export default function BackgroundSection() {
  return (
    <Section id="background" tone="light" title="Background" kicker="The record behind the work. Open what you want to check." z={40}>
      <div style={{ borderBottom: '1px solid rgba(12,12,12,0.16)' }}>
        <Disclosure tone="light" title="Job simulations" count={`${simCount} programmes`}>
          <div className="grid md:grid-cols-3 gap-8">
            {SIMULATIONS.map((t) => (
              <div key={t.track}>
                <h4 className="font-medium uppercase tracking-[0.14em] mb-3" style={{ color: C, fontSize: '0.66rem', opacity: 0.6 }}>{t.track}</h4>
                <ul className="flex flex-col gap-2.5">
                  {t.items.map(([firm, what], i) => (
                    <li key={firm + i}>
                      <span className="font-medium" style={{ color: C, fontSize: '0.88rem' }}>{firm}</span>
                      <span className="font-light" style={{ color: C, opacity: 0.6, fontSize: '0.85rem' }}> · {what}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="font-light mt-6" style={{ color: C, opacity: 0.5, fontSize: '0.78rem' }}>Issued by the firms through Forage. Every certificate is verifiable.</p>
        </Disclosure>

        <Disclosure tone="light" title="Sustainability credentials" count={`${credCount} courses`}>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-medium" style={{ color: C, fontSize: '0.95rem' }}>{UNDP.title}</h4>
              <p className="font-light mb-3 mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.78rem' }}>{UNDP.sub}</p>
              <ul>
                {UNDP.courses.map(([name, score]) => (
                  <li key={name} className="flex justify-between items-baseline gap-4 py-2" style={{ borderTop: '1px solid rgba(12,12,12,0.12)' }}>
                    <span className="font-light" style={{ color: C, fontSize: '0.85rem' }}>{name}</span>
                    <span className="font-semibold tabular-nums flex-none" style={{ color: C, fontSize: '0.88rem' }}>{score}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium" style={{ color: C, fontSize: '0.95rem' }}>{POSITION_GREEN.title}</h4>
              <p className="font-light mb-3 mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.78rem' }}>{POSITION_GREEN.sub}</p>
              <ul className="flex flex-col gap-1.5">
                {POSITION_GREEN.items.map((it) => <li key={it} className="font-light" style={{ color: C, opacity: 0.7, fontSize: '0.85rem' }}>{it}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-medium" style={{ color: C, fontSize: '0.95rem' }}>{UNU.title}</h4>
              <p className="font-light mb-3 mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.78rem' }}>{UNU.sub}</p>
              <p className="font-light leading-relaxed" style={{ color: C, opacity: 0.7, fontSize: '0.85rem' }}>{UNU.text}</p>
            </div>
          </div>
        </Disclosure>

        <Disclosure tone="light" title="Awards, leadership and sport" count={`${HONOURS.length} entries`}>
          <ul className="flex flex-col gap-6">
            {HONOURS.map((h) => (
              <li key={h.title}>
                <h4 className="font-medium" style={{ color: C, fontSize: '0.95rem' }}>{h.title}</h4>
                <p className="font-light mt-1" style={{ color: C, opacity: 0.55, fontSize: '0.78rem' }}>{h.sub}</p>
                <p className="font-light leading-relaxed mt-2 max-w-[70ch]" style={{ color: C, opacity: 0.65, fontSize: '0.85rem' }}>{h.text}</p>
              </li>
            ))}
          </ul>
        </Disclosure>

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
    </Section>
  )
}
