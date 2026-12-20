import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react'
import {Icon} from '../components/Icons'
import {TCGallery} from './TCGallery'
import {Competition} from './Competition'
import {Submissions} from './Submissions'
import {Program} from './Program'
import {tcHref, tcTitles} from './shared'
import './tc.css'

const number = (n:number) => String(n).padStart(2,'0')
function move(page:number) { location.hash = tcHref(page) }

const reviewLinks = [
  {page:3, title:'项目价值', text:'跨学科知识、科研能力、团队协作与成长经历'},
  {page:4, title:'适合哪些学生', text:'G10–G11、夏校申请及考试时间规划'},
  {page:11, title:'课程时间与形式', text:'两期开班，28 小时指导，约 1 个月核心实践'},
  {page:14, title:'课题与专业匹配', text:'结合专业兴趣和用户需求，了解四个课题方向'},
  {page:10, title:'导师与学生实践', text:'学生主导、导师指导与全过程记录'},
  {page:13, title:'成果与留学衔接', text:'技术作品、竞赛材料与个人升学申请素材档案'},
]

function Closing() {
  return <section className="tc-close">
    <div className="tc-closing-copy">
      <h1>感谢聆听</h1>
      <h2>跨学科创新小组科研 × 国际竞赛衔接 × 升学申请素材</h2>
      <p>从学生需求出发，快速回顾项目规划的六个关键问题。</p>
      <nav className="tc-review" aria-label="重点回顾">
        {reviewLinks.map(({page,title,text},i)=><a href={tcHref(page)} key={page}>
          <span>{number(i+1)}</span><strong>{title}</strong><i aria-hidden="true">↩</i>
          <small>{text}</small>
        </a>)}
      </nav>
    </div>
    <TCGallery ids={['summit-pitch']} label="Technovation 赛事现场" className="tc-closing-photo"/>
  </section>
}

const ringPoster = './assets/tc/glass-ring.webp'

function GlassRing() {
  const video = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const [failed, setFailed] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const description = '粉紫色玻璃环斜立在水面上，金色和粉色的光沿环身折射'

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  function toggle() {
    const ring = video.current
    if (!ring) return
    if (ring.paused) void ring.play().catch(() => setPaused(true))
    else ring.pause()
  }

  const label = paused ? '播放玻璃环动画' : '暂停玻璃环动画'
  return <div className="tc-cover-art">
    {reduceMotion || failed ? <img src={ringPoster} alt={description}/> : <>
      <video ref={video} autoPlay loop muted playsInline poster={ringPoster}
        src="./assets/tc/glass-ring.mp4" aria-label={description}
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={() => setFailed(true)}/>
      <button type="button" onClick={toggle} aria-label={label} title={label}>
        <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M5 3 17 10 5 17Z' : 'M5 3H8V17H5ZM12 3H15V17H12Z'}/>
        </svg>
      </button>
    </>}
  </div>
}

function Cover() {
  return <section className="tc-cover">
    <GlassRing/>
    <div className="tc-cover-type"><p className="tc-cover-season"><i/>2026 — 2027</p>
      <h1>Technovation<br/><em>Challenge</em></h1>
      <h2>全球青少年科技创新挑战赛</h2>
      <p className="tc-cover-sub">从社区调研到可运行的数字作品</p>
    </div>
    <span className="tc-cover-foot">STEMHUB <b>/</b> 项目培训手册</span>
  </section>
}

