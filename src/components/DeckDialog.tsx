import {useEffect,useRef} from 'react'
import {chapters, slides, pad} from '../data/slides'
import {Icon} from './Icons'

export type Panel = 'overview' | 'notes' | 'keys'
const shortcuts = [
  ['→ / Space / PageDown','下一页'],['← / PageUp','上一页'],['Home / End','首页 / 结束页'],
  ['F','切换全屏'],['O','页面总览'],['N','演讲备注'],['Esc','关闭面板或退出全屏']
]
type Props = { panel: Panel; n: number; go: (page:number)=>void; close: ()=>void }
export function DeckDialog({panel,n,go,close}:Props) {
  const ref=useRef<HTMLDialogElement>(null)
  const item=slides[n-1]
  useEffect(()=>{
    const el=ref.current
    if(!el) return
    el.showModal()
    if(panel==='overview') el.querySelector<HTMLElement>('[aria-current="page"]')?.focus()
    return ()=>el.close()
  },[panel])
  return <dialog className={'deck-dialog '+panel} ref={ref} onCancel={e=>{e.preventDefault(); close()}} aria-labelledby="panel-title" onClick={e=>{if(e.target===ref.current) close()}}>
    <section className="dialog-inner">
      <header><div><span className="utility-eyebrow">{panel==='overview'?'PRESENTATION INDEX':panel==='notes'?'PRESENTER NOTES':'PRESENTATION CONTROLS'}</span>
        <h2 id="panel-title">{panel==='overview'?'页面总览':panel==='notes'?'演讲备注':'演示操作'}</h2></div>
        <button className="dialog-close" autoFocus aria-label="关闭面板" onClick={close}><Icon name="close"/></button>
      </header>
      {panel==='overview' && <div className="overview-scroll">{chapters.map((c,i)=><section className="overview-chapter" key={c.start}><h3><em>{pad(i+1)}</em> {c.zh}<span>{c.title}</span></h3><div className="overview-grid">
        {slides.filter(s=>s.chapter===i).map(s=><button key={s.n} aria-label={'第 '+s.n+' 页 '+s.zh} aria-current={s.n===n?'page':undefined} onClick={()=>{go(s.n);close()}}>
          <div className="preview-image"><img loading="lazy" alt="" src={'./assets/previews/'+pad(s.n)+'.webp'}/></div>
          <span className="preview-meta"><small>{pad(s.n)}</small>{s.zh}</span>
        </button>)}</div></section>)}</div>}
      {panel==='notes' && <div className="notes-body" aria-live="polite"><span>{pad(n)} / {pad(slides.length)}　·　{chapters[item.chapter].zh}</span><h3>{item.zh}</h3><p>{item.note}</p><div className="note-paging"><button disabled={n===1} onClick={()=>go(n-1)}>← 上一页</button><button disabled={n===slides.length} onClick={()=>go(n+1)}>下一页 →</button></div></div>}
      {panel==='keys' && <div className="keys-body">{shortcuts.map(([k,d])=><div key={k}><kbd>{k}</kbd><span>{d}</span></div>)}<p>也可以滚动鼠标滚轮，或在触摸屏上左右轻扫翻页。</p></div>}
    </section>
  </dialog>
}
