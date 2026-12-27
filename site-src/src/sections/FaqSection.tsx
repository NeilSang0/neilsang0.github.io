import Disclosure from '../components/Disclosure'
import Section from '../components/Section'
import { FAQ } from '../content'

// The visible answer and the FAQPage schema are the same strings by
// construction: site-src/index.html is generated from this array.
export default function FaqSection() {
  return (
    <Section id="faq" tone="dark" title="Questions" kicker="The things people ask most often." z={70}>
      <div style={{ borderBottom: '1px solid rgba(215,226,234,0.16)' }}>
        {FAQ.map((f) => (
          <Disclosure key={f.q} title={f.q}>
            <p className="text-[#D7E2EA] font-light leading-relaxed max-w-[76ch]" style={{ opacity: 0.68, fontSize: 'clamp(0.85rem, 1.15vw, 1rem)' }}>{f.a}</p>
          </Disclosure>
        ))}
      </div>
    </Section>
  )
}
