import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { verifyAccessCode } from './access'
import type { TrainingProject } from './projects'
import '../styles/project-dialog.css'

type ProjectDialogProps = {
  project: TrainingProject
  onClose: () => void
  onEnter: (project: TrainingProject) => void
}

export function ProjectDialog({ project, onClose, onEnter }: ProjectDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const passwordInput = useRef<HTMLInputElement>(null)
  const action = useRef<HTMLButtonElement>(null)
  const backdropPress = useRef(false)
  const [error, setError] = useState('')
  const [visible, setVisible] = useState(false)
  const ready = project.status === 'ready'
  const needsPassword = ready && Boolean(project.accessDigest)

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    const opener = document.activeElement
    element.showModal()
    const initialFocus = passwordInput.current ?? action.current
    initialFocus?.focus({ preventScroll: true })
    return () => {
      element.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [project.id])

  function enterProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready) return
    if (needsPassword) {
      const input = passwordInput.current
      if (!input) return
      if (!input.value || !verifyAccessCode(input.value, project)) {
        setError(input.value ? '密码有误，请核对大小写后重试。' : '请输入访问密码。')
        input.focus()
        input.select()
        return
      }
      input.value = ''
    }
    onEnter(project)
  }

  return <dialog ref={dialog} className="project-dialog"
    aria-labelledby="project-dialog-title" aria-describedby="project-dialog-description"
    onCancel={event => { event.preventDefault(); onClose() }}
    onPointerDown={event => { backdropPress.current = event.target === event.currentTarget }}
    onClick={event => { if (event.target === event.currentTarget && backdropPress.current) onClose() }}>
    <div className="project-dialog-panel">
      <header className="project-dialog-header">
        <svg className="project-dialog-orbits" viewBox="0 0 240 160" fill="none" aria-hidden="true">
          <g transform="rotate(-25 154 121)" stroke="currentColor">
            <ellipse cx="154" cy="121" rx="106" ry="49" />
            <ellipse cx="154" cy="121" rx="130" ry="64" />
            <ellipse cx="154" cy="121" rx="156" ry="80" />
            <circle cx="48" cy="121" r="3.5" fill="#ffad83" stroke="none" />
          </g>
        </svg>
        <div className="project-dialog-eyebrow"><span aria-hidden="true" />{ready ? '项目资料访问' : '项目资料筹备中'}</div>
        <h2 id="project-dialog-title">{project.title}</h2>
        <button className="project-dialog-close" type="button" aria-label="关闭弹窗" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>
      {ready ? <form className="project-dialog-body" noValidate onSubmit={enterProject}>
        <p id="project-dialog-description">{needsPassword ? '输入访问密码，即可查看项目培训演示。' : '项目培训演示已就绪。'}</p>
        {needsPassword && <div className="project-dialog-field">
          <label htmlFor="project-access-code">访问密码</label>
          <div className={'project-dialog-input' + (error ? ' invalid' : '')}>
            <input id="project-access-code" type={visible ? 'text' : 'password'} ref={passwordInput}
              autoComplete="current-password" autoCapitalize="none" spellCheck={false} required
              aria-invalid={Boolean(error)} aria-describedby={error ? 'project-access-error' : undefined}
              onInput={() => { if (error) setError('') }} />
            <button type="button" aria-label={visible ? '隐藏密码' : '显示密码'} onClick={() => setVisible(!visible)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 12s3.6-6.4 10-6.4S22 12 22 12s-3.6 6.4-10 6.4S2 12 2 12Z" /><circle cx="12" cy="12" r="2.8" />
                {visible && <path d="m4 3 16 18" />}
              </svg>
            </button>
          </div>
          <p className="project-dialog-error" id="project-access-error" role="alert">{error}</p>
        </div>}
        <button ref={action} type="submit" className="project-dialog-action">进入培训演示
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
        </button>
      </form> : <div className="project-dialog-body">
        <p id="project-dialog-description">本项目的培训演示正在整理中，更新后可从这张卡片进入。</p>
        <button type="button" ref={action} className="project-dialog-action" onClick={onClose}>返回工作台</button>
      </div>}
    </div>
  </dialog>
}
