"use client"

export default function LatticePanel() {
  const nodes: [number, number][] = [
    [120,140],[240,90],[370,190],[510,140],[660,95],[720,240],
    [160,295],[310,340],[460,295],[615,340],[760,295],
    [110,445],[265,490],[415,445],[560,490],[710,445],
    [215,545],[415,575],[615,545],
  ]
  const edges: [[number,number],[number,number]][] = [
    [[120,140],[240,90]],[[240,90],[370,190]],[[370,190],[510,140]],
    [[510,140],[660,95]],[[660,95],[720,240]],[[720,240],[615,340]],
    [[120,140],[160,295]],[[240,90],[160,295]],[[370,190],[310,340]],
    [[510,140],[460,295]],[[660,95],[615,340]],[[720,240],[760,295]],
    [[160,295],[310,340]],[[310,340],[460,295]],[[460,295],[615,340]],
    [[160,295],[110,445]],[[310,340],[265,490]],[[460,295],[415,445]],
    [[615,340],[560,490]],[[760,295],[710,445]],
    [[110,445],[265,490]],[[265,490],[415,445]],[[415,445],[560,490]],
    [[560,490],[710,445]],[[265,490],[215,545]],[[415,445],[415,575]],
    [[560,490],[615,545]],
  ]
  return (
    <div className="w-full h-full bg-[#0f1f2a] flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 880 640" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {[...Array(13)].map((_,i) => (
          <line key={`h${i}`} x1="0" y1={i*54} x2="880" y2={i*54} stroke="#355663" strokeWidth="0.5"/>
        ))}
        {[...Array(17)].map((_,i) => (
          <line key={`v${i}`} x1={i*54} y1="0" x2={i*54} y2="640" stroke="#355663" strokeWidth="0.5"/>
        ))}
        {edges.map(([[x1,y1],[x2,y2]],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e6ce7e" strokeWidth="0.6" strokeOpacity="0.2"/>
        ))}
        <polyline points="120,140 370,190 460,295 415,445 415,575"
          fill="none" stroke="#e6ce7e" strokeWidth="1.5" strokeOpacity="0.55"/>
        {nodes.map(([x,y],i) => (
          <g key={i} filter="url(#glow)">
            <circle cx={x} cy={y} r="10" fill="none" stroke="#e6ce7e" strokeWidth="0.4" strokeOpacity="0.25"/>
            <circle cx={x} cy={y} r="3" fill="#e6ce7e" fillOpacity="0.85"/>
          </g>
        ))}
        <text x="430" y="210" fontFamily="var(--font-montserrat), Montserrat, sans-serif" fontSize="10" fill="#e6ce7e" fillOpacity="0.45">SHA3-256: a8f2c1d4...</text>
        <text x="385" y="318" fontFamily="var(--font-montserrat), Montserrat, sans-serif" fontSize="10" fill="#e6ce7e" fillOpacity="0.45">VERIFIED: 14,847</text>
        <text x="340" y="468" fontFamily="var(--font-montserrat), Montserrat, sans-serif" fontSize="10" fill="#e6ce7e" fillOpacity="0.35">ANCHOR: 1095d</text>
      </svg>
    </div>
  )
}
