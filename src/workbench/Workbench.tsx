import { useRef } from 'react'
import { planHash } from './AnnualPlan'
import { Brand } from '../components/Icons'
import { LibraryIllustration, ProjectArtwork } from './ProjectArtwork'
import { trainingProjects, type TrainingProject } from './projects'
import '../styles/workbench.css'

function LinkArrow() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 15 15 5M5.5 5H15v9.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

function ProjectCard({ project, onOpen }: { project: TrainingProject; onOpen: () => void }) {
  const ready = project.status === 'ready'
  const name = project.title.startsWith(project.code + ' ') ? project.title.slice(project.code.length + 1) : project.title
  const status = ready ? '进入培训演示' : '资料筹备中'
  return <button type="button" className={'wb-project wb-project-' + project.id} data-project-id={project.id}
    aria-haspopup={project.accessDigest || !ready ? 'dialog' : undefined} aria-label={project.title+'，'+status} onClick={onOpen}>
    <span className="wb-card-visual" aria-hidden="true">
      <span className="wb-card-code">{project.code}</span>
      <ProjectArtwork id={project.id}/>
    </span>
    <span className="wb-card-info">
      <span className="wb-card-category">{project.category}</span>
      <strong className="wb-card-name">{name}</strong>
      <span className={'wb-card-status'+(ready?' is-ready':'')}>
        <span className="wb-status-label">
          {ready && project.accessDigest
            ? <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="7" width="9" height="7" rx="1.5"/><path d="M5.6 7V4.7a2.4 2.4 0 1 1 4.8 0V7"/></svg>
            : <i aria-hidden="true"/>}
          {status}
        </span>
        <span className="wb-card-arrow"><LinkArrow/></span>
      </span>
    </span>
  </button>
}

export function Workbench({onOpenProject}: {onOpenProject:(project: TrainingProject) => void}) {
  const directory = useRef<HTMLElement>(null)
  const readyCount = trainingProjects.filter(project=>project.status==='ready').length
  function showDirectory() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    directory.current?.scrollIntoView({behavior: reduceMotion ? 'instant' : 'smooth', block: 'start'})
    directory.current?.focus({preventScroll:true})
  }

  return <main className="wb-page" aria-labelledby="workbench-title">
    <div className="wb-hero">
      <header className="wb-mast wb-wrap">
        <Brand/>
        <nav className="wb-shortcuts" aria-label="工作台快捷入口">
          <a href={planHash} className="wb-annual-shortcut" aria-haspopup="dialog" aria-label="2027 年度计划">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3.75" y="8.5" width="12.5" height="9" rx="2"/>
              <path d="M6.3 8.5V6a3.7 3.7 0 0 1 7.4 0v2.5M10 12v2"/>
            </svg>
            <span><span className="wb-plan-year">2027 </span>年度计划</span>
          </a>
          <button type="button" className="wb-directory-shortcut" aria-label="浏览项目" onClick={showDirectory}><span>浏览项目</span>
            <svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 4l10 10M14 5v9H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </nav>
      </header>
      <div className="wb-hero-body wb-wrap">
        <div className="wb-hero-copy">
          <p className="wb-eyebrow" lang="en"><i/>PROJECT RESOURCE LIBRARY</p>
          <h1 id="workbench-title"><span lang="en">B.E.S.T</span> <span>项目资料工作台</span></h1>
        </div>
        <LibraryIllustration/>
      </div>
    </div>
    <section ref={directory} className="wb-directory wb-wrap" aria-labelledby="wb-directory-heading" tabIndex={-1}>
      <header className="wb-directory-heading">
        <h2 id="wb-directory-heading">项目目录</h2>
        <p><strong>{trainingProjects.length}</strong> 个项目<span className="wb-count-divider" aria-hidden="true"/><i aria-hidden="true"/>{readyCount} 项已开放</p>
      </header>
      <div className="wb-grid">
        {trainingProjects.map(project=><ProjectCard key={project.id} project={project} onOpen={()=>onOpenProject(project)}/>)}
      </div>
    </section>
  </main>
}
