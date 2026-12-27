import { useEffect, useState } from 'react'
import { NAV } from '../content'

// A long page needs a fixed handle. The bar stays out of the way over the hero
// and only takes on a ground once you have scrolled past it.
export default function Header() {
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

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
        <a href="#top" className="text-[#D7E2EA] font-semibold uppercase tracking-[0.2em] text-[0.7rem] md:text-xs hover:opacity-70 transition-opacity duration-200">
          Neil Sangwaiya
        </a>
        <nav aria-label="Sections" className="hidden sm:flex items-center gap-6 md:gap-9">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="text-[#D7E2EA] font-light uppercase tracking-[0.14em] text-[0.68rem] md:text-xs opacity-70 hover:opacity-100 transition-opacity duration-200">
              {n.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className="sm:hidden text-[#D7E2EA] uppercase tracking-[0.14em] text-[0.68rem] font-light">
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Sections" className="sm:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: 'rgba(12,12,12,0.95)' }}>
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
