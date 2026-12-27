// The hand-off at the foot of a section: one line saying what comes next, and
// a link to it, so the page reads as a single run and not a set of panels.
export default function Bridge({ to, label, tone = 'dark' }: { to: string; label: string; tone?: 'dark' | 'light' }) {
  const c = tone === 'dark' ? '#D7E2EA' : '#0C0C0C'
  return (
    <a href={to} className="group mt-14 sm:mt-20 flex items-center gap-4 hover:opacity-100 transition-opacity duration-200" style={{ color: c, opacity: 0.6 }}>
      <span className="h-px flex-1" style={{ background: tone === 'dark' ? 'rgba(215,226,234,0.2)' : 'rgba(12,12,12,0.2)' }} />
      <span className="font-light uppercase tracking-[0.18em]" style={{ fontSize: '0.66rem' }}>Next: {label}</span>
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-1">↓</span>
    </a>
  )
}
