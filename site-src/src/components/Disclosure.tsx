import { useId, useState, type ReactNode } from 'react'

// Long lists sit behind a count so the page can be read in one pass and still
// hold everything. Open state is real DOM either way, so nothing hides from
// search engines or from find-in-page after it is expanded.
export default function Disclosure({ title, count, tone = 'dark', children }: { title: string; count?: string; tone?: 'dark' | 'light'; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ink = tone === 'dark' ? '#D7E2EA' : '#0C0C0C'
  const rule = tone === 'dark' ? 'rgba(215,226,234,0.16)' : 'rgba(12,12,12,0.16)'
  return (
    <div style={{ borderTop: `1px solid ${rule}` }}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="w-full flex items-baseline justify-between gap-6 py-5 sm:py-6 text-left group"
        >
          <span className="font-medium uppercase tracking-wide" style={{ color: ink, fontSize: 'clamp(0.95rem, 1.6vw, 1.45rem)' }}>
            {title}
          </span>
          <span className="flex items-baseline gap-4 flex-none">
            {count && (
              <span className="font-light uppercase tracking-widest" style={{ color: ink, opacity: 0.55, fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)' }}>{count}</span>
            )}
            <span aria-hidden="true" className="font-light" style={{ color: ink, opacity: 0.7, fontSize: '1.1rem', transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 250ms ease', display: 'inline-block', lineHeight: 1 }}>+</span>
          </span>
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-7 sm:pb-9">
        {children}
      </div>
    </div>
  )
}
