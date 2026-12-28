import { useMemo } from 'react'

// A finance-shaped backdrop: a drifting grid, plumb lines with a pulse
// travelling down them, one continuous price line and a run of candles.
// Everything is abstract on purpose. No numbers appear, so the page never
// shows a figure that is not real. One tile is drawn twice side by side and
// the pair slides by half its width, so the loop has no seam.
const W = 640
const H = 300
const STEP = 16

function walk(seed: number) {
  let s = seed
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  const pts: [number, number][] = []
  let y = 170
  for (let x = 0; x <= W; x += STEP) {
    pts.push([x, y])
    y += (rnd() - 0.47) * 44
    y = Math.max(52, Math.min(250, y))
  }
  pts[pts.length - 1][1] = pts[0][1] // close the loop
  const candles = pts.slice(0, -1).map(([x, y0], i) => {
    const y1 = pts[i + 1][1]
    const wick = 10 + rnd() * 22
    return { x, top: Math.min(y0, y1) - wick, bot: Math.max(y0, y1) + wick, o: y0, c: y1 }
  })
  const vol = pts.slice(0, -1).map(([x]) => ({ x, h: 8 + rnd() * 34 }))
  // A five-point moving average of the same walk, wrapped so it also loops.
  const n = pts.length - 1
  const ma = pts.map(([x], i) => {
    let t = 0
    for (let k = -2; k <= 2; k++) t += pts[(((i + k) % n) + n) % n][1]
    return [x, t / 5 - 26] as [number, number]
  })
  return { pts, candles, vol, ma }
}

