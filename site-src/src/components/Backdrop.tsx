import { useMemo } from 'react'

// A finance-shaped backdrop: a drifting grid, one continuous price line and a
// run of candles. Everything is abstract on purpose. No numbers appear, so the
// page never shows a figure that is not real. One tile is drawn twice side by
// side and the pair slides by half its width, so the loop has no seam.
const W = 640
const H = 300
const STEP = 16

function walk() {
  // Fixed seed, so the shape is the same on every render and every machine.
  let s = 20260927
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

function Tile({ pts, candles }: ReturnType<typeof walk>) {
  const line = pts.map(([x, y]) => `${x},${y}`).join(' ')
  const area = `M0,${H} L${line.replace(/ /g, ' L')} L${W},${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full flex-none" style={{ width: `${W}px` }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fxFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7621B0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7621B0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g>
        {candles.filter((_, i) => i % 2 === 0).map((c, i) => (
          <g key={i}>
            <line x1={c.x} x2={c.x} y1={c.top} y2={c.bot} stroke="#D7E2EA" strokeOpacity="0.22" strokeWidth="1" />
            <rect x={c.x - 4} y={Math.min(c.o, c.c)} width="8" height={Math.max(3, Math.abs(c.c - c.o))} fill={c.c < c.o ? '#BBCCD7' : '#B600A8'} fillOpacity={c.c < c.o ? 0.18 : 0.3} />
          </g>
        ))}
      </g>
      <path d={area} fill="url(#fxFill)" />
      <polyline points={line} fill="none" stroke="#BBCCD7" strokeOpacity="0.55" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export default function Backdrop({ opacity = 0.3 }: { opacity?: number }) {
  const data = useMemo(walk, [])
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ opacity, maskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 72%, transparent 100%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 72%, transparent 100%)' }}
    >
      <div className="fx-grid absolute inset-0" />
      <div className="fx-drift absolute left-0 bottom-0 flex h-[46%] min-h-[180px]" style={{ width: `${W * 2}px` }}>
        <Tile {...data} />
        <Tile {...data} />
      </div>
    </div>
  )
}
