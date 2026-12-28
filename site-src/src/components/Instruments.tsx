// Three framed instruments, one for each thing the page says I do: a dial, a
// set of bars that breathe, and a sheet whose cells fill in. They are
// drawings, not readouts: none of them carries a number.
const ORDER = [5, 0, 10, 15, 6, 3, 9, 12, 1, 14, 7, 11, 2, 13, 4, 8]

export default function Instrument({ kind }: { kind: number }) {
  return (
    <div aria-hidden="true" className="w-[76px] h-[76px] border flex items-center justify-center" style={{ borderColor: 'rgba(215,226,234,0.4)', background: 'rgba(12,12,12,0.72)' }}>
      {kind === 0 && (
        <svg width="48" height="48" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="20" fill="none" stroke="#D7E2EA" strokeOpacity="0.25" strokeWidth="1" />
          <circle className="fx-spin" cx="28" cy="28" r="20" fill="none" stroke="#B600A8" strokeWidth="2" strokeDasharray="38 88" strokeLinecap="round" />
          <circle cx="28" cy="28" r="2" fill="#D7E2EA" />
        </svg>
      )}
      {kind === 1 && (
        <div className="flex items-end gap-[4px] h-[44px]">
          {[0.9, 0.55, 1, 0.7, 0.4].map((h, i) => (
            <span key={i} className="fx-bar block w-[6px]" style={{ height: `${h * 100}%`, background: i === 2 ? '#BE4C00' : 'rgba(215,226,234,0.65)', animationDelay: `${-i * 0.9}s` }} />
          ))}
        </div>
      )}
      {kind === 2 && (
        <div className="grid grid-cols-4 gap-[3px]">
          {ORDER.map((o, i) => (
            <span key={i} className="fx-cell block w-[10px] h-[10px]" style={{ background: i === 6 ? '#BE4C00' : '#D7E2EA', animationDelay: `${-o * 0.4}s` }} />
          ))}
        </div>
      )}
    </div>
  )
}
