import { TAPE } from '../content'

// A ticker tape, with the one rule that matters: every figure on it is real
// and is sourced further down the page.
export default function Tape() {
  const row = (k: string) => (
    <div key={k} className="flex flex-none items-center">
      {TAPE.map(([label, value]) => (
        <span key={label + k} className="flex items-baseline gap-3 px-6 sm:px-8 whitespace-nowrap" style={{ borderRight: '1px solid rgba(215,226,234,0.12)' }}>
          <span className="font-light uppercase tracking-[0.18em]" style={{ color: '#D7E2EA', opacity: 0.5, fontSize: '0.62rem' }}>{label}</span>
          <span className="font-semibold tabular-nums" style={{ color: '#D7E2EA', fontSize: '0.85rem' }}>{value}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div aria-hidden="true" className="relative overflow-hidden py-3.5" style={{ background: '#0C0C0C', borderTop: '1px solid rgba(215,226,234,0.12)', borderBottom: '1px solid rgba(215,226,234,0.12)' }}>
      <div className="fx-tape flex w-max">{row('a')}{row('b')}</div>
    </div>
  )
}
