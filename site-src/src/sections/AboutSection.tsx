import FadeIn from '../components/FadeIn'
import Backdrop from '../components/Backdrop'
import Instrument from '../components/Instruments'
import AnimatedText from '../components/AnimatedText'
import { WHAT_I_DO, ABOUT_TEXT } from '../content'

export default function AboutSection() {
  return (
    <section id="about" className="relative px-6 sm:px-10 md:px-16 lg:px-20 py-20 sm:py-24 md:py-28" style={{ background: '#0C0C0C', zIndex: 5 }}>
      <Backdrop opacity={0.2} />
      <div className="relative max-w-[1240px] mx-auto mb-16 sm:mb-20 md:mb-24">
        <AnimatedText text={ABOUT_TEXT} className="text-[#D7E2EA] font-medium leading-snug max-w-[30ch] sm:max-w-none" style={{ fontSize: 'clamp(1.15rem, 2.5vw, 2.3rem)' }} />
      </div>
      <div className="relative max-w-[1240px] mx-auto grid md:grid-cols-3 gap-10 md:gap-8">
        {WHAT_I_DO.map((w, i) => (
          <FadeIn key={w.k} delay={i * 0.12} className="flex flex-col gap-3 pt-6" style={{ borderTop: '1px solid rgba(215,226,234,0.14)' }}>
            <Instrument kind={i} />
            <span className="flex items-baseline gap-3 mt-2">
              <span className="text-[#D7E2EA] font-light tabular-nums" style={{ opacity: 0.35, fontSize: '0.72rem' }}>{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[#D7E2EA] font-medium uppercase tracking-[0.14em]" style={{ fontSize: 'clamp(0.8rem, 1.1vw, 0.95rem)' }}>{w.k}</span>
            </span>
            <p className="text-[#D7E2EA] font-light leading-relaxed max-w-[42ch]" style={{ fontSize: 'clamp(0.85rem, 1.25vw, 1.05rem)', opacity: 0.7 }}>{w.t}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
