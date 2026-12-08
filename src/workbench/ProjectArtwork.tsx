import type { ReactNode } from 'react'

/* The translucent plates share an axonometric projection so their edges line up. */
export function LibraryIllustration() {
  const plate = 'M0 8 Q0 0 8 0 H58 L68 -9 H128 L138 0 H243 Q250 0 250 7 V160 Q250 166 243 166 H7 Q0 166 0 159Z'
  return <svg className="wb-library-art" viewBox="0 0 620 300" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="wb-plate" x1="0" y1="0" x2="230" y2="160" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6dacc5" stopOpacity=".61"/><stop offset=".46" stopColor="#326986" stopOpacity=".86"/><stop offset="1" stopColor="#152f4a" stopOpacity=".98"/>
      </linearGradient>
      <linearGradient id="wb-sheet" x1="56" y1="-6" x2="184" y2="175" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a9d9e2"/><stop offset=".48" stopColor="#63a1b7"/><stop offset="1" stopColor="#346c88"/>
      </linearGradient>
      <pattern id="wb-plate-grid" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M18 0H0V18" stroke="#e6f4ec" strokeOpacity=".34" strokeWidth=".7"/>
      </pattern>
    </defs>
    <g stroke="#719eae" strokeWidth=".7" opacity=".43">
      <path d="M-15 160 332 271 640 103M9 201 338 23 621 112M58 52 539 206M138 282 621 22" strokeDasharray="3 6"/>
      <path d="M10 256 444 21M141 24 599 170"/>
    </g>
    <g fill="#e49b68"><circle cx="89" cy="67.5" r="2.5"/><circle cx="552" cy="155" r="2.5"/></g>
    {[72,48,24,0].map((offset,i) => <g key={offset} transform={'matrix(1.07 .342 -.81 .439 283 '+(36+offset)+')'}>
      <path d={plate} transform="translate(0 4)" fill="#102c43" stroke="#7cabbc" strokeWidth="1.1"/>
      <path d={plate} fill={i===3?'url(#wb-sheet)':'url(#wb-plate)'} stroke={i===3?'#d6eae7':'#89bfcc'} strokeWidth="1.5"/>
      <path d="M8 160H244" stroke="#cce2e4" opacity=".6"/>
      {i===3 && <>
        <rect x="14" y="14" width="222" height="134" rx="2" fill="url(#wb-plate-grid)" stroke="#d0e6e6" strokeOpacity=".65"/>
        <g transform="translate(133 77) rotate(-10)" stroke="#1d4c65" strokeWidth="1.25">
          {[0,1,2,3,4,5,6,7].map(n=><path key={n} transform={'scale('+(1-n*.105)+')'} d="M-69-23C-62-46-32-52-9-42S21-43 39-35 75-13 69 7 44 20 33 38 6 51-12 40-47 42-62 21-79-2-69-23Z"/>)}
        </g>
        <g stroke="#e5f3ec" strokeWidth="1.5"><path d="M22 29V21H31M218 141H228V131"/><path d="M25 121h30m-30 5h17"/></g>
        <circle cx="136" cy="77" r="5.3" fill="#ffa976" stroke="#354e5c" strokeWidth="1.6"/>
      </>}
    </g>)}
  </svg>
}

function Column({x,y,height}:{x:number;y:number;height:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path d={'M0 '+(-height)+'l13-7 13 7-13 7Z'} fill="currentColor" fillOpacity=".23"/>
    <path d={'M0 '+(-height)+'v'+height+'l13 7 13-7v-'+height+'m-13 7V7'}/>
  </g>
}

const motifs: Record<string,ReactNode> = {
  conrad: <g transform="rotate(-23 96 62)">
    <circle cx="96" cy="62" r="34" fill="currentColor" fillOpacity=".1"/><ellipse cx="96" cy="62" rx="14" ry="34"/>
    <ellipse cx="96" cy="62" rx="34" ry="11"/><path d="M64 51q32-13 64 0m-64 23q32 11 64 0" strokeOpacity=".45"/>
    <ellipse cx="96" cy="62" rx="62" ry="15"/><circle cx="153" cy="56" r="4.5" fill="currentColor" stroke="none"/>
  </g>,
  bpa: <><Column x={44} y={80} height={25}/><Column x={77} y={66} height={34}/><Column x={110} y={53} height={45}/><path d="m34 98 119-49" opacity=".45"/></>,
  bpc: <g transform="rotate(-14 95 60)">
    {[16,8,0].map(offset=><g key={offset} transform={'translate(0 '+offset+')'}><path d="m44 38 64-16 37 28-64 19Z" fill="#dcdff1"/><path d="m44 38 1 4 36 30 64-18v-4"/></g>)}
    <path d="m69 36 29-7m-21 13 39-10m-32 15 24-6"/>
  </g>,
  dc: <g transform="rotate(-9 96 58)"><path d="m44 41 22-19h53l25 19-49 54Z" fill="currentColor" fillOpacity=".07"/><path d="M44 41h100m-77-19 3 19 25 54 23-54 1-19M70 41l22-19 26 19"/></g>,
  ctb: <><path d="m40 64 24-29 35 17 30-31 20 44-32 29-18-42-19 36-40-24m24-29 16 53m19-36 50 13-32 29-37-6"/>{[[40,64],[64,35],[99,52],[129,21],[149,65],[117,94],[80,88]].map(([x,y])=><circle key={x} cx={x} cy={y} r={x===99?6:3.5} fill="currentColor"/>)}</>,
  ihosa: <><path d="M35 61h125" opacity=".42"/>{[18,34,52,30,68,44,24,48,31,15].map((h,i)=><path key={i} d={'M'+(49+i*10)+' '+(61-h/2)+'v'+h} strokeWidth={i===4?5.5:3.3} strokeLinecap="round"/>)}</>,
  tc: <g transform="rotate(-16 95 58)"><rect x="65" y="32" width="60" height="60" rx="5" fill="currentColor" fillOpacity=".08"/><rect x="75" y="42" width="40" height="40" rx="2"/>
    {[44,55,66,77].map((v,i)=><g key={v}><path d={'M65 '+v+'H'+(52-i*2)+'m73 0h15'}/><path d={'M'+(77+i*11)+' 32V18m0 74v13'}/></g>)}
    <path d="M83 69V54h13v13h11"/></g>,
  prime: <><path d="M42 88h111M50 96V40m6 48 72-58 17 20-48 38ZM86 80l40-33 5 7-31 26Z"/><circle cx="81" cy="55" r="23" fill="currentColor" fillOpacity=".06"/><path d="M48 55h68M81 24v59" strokeDasharray="4 4"/></>,
  maker: <>{[[56,43],[88,61],[120,43]].map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}><path d="m0 0 16-9 16 9-16 9Z" fill="currentColor" fillOpacity=".18"/><path d="M0 0v18l16 9 16-9V0m-16 9v18"/></g>)}<path d="m71 32 32-18 33 19m-33-19v18" strokeDasharray="3 4"/></>,
}

export function ProjectArtwork({id}:{id:string}) {
  return <svg className="wb-motif" viewBox="0 0 180 118" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {motifs[id] ?? motifs.bpc}
  </svg>
}