function viewport() {
  const small = innerWidth <= 700 || (innerWidth <= 1024 && innerHeight >= innerWidth)
  const scale = Math.min(innerWidth/1440,innerHeight/810)
  return {small,scale}
}
export function TCDeck({page}:{page:number}) {
  const [{small,scale},setViewport]=useState(viewport)
  const [index,setIndex]=useState(false)
  const [isFull,setIsFull]=useState(false)
  const [notice,setNotice]=useState('')
  const dialog=useRef<HTMLDialogElement>(null)
  const scroll=useRef<HTMLDivElement>(null)
  const swipe=useRef<{x:number;y:number}|null>(null)
  const total=tcTitles.length
  const full=useCallback(async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen()
      else if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen()
      else setNotice('请使用浏览器的全屏功能。')
    } catch {setNotice('请使用浏览器的全屏功能。')}
  },[])
  useEffect(()=>{
    const resize=()=>setViewport(viewport())
    const fs=()=>setIsFull(!!document.fullscreenElement)
    window.addEventListener('resize',resize);document.addEventListener('fullscreenchange',fs)
    return ()=>{window.removeEventListener('resize',resize);document.removeEventListener('fullscreenchange',fs)}
  },[])
  useEffect(()=>{document.title=tcTitles[page-1]+' · Technovation Challenge';scroll.current?.scrollTo(0,0); setIndex(false)},[page])
  useEffect(()=>{if(index) dialog.current?.showModal();else dialog.current?.close()},[index])
  useEffect(()=>{if(notice){const id=setTimeout(()=>setNotice(''),3000);return()=>clearTimeout(id)}},[notice])
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(document.querySelector('.tc-lightbox[open]')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||(e.target as HTMLElement)?.closest('input,textarea,select,[contenteditable="true"]'))return
      const k=e.key.toLowerCase()
      if(k==='o'){e.preventDefault();if(!e.repeat)setIndex(v=>!v);return}
      if(index)return
      if(k==='f'){e.preventDefault();if(!e.repeat)void full();return}
      if(k===' '&&(e.target as HTMLElement)?.closest('button,a,summary'))return
      const next=k==='arrowright'||k==='pagedown'||k===' '?page+1:k==='arrowleft'||k==='pageup'?page-1:k==='home'?1:k==='end'?total:null
      if(next!==null){e.preventDefault();if(!e.repeat)move(next)}
    }
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)
  },[page,index,total,full])
  useLayoutEffect(()=>{
    const section=scroll.current?.querySelector('.tc-page-content > section')
    if(!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements=Array.from(section.children).flatMap(item=>item.matches('.tc-heading, .tc-cover-type')?Array.from(item.children):[item])
    const animations=elements.filter(el=>!el.matches('.tc-cover-art')).map((el,i)=>el.animate(
      [{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],
      {duration:470,delay:Math.min(i*70,420),fill:'backwards',easing:'cubic-bezier(.18,.76,.25,1)'}))
    return ()=>animations.forEach(a=>a.cancel())
  },[page])
  return <main className={'tc-app'+(small?' tc-compact':'')} aria-label="TC 项目培训演示">
    <div className="tc-frame" style={small?undefined:{width:1440*scale,height:810*scale}}>
      <div className="tc-board" style={small?undefined:{transform:'scale('+scale+')'}}>
        <header className="tc-mast">
          {page === 1 ? <div className="tc-cover-brand">
            <img className="tc-cover-logo" src="./assets/tc/technovation-challenge.png" alt="Technovation Challenge" width="546" height="182"/>
            <i/><strong>STEMHUB</strong>
          </div> : <div><b className="tc-mark">TC</b><strong>STEMHUB</strong><i/><span>Technovation Challenge</span></div>}
          <a href="#workbench"><Icon name="grid"/>工作台</a></header>
        <div className="tc-content" ref={scroll} data-tc-page={page}
          onTouchStart={e=>{
            const touch=e.touches[0]
            swipe.current=e.touches.length===1 && !(e.target as Element).closest('button,a,input,select')
              ? {x:touch.clientX,y:touch.clientY}:null
          }}
          onTouchCancel={()=>{swipe.current=null}}
          onTouchEnd={e=>{
            const start=swipe.current
            swipe.current=null
            if(!start || !e.changedTouches.length) return
            const dx=e.changedTouches[0].clientX-start.x, dy=e.changedTouches[0].clientY-start.y
            if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.8) move(page-Math.sign(dx))
          }}>
          <div key={page} className="tc-page-content">{page===1?<Cover/>:page===total?<Closing/>:page<=5?<Competition page={page}/>:page<=9?<Submissions page={page}/>:<Program page={page}/>}</div>
        </div>
        <footer className="tc-footer">
          <span className="tc-count"><b>{number(page)}</b> / {number(total)}</span><div className="tc-progress" aria-hidden="true"><i style={{width:page/total*100+'%'}}/></div>
          <a className="tc-download" href="./assets/tc/Technovation-2026-2027.pptx" download>下载 PPT</a>
          <button title="页面目录 (O)" aria-label="页面目录" onClick={()=>setIndex(true)}><Icon name="grid"/></button>
          <button title="全屏 (F)" aria-label={isFull?'退出全屏':'全屏演示'} onClick={()=>void full()}><Icon name={isFull?'collapse':'full'}/></button>
          <button aria-label="上一页" disabled={page===1} onClick={()=>move(page-1)}><Icon name="left"/></button>
          <button aria-label="下一页" disabled={page===total} onClick={()=>move(page+1)}><Icon name="right"/></button>
        </footer>
      </div>
    </div>
    <dialog ref={dialog} className="tc-index" aria-labelledby="tc-index-title" onClose={()=>setIndex(false)} onClick={e=>{if(e.target===dialog.current)setIndex(false)}}>
      <div className="tc-index-body"><header><h2 id="tc-index-title">演示目录</h2><button aria-label="关闭目录" onClick={()=>setIndex(false)}><Icon name="close"/></button></header>
        <nav>{tcTitles.map((title,i)=><a key={title} href={tcHref(i+1)} aria-current={page===i+1?'page':undefined} onClick={()=>setIndex(false)}><b>{number(i+1)}</b>{title}</a>)}</nav>
      </div>
    </dialog>
    {notice&&<p className="tc-notice" role="status">{notice}</p>}
  </main>
}
