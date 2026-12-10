import { useEffect, useState, useSyncExternalStore } from 'react'
import { TCDeck } from '../tc/TCDeck'
import { tcTitles } from '../tc/shared'
import ConradDeck from '../App'
import { pad, slides } from '../data/slides'
import { Workbench } from './Workbench'
import { ProjectDialog } from './ProjectDialog'
import { conradProject, type TrainingProject } from './projects'

const accessKey = 'best.workbench.conrad.access'
const workbenchTitle = 'B.E.S.T 项目资料工作台'

function subscribeToLocation(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

function getHash() {
  return window.location.hash
}

function slideNumber(hash: string) {
  const match = /^#(?:slide-)?(\d+)$/.exec(hash)
  return match ? Math.max(1, Math.min(slides.length, Number(match[1]))) : null
}

function goToSlide(n: number) {
  const page = Math.max(1, Math.min(slides.length, n))
  window.location.hash = 'slide-' + pad(page)
}

function readAccess() {
  try {
    return sessionStorage.getItem(accessKey) === conradProject.accessDigest
  } catch {
    return false
  }
}

function rememberAccess(granted: boolean) {
  try {
    if (granted && conradProject.accessDigest) sessionStorage.setItem(accessKey, conradProject.accessDigest)
    else sessionStorage.removeItem(accessKey)
  } catch {
    // Private browsing and some offline viewers only allow in-memory access.
  }
}

export function WorkbenchApp() {
  const hash = useSyncExternalStore(subscribeToLocation, getHash)
  const page = slideNumber(hash)
  const tcMatch = /^#tc-(\d+)$/.exec(hash)
  const tcPage = tcMatch ? Math.min(tcTitles.length,Math.max(1,Number(tcMatch[1]))) : null
  const onWorkbench = page === null && tcPage === null
  const [granted, setGranted] = useState(readAccess)
  const [selectedProject, setSelectedProject] = useState<TrainingProject | null>(null)
  const lockedLink = page !== null && Boolean(conradProject.accessDigest) && !granted

  useEffect(() => {
    if (onWorkbench) {
      rememberAccess(false)
      setGranted(false)
    }
  }, [onWorkbench])

  useEffect(() => {
    if (onWorkbench || lockedLink) document.title = workbenchTitle
    if (page !== null && hash !== '#slide-' + pad(page)) {
      window.location.replace('#slide-' + pad(page))
    }
  }, [hash, page, onWorkbench, lockedLink])

  function enterProject(project: TrainingProject) {
    if (project.status !== 'ready') return
    setSelectedProject(null)
    if (project.presentation.kind === 'url') {
      window.location.assign(project.presentation.href)
      return
    }
    rememberAccess(true)
    setGranted(true)
    goToSlide(page ?? 1)
  }

  function openProject(project: TrainingProject) {
    if (project.status === 'ready' && !project.accessDigest) enterProject(project)
    else setSelectedProject(project)
  }

  function closeDialog() {
    setSelectedProject(null)
    if (lockedLink) window.location.replace('#workbench')
  }

  if (tcPage !== null) return <TCDeck page={tcPage}/>
  if (page !== null && !lockedLink) return <ConradDeck page={page} go={goToSlide}/>
  const dialogProject = lockedLink ? conradProject : selectedProject
  return <>
    <Workbench onOpenProject={openProject}/>
    {dialogProject && <ProjectDialog key={dialogProject.id} project={dialogProject} onClose={closeDialog} onEnter={enterProject}/>}
  </>
}
