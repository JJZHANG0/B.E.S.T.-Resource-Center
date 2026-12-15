import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { unlockAnnualPlan } from './annualAccess'
import { verifyAccessCode } from './access'
import type { TrainingProject } from './projects'
import '../styles/project-dialog.css'

type ProjectDialogProps = { onClose: () => void } & (
  | { kind?: 'project'; project: TrainingProject; onEnter: (project: TrainingProject) => void }
  | { kind: 'annual'; onUnlock: (html: string) => void }
)

export function ProjectDialog(props: ProjectDialogProps) {
  const { onClose } = props
  const annual = props.kind === 'annual'
  const project = annual ? {id: 'annual-2027', title: '2027 年度项目计划', status: 'ready'} : props.project
  const [busy, setBusy] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const passwordInput = useRef<HTMLInputElement>(null)
  const action = useRef<HTMLButtonElement>(null)
  const backdropPress = useRef(false)
  const [error, setError] = useState('')
  const [visible, setVisible] = useState(false)
  const ready = project.status === 'ready'
  const needsPassword = annual || (ready && Boolean(props.project.accessDigest))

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

  async function enterProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || busy) return
    if (needsPassword) {
      const input = passwordInput.current
      if (!input) return
      if (!input.value) {
        setError('请输入访问密码。')
        input.focus()
        return
      }
      if (props.kind === 'annual') {
        setError('')
        setBusy(true)
        try {
          const html = await unlockAnnualPlan(input.value)
          if (!dialog.current?.open) return
          input.value = ''
          props.onUnlock(html)
        } catch (reason) {
          if (!dialog.current?.open) return
          setError(reason instanceof Error && !(reason instanceof DOMException) ? reason.message : '打开演示失败，请重试。')
          input.focus()
          input.select()
        } finally {
          if (dialog.current?.open) setBusy(false)
        }
        return
      }
      if (!verifyAccessCode(input.value, props.project)) {
        setError('密码有误，请核对大小写后重试。')
        input.focus()
        input.select()
        return
      }
      input.value = ''
    }
    props.onEnter(props.project)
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
        <div className="project-dialog-eyebrow"><span aria-hidden="true" />{annual ? '内部资料' : ready ? '项目资料访问' : '项目资料筹备中'}</div>
        <h2 id="project-dialog-title">{project.title}</h2>
        <button className="project-dialog-close" type="button" aria-label="关闭弹窗" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>
      {ready ? <form className="project-dialog-body" noValidate onSubmit={enterProject}>
        <p id="project-dialog-description">{annual ? '输入访问密码，查看 17 页年度计划演示。' : needsPassword ? '输入访问密码，即可查看项目培训演示。' : '项目培训演示已就绪。'}</p>
        {needsPassword && <div className="project-dialog-field">
          <label htmlFor="project-access-code">访问密码</label>
          <div className={'project-dialog-input' + (error ? ' invalid' : '')}>
            <input id="project-access-code" type={visible ? 'text' : 'password'} ref={passwordInput}
              readOnly={busy} autoComplete={annual ? 'off' : 'current-password'} autoCapitalize="none" spellCheck={false} required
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
        <button ref={action} type="submit" className="project-dialog-action" disabled={busy} aria-busy={busy}>
          {busy ? '正在打开…' : annual ? '查看年度计划' : '进入培训演示'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
        </button>
      </form> : <div className="project-dialog-body">
        <p id="project-dialog-description">本项目的培训演示正在整理中，更新后可从这张卡片进入。</p>
        <button type="button" ref={action} className="project-dialog-action" onClick={onClose}>返回工作台</button>
      </div>}
    </div>
  </dialog>
}
