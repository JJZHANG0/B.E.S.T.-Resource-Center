import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react'
import {gsap} from 'gsap'
import {Cover, Finale} from './slides/Bookends'
import {Achievements} from './slides/Achievements'
import {Challenge} from './slides/Challenge'
import {Submission} from './slides/Submission'
import {Brand,Icon,type IconName} from './components/Icons'
import {DeckDialog,type Panel} from './components/DeckDialog'
import {slides,chapters,pad} from './data/slides'
import './styles/portrait-tablet.css'

const total = slides.length
function Slide({n}:{n:number}) {
  if(n===1) return <Cover/>
  if(n<=8) return <Challenge n={n}/>
  if(n<total-1) return <Submission n={n}/>
  if(n===total-1) return <Achievements/>
  return <Finale/>
}
function ToolButton({icon,label,click,disabled=false,active=false,extra=''}:{icon:IconName;label:string;click:()=>void;disabled?:boolean;active?:boolean;extra?:string}) {
  return <button className={'tool-button '+extra+(active?' active':'')} type="button" aria-label={label} title={label} onClick={click} disabled={disabled}><Icon name={icon}/></button>
}
function viewport() {
  const compact=window.innerWidth<=700
  const portraitTablet=!compact && window.innerWidth<=1024 && window.innerHeight>=window.innerWidth
  const scale=Math.min(window.innerWidth/1600,window.innerHeight/900)
  return {compact,portraitTablet,scale}
}
export default function ConradDeck({page:n, go}:{page:number;go:(page:number)=>void}) {
  const [size,resize] = useState(viewport)
  const tabletReading=size.portraitTablet && n>=14 && n<total
  const scrollable=size.compact || tabletReading
  const [panel,setPanel] = useState<Panel|null>(null)
  const [full,setFull] = useState(false)
  const [notice,setNotice] = useState('')
  const canvas=useRef<HTMLDivElement>(null)
  const current=slides[n-1], chapter=chapters[current.chapter], dark=n===1 || n===6 || n===total
  const exitAnimation=useRef<Animation|null>(null)
  const closePanel=useCallback(()=>{
    if(exitAnimation.current) return
    const dialog=document.querySelector<HTMLDialogElement>('.deck-dialog[open]')
    if(!dialog || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPanel(null)
      return
    }
    const animation=dialog.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(5px)'}],{duration:150,easing:'ease-in',fill:'forwards'})
    exitAnimation.current=animation
    animation.onfinish=()=>{ exitAnimation.current=null; setPanel(null) }
  },[])
  const toggle=useCallback((value:Panel)=>{
    if(exitAnimation.current) return
    if(panel===value) closePanel()
    else setPanel(value)
  },[panel,closePanel])
  const fullscreen=useCallback(async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen()
      else if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen()
      else setNotice('此浏览器未提供网页全屏，可横屏演示。')
    } catch {setNotice('浏览器限制了全屏，可使用浏览器菜单进入全屏。')}
  },[])
  useEffect(()=>{
    const change=()=>resize(viewport())
    const fs=()=>setFull(!!document.fullscreenElement)
    window.addEventListener('resize',change)
    document.addEventListener('fullscreenchange',fs)
    return ()=>{window.removeEventListener('resize',change); document.removeEventListener('fullscreenchange',fs)}
  },[])
  useEffect(()=>{if(notice){const t=setTimeout(()=>setNotice(''),4500);return()=>clearTimeout(t)}},[notice])
  useEffect(()=>{
    document.title=pad(n)+' · '+current.zh+' — STEMHUB'
  },[n,current.zh])
  useLayoutEffect(()=>{
    if(canvas.current) canvas.current.scrollTop=0
    const mm=gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const inner=canvas.current?.firstElementChild
      if(!inner) return
      gsap.fromTo(inner,{opacity:.2,y:7},{opacity:1,y:0,duration:.48,ease:'power2.out',clearProps:'transform,opacity'})
      if(n===1) {
        gsap.from('.cover-main h1 > span',{clipPath:'inset(0% 0% 100% 0%)',y:14,stagger:.10,duration:.8,ease:'power3.out',clearProps:'all'})
        gsap.from('.earth-figure',{scale:.965,opacity:.2,duration:1.2,ease:'power2.out',clearProps:'all'})
      }
    })
    return ()=>mm.revert()
  },[n])
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented) return
      const target=e.target as HTMLElement
      if(target.closest('input,textarea,select,[contenteditable="true"]')) return
      const k=e.key.toLowerCase()
      if(k==='escape'){if(panel){e.preventDefault();closePanel()} return}
      if(k==='o'||k==='n'){e.preventDefault();if(!e.repeat) toggle(k==='o'?'overview':'notes'); return}
      if(k==='f'){e.preventDefault();if(!e.repeat) void fullscreen();return}
      if(panel || (k===' ' && target.closest('button,a,summary,[role="button"]'))) return
      const next=k==='arrowright'||k===' '||k==='pagedown'?n+1:k==='arrowleft'||k==='pageup'?n-1:k==='home'?1:k==='end'?total:null
      if(next!==null){e.preventDefault();if(!e.repeat) go(next)}
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[n,panel,go,toggle,fullscreen,closePanel])
  const navState=useRef({n,panel,scrollable})
  navState.current={n,panel,scrollable}
  useEffect(()=>{
    let lastWheel=0, accumulated=0, used=false
    const wheel=(e:WheelEvent)=>{
      const state=navState.current
      if(state.panel||state.scrollable||e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)) return
      if(e.target instanceof Element && e.target.closest('input,textarea,select')) return
      const now=performance.now()
      if(now-lastWheel>190){accumulated=0;used=false}
      lastWheel=now
      e.preventDefault()
      accumulated+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1)
      if(!used&&Math.abs(accumulated)>=32){used=true;go(state.n+Math.sign(accumulated))}
    }
    let touch:{x:number;y:number}|null=null
    const start=(e:TouchEvent)=>{ touch=e.touches.length===1&&!navState.current.panel&&!(e.target as HTMLElement).closest('input,textarea,select,[role="slider"]')?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null }
    const end=(e:TouchEvent)=>{
      if(!touch || !e.changedTouches.length) return
      const dx=e.changedTouches[0].clientX-touch.x, dy=e.changedTouches[0].clientY-touch.y
      touch=null
      if(!navState.current.panel && Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6) go(navState.current.n-Math.sign(dx))
    }
    const cancel=()=>{touch=null}
    window.addEventListener('wheel',wheel,{passive:false})
    window.addEventListener('touchstart',start,{passive:true});window.addEventListener('touchend',end)
    window.addEventListener('touchcancel',cancel)
    return ()=>{window.removeEventListener('wheel',wheel);window.removeEventListener('touchstart',start);window.removeEventListener('touchend',end);window.removeEventListener('touchcancel',cancel)}
  },[go])
  const frameStyle=scrollable?undefined:{width:1600*size.scale,height:750*size.scale}
  const canvasStyle=scrollable?undefined:{width:1600,height:750,transform:'scale('+size.scale+')'}
  return <div className={'deck '+(dark?'immersive':'paper')+(tabletReading?' tablet-reading':'')} data-page={n}>
    <header className="masthead"><div className="masthead-left"><Brand/><i/><span>CONRAD CHALLENGE</span></div>
      <div className="deck-masthead-tools">
        <div className="chapter-indicator"><b/> <span>PART {pad(current.chapter+1)}</span><i>/</i><strong>{chapter.title}</strong></div>
        <a className="deck-home" href="#workbench" aria-label="返回项目资料工作台"><Icon name="grid"/>工作台</a>
      </div>
    </header>
    <main className="stage" aria-label={'第 '+n+' 页，'+current.zh}>
      <div className="stage-frame" style={frameStyle}><div ref={canvas} className="stage-canvas" style={canvasStyle} tabIndex={tabletReading ? 0 : undefined}><div key={n} className="page-content"><Slide n={n}/></div></div></div>
    </main>
    <footer className="console-bar">
      <div className="page-count" aria-live="polite"><b>{pad(n)}</b><span>/</span>{pad(total)}</div>
      <div className="progress-strips" aria-label={'演示进度 '+n+' / '+total}>{slides.map(s=><span key={s.n} className={(s.n<=n?'played ':'')+(s.n===n?'now':'')}/>)}</div>
      <div className="tool-set">
        <ToolButton icon="keyboard" label="快捷键" click={()=>toggle('keys')} extra="keys-tool"/>
        <ToolButton icon="note" label="演讲备注 (N)" click={()=>toggle('notes')}/>
        <ToolButton icon="grid" label="页面总览 (O)" click={()=>toggle('overview')}/>
        <ToolButton icon={full?'collapse':'full'} label={full?'退出全屏 (F)':'进入全屏 (F)'} click={fullscreen}/>
        <i className="tool-divider"/>
        <ToolButton icon="left" label="上一页 (←)" disabled={n===1} click={()=>go(n-1)} extra="prev-tool"/>
        <ToolButton icon="right" label="下一页 (→)" disabled={n===total} click={()=>go(n+1)} extra="next-tool"/>
      </div>
    </footer>
    {notice && <p className="notice" role="status">{notice}</p>}
    {panel && <DeckDialog panel={panel} n={n} go={go} close={closePanel}/>}
  </div>
}
