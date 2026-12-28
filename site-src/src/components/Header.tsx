import { useEffect, useState } from 'react'
import { NAV } from '../content'

// A long page needs a fixed handle. The bar stays out of the way over the hero
// and only takes on a ground once you have scrolled past it.
export default function Header() {
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [here, setHere] = useState('')

  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      setSolid(window.scrollY > window.innerHeight * 0.75)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ transition: 'background 300ms ease, backdrop-filter 300ms ease', background: solid ? 'rgba(12,12,12,0.82)' : 'transparent', backdropFilter: solid ? 'saturate(140%) blur(12px)' : 'none' }}>
      <div className="flex items-center justify-between gap-6 px-6 md:px-10 lg:px-14 h-14 md:h-16 max-w-[1400px] mx-auto">
        <a href="#top" className="flex items-center gap-3 text-[#D7E2EA] font-semibold uppercase tracking-[0.2em] text-[0.7rem] md:text-xs hover:opacity-70 transition-opacity duration-200">
          <img src="photos/id-sm.jpg" alt="" width={28} height={28} className="w-7 h-7 rounded-full object-cover" style={{ opacity: solid ? 1 : 0, transition: 'opacity 300ms ease' }} />
          Neil Sangwaiya
        </a>
        <nav aria-label="Sections" className="hidden md:flex items-center gap-5 lg:gap-8">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} aria-current={here === n.href ? 'true' : undefined} className="text-[#D7E2EA] font-light uppercase tracking-[0.14em] text-[0.68rem] md:text-xs hover:opacity-100 transition-opacity duration-200" style={{ opacity: here === n.href ? 1 : 0.6, borderBottom: here === n.href ? '1px solid #BE4C00' : '1px solid transparent', paddingBottom: 3 }}>
              {n.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className="md:hidden text-[#D7E2EA] uppercase tracking-[0.14em] text-[0.68rem] font-light">
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Sections" className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: 'rgba(12,12,12,0.95)' }}>
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="text-[#D7E2EA] font-light uppercase tracking-[0.14em] text-sm py-1">
              {n.label}
            </a>
          ))}
        </nav>
      )}
      <div aria-hidden="true" style={{ height: 2, background: 'linear-gradient(90deg,#B600A8,#7621B0,#BE4C00)', transform: `scaleX(${progress})`, transformOrigin: '0 50%', opacity: solid ? 1 : 0, transition: 'opacity 300ms ease' }} />
    </header>
  )
}
