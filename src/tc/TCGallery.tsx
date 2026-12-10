import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {tcPhotos} from './photos'
import './gallery.css'

export type TCImage = {src:string; caption:string; source?:string; credit?:string; position?:string}
type Props = {ids?:readonly string[];items?:readonly TCImage[];label:string;className?:string}
function Gallery({images,label,className=''}:{images:readonly TCImage[];label:string;className?:string}) {
  const [index,setIndex]=useState(0)
  const [paused,setPaused]=useState(false)
  const [hover,setHover]=useState(false)
  const [focused,setFocused]=useState(false)
  const [expanded,setExpanded]=useState(false)
  const [visible,setVisible]=useState(!document.hidden)
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dialog=useRef<HTMLDialogElement>(null)
  const image=images[index % images.length]
  const many=images.length>1
  function advance(step:number){setIndex(n=>(n+step+images.length)%images.length)}
  useEffect(()=>{
    const query=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setReduced(query.matches), visibility=()=>setVisible(!document.hidden)
    query.addEventListener('change',change);document.addEventListener('visibilitychange',visibility)
    return()=>{query.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility)}
  },[])
  useEffect(()=>{
    if(!many||paused||hover||focused||expanded||reduced||!visible)return
    const id=setTimeout(()=>setIndex(n=>(n+1)%images.length),5500)
    return()=>clearTimeout(id)
  },[index,many,paused,hover,focused,expanded,reduced,visible,images.length])
  useLayoutEffect(()=>{
    if(expanded && dialog.current && !dialog.current.open) dialog.current.showModal()
  },[expanded])
  function controls(large=false){return <div className="tc-gallery-controls">
    {many&&<><button type="button" aria-label="上一张图" onClick={()=>advance(-1)}>‹</button>
    <span>{index%images.length+1} / {images.length}</span><button type="button" aria-label="下一张图" onClick={()=>advance(1)}>›</button></>}
    {!large&&many&&!reduced&&<button type="button" aria-label={paused?'继续轮播':'暂停轮播'} onClick={()=>setPaused(v=>!v)}>{paused?'▷':'Ⅱ'}</button>}
  </div>}
  return <figure className={'tc-gallery '+className} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
    onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
    <div className="tc-gallery-stage"><button className="tc-gallery-visual" type="button" onClick={()=>setExpanded(true)} aria-label={'放大查看：'+image.caption} aria-haspopup="dialog">
      <img key={image.src} src={image.src} alt={image.caption} style={{objectPosition:image.position}}/>
      <span className="tc-gallery-zoom" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/></svg></span></button>
      {many&&controls()}</div>
    <figcaption>{image.caption}</figcaption>
    <dialog ref={dialog} className="tc-lightbox" aria-label={label} onClose={()=>setExpanded(false)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onKeyDown={e=>{if(many&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();e.stopPropagation();advance(e.key==='ArrowLeft'?-1:1)}}}>
      {expanded&&<div className="tc-lightbox-inner"><header><strong>{label}</strong><button type="button" aria-label="关闭大图" onClick={()=>dialog.current?.close()}>×</button></header>
      <img src={image.src} alt={image.caption}/><div className="tc-lightbox-caption"><div><p>{image.caption}</p>{image.source?<a href={image.source} target="_blank" rel="noreferrer">{image.credit||'图片来源'} ↗</a>:image.credit&&<small>{image.credit}</small>}</div>{controls(true)}</div></div>}
    </dialog>
  </figure>
}

export function TCGallery({ids=[],items,label,className}:Props){
 const images=items??ids.map(id=>tcPhotos[id]).filter(Boolean)
 if(!images.length)return null
 return <Gallery key={images.map(i=>i.src).join('|')} images={images} label={label} className={className}/>
}