function Tile({ pts, candles, vol, ma, id, light }: ReturnType<typeof walk> & { id: string; light?: boolean }) {
  const ink = light ? '#0C0C0C' : '#D7E2EA'
  const lineInk = light ? '#0C0C0C' : '#BBCCD7'
  const line = pts.map(([x, y]) => `${x},${y}`).join(' ')
  const area = `M0,${H} L${line.replace(/ /g, ' L')} L${W},${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full flex-none" style={{ width: `${W}px` }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7621B0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7621B0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {candles.filter((_, i) => i % 2 === 0).map((c, i) => (
        <g key={i}>
          <line x1={c.x} x2={c.x} y1={c.top} y2={c.bot} stroke={ink} strokeOpacity="0.22" strokeWidth="1" />
          <rect x={c.x - 4} y={Math.min(c.o, c.c)} width="8" height={Math.max(3, Math.abs(c.c - c.o))} fill={c.c < c.o ? lineInk : '#B600A8'} fillOpacity={c.c < c.o ? 0.18 : 0.3} />
        </g>
      ))}
      {vol.map((v, i) => (
        <rect key={`v${i}`} x={v.x + 3} y={H - v.h} width="10" height={v.h} fill={ink} fillOpacity={i % 5 === 0 ? 0.2 : 0.09} />
      ))}
      <path d={area} fill={`url(#${id})`} />
      <polyline points={ma.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#BE4C00" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
      <polyline points={line} fill="none" stroke={lineInk} strokeOpacity="0.55" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

// A vertical rule with a node on it and a light running down it, the way a
// value runs down a column.
function Plumb({ left, delay, node, light }: { left: string; delay: number; node: string; light?: boolean }) {
  const rgb = light ? '12,12,12' : '215,226,234'
  return (
    <div className="absolute top-0 bottom-0 w-px" style={{ left, background: `rgba(${rgb},0.09)` }}>
      <span className="absolute -left-[2px] w-[5px] h-[5px] rounded-full" style={{ top: node, background: '#BE4C00', opacity: 0.7 }} />
      <div className="fx-pulse absolute inset-0" style={{ animationDelay: `${delay}s` }}>
        <span className="absolute left-0 top-1/2 w-px h-24" style={{ background: `linear-gradient(180deg, transparent, rgba(${rgb},0.75), transparent)` }} />
      </div>
    </div>
  )
}

export default function Backdrop({ opacity = 0.3, seed = 20260927, chart = 'bottom', tone = 'dark', extras = 'edge' }: { opacity?: number; seed?: number; chart?: 'bottom' | 'top' | 'none'; tone?: 'dark' | 'light'; extras?: 'edge' | 'low' | 'none' }) {
  // Where the loose instruments sit: at the sheet's edges, or low in a pinned
  // screen, so none of them lands on a line of text.
  const pos = extras === 'low'
    ? { ring: 'right-[4%] bottom-[6%]', bars: 'left-[4%] bottom-[30%]', cells: 'left-[46%] bottom-[9%]', curve: 'left-[2%] top-[9%]' }
    : { ring: '-right-[34px] top-[14%]', bars: 'left-[1%] top-[52%]', cells: 'left-[1.5%] bottom-[9%]', curve: 'right-[6%] bottom-[5%]' }
  const light = tone === 'light'
  const data = useMemo(() => walk(seed), [seed])
  const mask = 'linear-gradient(180deg, transparent 0%, #000 16%, #000 76%, transparent 100%)'
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity, maskImage: mask, WebkitMaskImage: mask }}>
      <div className={`${light ? 'fx-grid-light' : 'fx-grid'} absolute inset-0`} />
      <Plumb left="12%" delay={0} node="28%" light={light} />
      <Plumb left="47%" delay={-3.5} node="64%" light={light} />
      <Plumb left="83%" delay={-6.2} node="41%" light={light} />
      {light && extras !== 'none' && (
        <>
          <svg className={`absolute ${pos.ring}`} width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="46" fill="none" stroke="#0C0C0C" strokeOpacity="0.18" strokeWidth="10" />
            <circle className="fx-spin" cx="60" cy="60" r="46" fill="none" stroke="#7621B0" strokeOpacity="0.55" strokeWidth="10" strokeDasharray="92 197" />
            <circle className="fx-spin" cx="60" cy="60" r="46" fill="none" stroke="#BE4C00" strokeOpacity="0.5" strokeWidth="10" strokeDasharray="40 249" style={{ animationDuration: '26s', animationDirection: 'reverse' }} />
          </svg>
          <div className={`absolute ${pos.bars} flex items-end gap-[6px] h-[90px]`}>
            {[0.5, 0.8, 0.35, 1, 0.65, 0.9, 0.45].map((h, i) => (
              <span key={i} className="fx-bar block w-[9px]" style={{ height: `${h * 100}%`, background: i === 3 ? '#BE4C00' : '#0C0C0C', opacity: i === 3 ? 0.55 : 0.22, animationDelay: `${-i * 0.7}s` }} />
            ))}
          </div>
          <div className={`absolute ${pos.cells} grid grid-cols-5 gap-[4px]`}>
            {Array.from({ length: 15 }, (_, i) => (
              <span key={i} className="fx-cell block w-[14px] h-[14px]" style={{ background: i === 7 ? '#BE4C00' : '#0C0C0C', animationDelay: `${-((i * 7) % 15) * 0.42}s` }} />
            ))}
          </div>
          <svg className={`absolute ${pos.curve}`} width="260" height="90" viewBox="0 0 260 90">
            <path className="fx-dash" d="M4,82 C50,40 110,22 256,10" fill="none" stroke="#0C0C0C" strokeOpacity="0.4" strokeWidth="1.25" />
            {[[4, 82], [48, 48], [104, 29], [176, 17], [256, 10]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#7621B0" fillOpacity="0.6" />)}
          </svg>
        </>
      )}
      {chart !== 'none' && (
        <div className={`fx-drift absolute left-0 flex h-[42%] min-h-[170px] ${chart === 'top' ? 'top-[6%]' : 'bottom-0'}`} style={{ width: `${W * 2}px` }}>
          <Tile {...data} id={`fx${seed}a`} light={light} />
          <Tile {...data} id={`fx${seed}b`} light={light} />
        </div>
      )}
    </div>
  )
}
