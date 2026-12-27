import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import Backdrop from '../components/Backdrop'
import Instruments from '../components/Instruments'
import { ContactButton } from '../components/Buttons'
import { HERO_TAGLINE, FACTS } from '../content'

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col px-6 sm:px-10 md:px-16 lg:px-20 pt-24 md:pt-28 pb-10" style={{ overflowX: 'clip', background: '#0C0C0C' }}>
      <Backdrop opacity={0.42} />
      <Instruments />
      <div className="relative flex-1 flex flex-col justify-center max-w-[1240px] mx-auto w-full">
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.1} y={40} className="hero-heading font-black uppercase tracking-tight leading-[0.86] text-[14vw] sm:text-[12vw] md:text-[10.5vw] lg:text-[9.5vw]">
            Hi, i&apos;m neil
          </FadeIn>
        </div>

        <FadeIn as="p" delay={0.3} y={20} className="text-[#D7E2EA] font-light leading-snug mt-6 sm:mt-7 max-w-[34ch] sm:max-w-[46ch]" style={{ fontSize: 'clamp(0.95rem, 1.9vw, 1.5rem)' }}>
          {HERO_TAGLINE}
        </FadeIn>

        <FadeIn delay={0.45} y={20} className="mt-9 sm:mt-11 flex flex-wrap items-center gap-4 sm:gap-5">
          <ContactButton />
          <a href="#work" className="text-[#D7E2EA] font-light uppercase tracking-[0.18em] text-[0.68rem] sm:text-xs opacity-70 hover:opacity-100 transition-opacity duration-200 underline underline-offset-[6px] decoration-[rgba(215,226,234,0.35)]">
            See the work
          </a>
        </FadeIn>
      </div>

      {/* The numbers that used to float in the corners, on one line where they read as a set. */}
      <Magnet padding={110} strength={9} className="relative max-w-[1240px] mx-auto w-full">
        <FadeIn delay={0.6} y={24} className="grid grid-cols-2 sm:grid-cols-4 gap-y-7 gap-x-6 pt-8" style={{ borderTop: '1px solid rgba(215,226,234,0.14)' }}>
          {FACTS.map((f) => (
            <div key={f.label}>
              <div className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.5rem)' }}>{f.value}</div>
              <div className="text-[#D7E2EA] font-light uppercase tracking-[0.14em] mt-2 opacity-60" style={{ fontSize: 'clamp(0.58rem, 0.8vw, 0.75rem)' }}>{f.label}</div>
            </div>
          ))}
        </FadeIn>
      </Magnet>
    </section>
  )
}
