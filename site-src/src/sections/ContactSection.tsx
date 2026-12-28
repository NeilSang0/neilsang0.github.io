import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { EMAIL, LINKS } from '../content'

const ROUTES = [
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'in/neilsangwaiya', href: LINKS.linkedin },
  { icon: Github, label: 'GitHub', value: 'NeilSang0', href: LINKS.github },
  { icon: FileText, label: 'Paper one', value: 'Sovereign green bonds', href: LINKS.ssrn1 },
  { icon: FileText, label: 'Paper two', value: 'CBAM and Gulf equities', href: LINKS.ssrn2 },
]

export default function ContactSection() {
  return (
    <footer id="contact" className="relative rounded-t-[32px] sm:rounded-t-[44px] md:rounded-t-[56px] -mt-8 sm:-mt-10 md:-mt-12 px-6 sm:px-10 md:px-16 lg:px-20 pt-16 sm:pt-20 md:pt-24 pb-10" style={{ background: '#FFFFFF', zIndex: 80 }}>
      <div className="max-w-[1240px] mx-auto">
        <div className="flex items-center gap-5 sm:gap-8">
          <FadeIn y={20} className="flex-none">
            <img src="photos/pro.jpg" alt="Neil Sangwaiya" width={900} height={1127} loading="lazy" decoding="async" className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full object-cover" style={{ objectPosition: '50% 30%' }} />
          </FadeIn>
          <FadeIn as="h2" y={30} className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2rem, 7vw, 92px)' }}>
            Get in touch
          </FadeIn>
        </div>
        <FadeIn as="p" delay={0.1} className="text-[#0C0C0C] font-light mt-4 max-w-[52ch]" style={{ fontSize: 'clamp(0.85rem, 1.25vw, 1.05rem)', opacity: 0.6 }}>
          Email is the quickest route. I read everything, and I reply to anything with a question in it.
        </FadeIn>

        <FadeIn delay={0.2} className="mt-10 sm:mt-14 grid sm:grid-cols-2 gap-x-12">
          {ROUTES.map((r) => (
            <a key={r.href} href={r.href} target={r.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4 text-[#0C0C0C] hover:opacity-60 transition-opacity duration-200" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
              <span className="flex items-center gap-4 min-w-0">
                <r.icon size={18} strokeWidth={1.5} className="flex-none" />
                <span className="min-w-0">
                  <span className="block uppercase tracking-[0.14em] font-light" style={{ fontSize: '0.6rem', opacity: 0.55 }}>{r.label}</span>
                  <span className="block font-medium truncate" style={{ fontSize: 'clamp(0.82rem, 1.1vw, 0.98rem)' }}>{r.value}</span>
                </span>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.5} className="flex-none transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          ))}
        </FadeIn>

        <div className="mt-14 pt-6 flex flex-wrap items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
          <p className="text-[#0C0C0C] uppercase tracking-[0.16em] font-light" style={{ fontSize: '0.62rem', opacity: 0.6 }}>
            Neil Sangwaiya · Dubai, United Arab Emirates
          </p>
          <a href="#top" className="text-[#0C0C0C] uppercase tracking-[0.16em] font-light hover:opacity-60 transition-opacity duration-200" style={{ fontSize: '0.62rem' }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
