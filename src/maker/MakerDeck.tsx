import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react'
import type {TouchEvent} from 'react'
import {Icon} from '../components/Icons'
import {Editorial} from './Editorial'
import {TrackSlides} from './TrackSlides'
import {makerHref, makerTitles} from './pages'
import './shell.css'

function viewport() {
  return {
    compact: innerWidth <= 700 || (innerWidth <= 1024 && innerHeight >= innerWidth),
    scale: Math.min(innerWidth / 1440, innerHeight / 810),
  }
}

const go = (page: number) => { window.location.hash = makerHref(page) }
const total = makerTitles.length

export function MakerDeck({page}: {page: number}) {
  const [{compact, scale}, setViewport] = useState(viewport)
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const [notice, setNotice] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const touch = useRef<{x: number; y: number} | null>(null)
  const isTrack = page >= 4 && page <= 15

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      setNotice('可用浏览器菜单全屏，或将设备横放演示。')
    }
  }, [])

  useEffect(() => {
    const resize = () => setViewport(viewport())
    const full = () => setFullscreen(Boolean(document.fullscreenElement))
    window.addEventListener('resize', resize)
    document.addEventListener('fullscreenchange', full)
    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('fullscreenchange', full)
    }
  }, [])

  useLayoutEffect(() => {
    document.title = makerTitles[page - 1] + ' · AI-Makerathon'
    content.current?.scrollTo(0, 0)
    dialog.current?.close()
    if (content.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const node = content.current.firstElementChild
      const anim = node?.animate(
        [{opacity: .35, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 400, easing: 'cubic-bezier(.16,1,.3,1)'},
      )
      return () => anim?.cancel()
    }
  }, [page])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      if ((event.target as HTMLElement)?.closest('input,select,textarea,[contenteditable="true"]')) return
      const key = event.key.toLowerCase()
      if (key === 'o') {
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else dialog.current?.showModal()
        return
      }
      if (document.querySelector('dialog[open]')) return
      if (key === 'f') { event.preventDefault(); void toggleFullscreen(); return }
      if (key === ' ' && (event.target as HTMLElement)?.closest('button,a,summary')) return
      const target: Record<string, number> = {
        arrowright: page + 1, pagedown: page + 1, ' ': page + 1, arrowleft: page - 1,
        pageup: page - 1, home: 1, end: total,
      }
      if (key in target) { event.preventDefault(); go(target[key]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, toggleFullscreen])

  function startSwipe(e: TouchEvent) {
    touch.current = null
    if (e.touches.length !== 1 || (e.target as HTMLElement).closest('button,a,summary,select,input')) return
    touch.current = {x: e.touches[0].clientX, y: e.touches[0].clientY}
  }
  function finishSwipe(e: TouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start || !e.changedTouches.length) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 65 && Math.abs(dx) > 1.8 * Math.abs(dy)) go(page - Math.sign(dx))
  }

  return <main className={'mk-app' + (compact ? ' mk-compact' : '')} aria-label="2027 寒假创客马拉松演示">
    <div className="mk-frame" style={compact ? undefined : {width: 1440 * scale, height: 810 * scale}}>
      <div className="mk-board" style={compact ? undefined : {transform: 'scale(' + scale + ')'}}>
        <header className="mk-mast">
          <div><span className="mk-sign" aria-hidden="true"/><strong>STEMHUB</strong><span className="mk-mast-project">AI-MAKERATHON</span></div>
          <a href="#workbench"><Icon name="grid"/>工作台</a>
        </header>
        <div ref={content} className="mk-stage" data-maker-page={page} onTouchStart={startSwipe} onTouchEnd={finishSwipe} onTouchCancel={() => {touch.current = null}}>
          <div className="mk-slide" key={page}>
            {isTrack ? <TrackSlides index={Math.floor((page - 4) / 2)} detail={page % 2 === 1}/> : <Editorial page={page}/>}
          </div>
        </div>
        <footer className="mk-console">
          <span className="mk-count"><strong>{String(page).padStart(2,'0')}</strong> / {total}</span>
          <span aria-hidden="true" className="mk-progress"><i style={{width: page / total * 100 + '%'}}/></span>
          <button onClick={() => dialog.current?.showModal()} className="mk-index-launch" title="页面目录 (O)" aria-haspopup="dialog"><Icon name="grid"/>目录</button>
          <button aria-label={fullscreen ? '退出全屏' : '全屏演示'} title="全屏 (F)" onClick={() => void toggleFullscreen()}><Icon name={fullscreen ? 'collapse' : 'full'}/></button>
          <button aria-label="上一页" disabled={page === 1} onClick={() => go(page - 1)}><Icon name="left"/></button>
          <button aria-label="下一页" disabled={page === total} onClick={() => go(page + 1)}><Icon name="right"/></button>
        </footer>
      </div>
    </div>
    <dialog ref={dialog} className="mk-directory" aria-labelledby="mk-directory-title"
      onClick={event => {if (event.target === dialog.current) dialog.current?.close()}}>
      <div className="mk-directory-inner"><header><h2 id="mk-directory-title">演示目录</h2><button aria-label="关闭目录" onClick={() => dialog.current?.close()}><Icon name="close"/></button></header>
        <nav>{makerTitles.map((name,index) => <a href={makerHref(index + 1)} key={name} aria-current={page === index + 1 ? 'page' : undefined} onClick={() => dialog.current?.close()}>
          <b>{String(index + 1).padStart(2,'0')}</b>{name}</a>)}</nav>
      </div>
    </dialog>
    {notice && <p className="mk-notice" role="status">{notice}</p>}
  </main>
}
