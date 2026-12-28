import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './FadeIn'
import Backdrop from './Backdrop'

// One sheet per section. The ground only changes where the page changes
// subject, so the eye is not flipped between black and white every screen.
export default function Section({ id, tone, title, kicker, z, children, className = '', backdrop = 'bottom', seed }: { id: string; tone: 'dark' | 'light'; title: string; kicker?: string; z: number; children: ReactNode; className?: string; backdrop?: 'bottom' | 'top' | 'none'; seed?: number }) {
  const dark = tone === 'dark'
  const headRef = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: headRef, offset: ['start 1', 'start 0.55'] })
  const hx = useTransform(scrollYProgress, [0, 1], ['-9%', '0%'])
  const ho = useTransform(scrollYProgress, [0, 0.9], [0.08, 1])
  const hs = useTransform(scrollYProgress, [0, 1], [0.94, 1])
  const style: CSSProperties = { background: dark ? '#0C0C0C' : '#FFFFFF', zIndex: z, position: 'relative' }
  return (
    <section id={id} className={`rounded-t-[32px] sm:rounded-t-[44px] md:rounded-t-[56px] -mt-8 sm:-mt-10 md:-mt-12 px-6 sm:px-10 md:px-16 lg:px-20 pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-24 md:pb-28 ${className}`} style={style}>
      <Backdrop tone={tone} opacity={dark ? 0.24 : 0.2} chart={backdrop} extras={backdrop === 'none' ? 'none' : 'edge'} seed={seed ?? 1000 + z * 77} />
      <div className="max-w-[1240px] mx-auto relative">
        <motion.h2 ref={headRef} className={`${dark ? 'hero-heading' : 'text-[#0C0C0C]'} font-black uppercase leading-none tracking-tight`} style={{ fontSize: 'clamp(2rem, 7vw, 92px)', x: hx, opacity: ho, scale: hs, transformOrigin: '0 50%' }}>
          {title}
        </motion.h2>
        {kicker && (
          <FadeIn as="p" delay={0.1} className={`${dark ? 'text-[#D7E2EA]' : 'text-[#0C0C0C]'} font-light mt-4 max-w-[62ch]`} style={{ fontSize: 'clamp(0.85rem, 1.25vw, 1.05rem)', opacity: 0.6 }}>
            {kicker}
          </FadeIn>
        )}
        <div className="mt-10 sm:mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  )
}

export const ink = (tone: 'dark' | 'light') => (tone === 'dark' ? '#D7E2EA' : '#0C0C0C')
export const rule = (tone: 'dark' | 'light') => (tone === 'dark' ? '1px solid rgba(215,226,234,0.15)' : '1px solid rgba(12,12,12,0.15)')

export function NumberedList({ tone, items }: { tone: 'dark' | 'light'; items: { title: string; sub?: string; text?: string; tags?: string[]; href?: string }[] }) {
  const c = ink(tone)
  return (
    <ol>
      {items.map((it, i) => (
        <FadeIn as="li" key={it.title + i} delay={i * 0.06} className="flex gap-5 sm:gap-8 items-start py-6 sm:py-8" style={{ borderTop: rule(tone), borderBottom: i === items.length - 1 ? rule(tone) : undefined }}>
          <span className={`${tone === 'dark' ? 'hero-heading' : 'text-[#0C0C0C]'} font-black leading-none flex-none tabular-nums`} style={{ fontSize: 'clamp(1.2rem, 2.4vw, 2.2rem)', opacity: tone === 'dark' ? 1 : 0.25, paddingTop: '0.15em' }}>{String(i + 1).padStart(2, '0')}</span>
          <div className="flex flex-col gap-2 min-w-0">
            <h4 className="font-medium uppercase leading-tight" style={{ color: c, fontSize: 'clamp(0.9rem, 1.55vw, 1.45rem)' }}>
              {it.href ? <a href={it.href} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity duration-200">{it.title} ↗</a> : it.title}
            </h4>
            {it.sub && <p className="font-light uppercase tracking-widest" style={{ color: c, opacity: 0.55, fontSize: 'clamp(0.63rem, 0.9vw, 0.8rem)' }}>{it.sub}</p>}
            {it.text && <p className="font-light leading-relaxed max-w-[70ch]" style={{ color: c, opacity: 0.62, fontSize: 'clamp(0.8rem, 1.15vw, 1rem)' }}>{it.text}</p>}
            {it.tags && (
              <ul className="flex flex-wrap gap-2 mt-1">
                {it.tags.map((t) => <li key={t} className="rounded-full border px-3 py-1 uppercase tracking-wider" style={{ color: c, opacity: 0.75, fontSize: '0.63rem', borderColor: tone === 'dark' ? 'rgba(215,226,234,0.28)' : 'rgba(12,12,12,0.22)' }}>{t}</li>)}
              </ul>
            )}
          </div>
        </FadeIn>
      ))}
    </ol>
  )
}
