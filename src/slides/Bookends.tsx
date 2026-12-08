import { OrbitalEarth } from '../components/OrbitalEarth'

function StarField() {
  return <svg className="stars" viewBox="0 0 1600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {Array.from({length: 210}, (_,i) => {
      const noise = (k: number) => { const v = Math.sin((i + 7) * k) * 43758.5453; return v - Math.floor(v) }
      return <circle key={i} cx={noise(12.98)*1600} cy={noise(78.23)*750} r={.35+noise(18.73)*.95} fill="#c7dae8" opacity={.18+noise(92.21)*.54}/>
    })}
  </svg>
}
export function Cover() {
  return <article className="cover">
    <StarField/><OrbitalEarth/>
    <div className="cover-main">
      <div className="season"><i/>2026–2027 SEASON</div>
      <h1><span>CONRAD</span><span>CHALLENGE<span className="title-dot">.</span></span></h1>
      <div className="cover-cn"><h2>康莱德挑战</h2><p>国际青少年创新与创业孵化项目</p></div>
      <p className="cover-en">YOUTH INNOVATION &amp; ENTREPRENEURSHIP<br/>INCUBATION PROGRAM</p>
    </div>
    <div className="cover-motto"><span className="motto-line"/>INNOVATE FOR IMPACT. <strong>LAUNCH FOR FUTURE.</strong></div>
  </article>
}
export function Finale() {
  return <article className="finale" aria-labelledby="finale-title">
    <StarField/>
    <div className="finale-earth" aria-hidden="true"/>
    <svg className="finale-orbit" viewBox="0 0 1600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-70 708C294 699 869 522 1250 376S1570 233 1687 166"/>
      <circle className="finale-orbit-ring" cx="1250" cy="376" r="9"/>
      <circle className="finale-orbit-point" cx="1250" cy="376" r="3"/>
    </svg>
    <div className="finale-signoff">
      <h1 id="finale-title" lang="en">Thank you<span>.</span></h1>
      <p className="finale-thanks">感谢聆听</p>
    </div>
  </article>
}
