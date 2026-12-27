import { WHAT_I_DO } from '../content'

// Three framed instruments wired together, one for each thing the page says I
// do. A sheet whose cells fill in, a set of bars that breathe, and a dial.
// They are drawings, not readouts: none of them carries a number.
function Frame({ label, style, children }: { label: string; style: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className="absolute" style={style}>
      <div className="w-[92px] h-[92px] border flex items-center justify-center" style={{ borderColor: 'rgba(215,226,234,0.4)', background: 'rgba(12,12,12,0.72)' }}>
        {children}
      </div>
      <p className="mt-2 font-light uppercase tracking-[0.2em]" style={{ color: '#D7E2EA', opacity: 0.55, fontSize: '0.58rem' }}>[ {label} ]</p>
    </div>
  )
}

const ORDER = [5, 0, 10, 15, 6, 3, 9, 12, 1, 14, 7, 11, 2, 13, 4, 8]

export default function Instruments() {
  return (
    <div aria-hidden="true" className="hidden lg:block absolute right-[5%] top-[16%] w-[36%] h-[54%] pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path className="fx-dash" d="M20,16 L72,42 L32,76" fill="none" stroke="#D7E2EA" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M72,42 L100,42" fill="none" stroke="#D7E2EA" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M20,16 L20,0" fill="none" stroke="#D7E2EA" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      <Frame label={WHAT_I_DO[0].k} style={{ left: 'calc(20% - 46px)', top: 'calc(16% - 46px)' }}>
        <svg width="56" height="56" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="20" fill="none" stroke="#D7E2EA" strokeOpacity="0.25" strokeWidth="1" />
          <circle className="fx-spin" cx="28" cy="28" r="20" fill="none" stroke="#B600A8" strokeWidth="2" strokeDasharray="38 88" strokeLinecap="round" />
          <circle cx="28" cy="28" r="2" fill="#D7E2EA" />
        </svg>
      </Frame>

      <Frame label={WHAT_I_DO[1].k} style={{ left: 'calc(72% - 46px)', top: 'calc(42% - 46px)' }}>
        <div className="flex items-end gap-[5px] h-[52px]">
          {[0.9, 0.55, 1, 0.7, 0.4].map((h, i) => (
            <span key={i} className="fx-bar block w-[7px]" style={{ height: `${h * 100}%`, background: i === 2 ? '#BE4C00' : 'rgba(215,226,234,0.65)', animationDelay: `${-i * 0.9}s` }} />
          ))}
        </div>
      </Frame>

      <Frame label={WHAT_I_DO[2].k} style={{ left: 'calc(32% - 46px)', top: 'calc(76% - 46px)' }}>
        <div className="grid grid-cols-4 gap-[3px]">
          {ORDER.map((o, i) => (
            <span key={i} className="fx-cell block w-[12px] h-[12px]" style={{ background: i === 6 ? '#BE4C00' : '#D7E2EA', animationDelay: `${-o * 0.4}s` }} />
          ))}
        </div>
      </Frame>
    </div>
  )
}
