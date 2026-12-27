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
  return { pts, candles }
}

function Tile({ pts, candles, id }: ReturnType<typeof walk> & { id: string }) {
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
          <line x1={c.x} x2={c.x} y1={c.top} y2={c.bot} stroke="#D7E2EA" strokeOpacity="0.22" strokeWidth="1" />
          <rect x={c.x - 4} y={Math.min(c.o, c.c)} width="8" height={Math.max(3, Math.abs(c.c - c.o))} fill={c.c < c.o ? '#BBCCD7' : '#B600A8'} fillOpacity={c.c < c.o ? 0.18 : 0.3} />
        </g>
      ))}
      <path d={area} fill={`url(#${id})`} />
      <polyline points={line} fill="none" stroke="#BBCCD7" strokeOpacity="0.55" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

// A vertical rule with a node on it and a light running down it, the way a
// value runs down a column.
function Plumb({ left, delay, node }: { left: string; delay: number; node: string }) {
  return (
    <div className="absolute top-0 bottom-0 w-px" style={{ left, background: 'rgba(215,226,234,0.09)' }}>
      <span className="absolute -left-[2px] w-[5px] h-[5px] rounded-full" style={{ top: node, background: '#BE4C00', opacity: 0.7 }} />
      <div className="fx-pulse absolute inset-0" style={{ animationDelay: `${delay}s` }}>
        <span className="absolute left-0 top-1/2 w-px h-24" style={{ background: 'linear-gradient(180deg, transparent, rgba(215,226,234,0.75), transparent)' }} />
      </div>
    </div>
  )
}

export default function Backdrop({ opacity = 0.3, seed = 20260927, chart = 'bottom' }: { opacity?: number; seed?: number; chart?: 'bottom' | 'top' | 'none' }) {
  const data = useMemo(() => walk(seed), [seed])
  const mask = 'linear-gradient(180deg, transparent 0%, #000 16%, #000 76%, transparent 100%)'
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity, maskImage: mask, WebkitMaskImage: mask }}>
      <div className="fx-grid absolute inset-0" />
      <Plumb left="12%" delay={0} node="28%" />
      <Plumb left="47%" delay={-3.5} node="64%" />
      <Plumb left="83%" delay={-6.2} node="41%" />
      {chart !== 'none' && (
        <div className={`fx-drift absolute left-0 flex h-[42%] min-h-[170px] ${chart === 'top' ? 'top-[6%]' : 'bottom-0'}`} style={{ width: `${W * 2}px` }}>
          <Tile {...data} id={`fx${seed}a`} />
          <Tile {...data} id={`fx${seed}b`} />
        </div>
      )}
    </div>
  )
}
