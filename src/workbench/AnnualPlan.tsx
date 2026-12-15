import { useEffect, useState, type ReactNode } from 'react'
import { ProjectDialog } from './ProjectDialog'

export const planHash = '#annual-2027'

function leavePlan() {
  window.location.replace('#workbench')
}

// The hash identifies the locked entry, never an unlock token. Leaving this
// route unmounts the iframe and drops the only in-memory copy of the deck.
export function AnnualPlan({ children }: { children: ReactNode }) {
  const [html, setHtml] = useState('')
  useEffect(() => {
    const lock = () => setHtml('')
    const restore = (event: PageTransitionEvent) => { if (event.persisted) lock() }
    window.addEventListener('pagehide', lock)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('pagehide', lock)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
  useEffect(() => {
    document.title = html ? '2027 年度项目计划 · B.E.S.T' : 'B.E.S.T 项目资料工作台'
  }, [html])

  if (!html) return <>
    {children}
    <ProjectDialog kind="annual" onClose={leavePlan} onUnlock={setHtml}/>
  </>

  return <main className="wb-plan-viewer">
    <header>
      <button type="button" onClick={leavePlan}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 10H4m6-6-6 6 6 6"/>
        </svg>
        返回工作台
      </button>
      <h1>2027 年度项目计划</h1>
      <span>退出后需重新输入密码</span>
    </header>
    <iframe title="2027 年度项目计划演示" sandbox="allow-scripts allow-modals"
      allow="fullscreen" srcDoc={html} onLoad={event => event.currentTarget.contentWindow?.focus()}/>
  </main>
}
