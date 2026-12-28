import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { ContactButton } from '../components/Buttons'
import { ABOUT_TEXT } from '../content'

// The closing note before the contact sheet. The photograph drifts a little
// slower than the page, so it reads as a window and not a tile.
export default function DubaiSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section id="dubai" className="relative px-6 sm:px-10 md:px-16 lg:px-20 pt-10 pb-28 sm:pb-32" style={{ background: '#0C0C0C', zIndex: 75 }}>
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-center">
        <div ref={ref} className="relative rounded-[28px] overflow-hidden aspect-[3/4] max-w-[400px] w-full mx-auto md:mx-0" style={{ border: '1px solid rgba(215,226,234,0.22)' }}>
          <motion.img src="photos/view.jpg" alt="Neil Sangwaiya on a balcony at night, looking out at a lit tower" width={900} height={1600} loading="lazy" decoding="async" className="absolute left-0 w-full h-[118%] object-cover" style={{ y, top: '-9%' }} />
        </div>
        <div>
          <FadeIn as="h2" y={30} className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2rem, 6vw, 80px)' }}>
            Based in Dubai
          </FadeIn>
          <FadeIn as="p" delay={0.1} className="text-[#D7E2EA] font-light leading-relaxed mt-6 max-w-[58ch]" style={{ opacity: 0.72, fontSize: 'clamp(0.9rem, 1.25vw, 1.08rem)' }}>
            {ABOUT_TEXT.split('. ')[0]}.
          </FadeIn>
          <FadeIn delay={0.2} className="mt-8"><ContactButton /></FadeIn>
        </div>
      </div>
    </section>
  )
}
