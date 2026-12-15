import { useEffect, useState, useSyncExternalStore } from 'react'
import { MakerDeck } from '../maker/MakerDeck'
import { makerTitles } from '../maker/pages'
import { TCDeck } from '../tc/TCDeck'
import { tcTitles } from '../tc/shared'
import ConradDeck from '../App'
import { pad, slides } from '../data/slides'
import { AnnualPlan, planHash } from './AnnualPlan'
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
  const deckLink = /^#(tc|maker)-(\d+)$/.exec(hash)
  const deckTitles = deckLink?.[1] === 'maker' ? makerTitles : tcTitles
  const deckPage = deckLink && Math.min(deckTitles.length, Math.max(1, Number(deckLink[2])))
  const onWorkbench = page === null && deckPage === null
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
    if (hash === planHash) setSelectedProject(null)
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

  if (deckPage !== null) {
    return deckLink?.[1] === 'maker' ? <MakerDeck page={deckPage}/> : <TCDeck page={deckPage}/>
  }
  if (page !== null && !lockedLink) return <ConradDeck page={page} go={goToSlide}/>
  if (hash === planHash) return <AnnualPlan><Workbench onOpenProject={openProject}/></AnnualPlan>
  const dialogProject = lockedLink ? conradProject : selectedProject
  return <>
    <Workbench onOpenProject={openProject}/>
    {dialogProject && <ProjectDialog key={dialogProject.id} project={dialogProject} onClose={closeDialog} onEnter={enterProject}/>}
  </>
}
