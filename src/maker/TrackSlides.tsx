import { useId, useState } from 'react'
import { makerImage } from './images'
import { tracks, type MakerTrack } from './tracks'
import './tracks.css'

const themes = ['ink', 'blue', 'paper', 'paper', 'ink', 'blue'] as const

function ChapterCover({ track, index }: { track: MakerTrack; index: number }) {
  return <section className={'mkt-cover mkt-cover-' + themes[index]} aria-label={track.title}>
    <div className="mkt-cover-copy">
      <div className="mkt-eyebrow">
        <span className="mkt-chapter-counter">营地 {track.number}</span>
        {track.priority && <span className="mkt-priority">重点招募</span>}
        <span className="mkt-difficulty">难度 · {track.difficulty}</span>
      </div>
      <div className="mkt-cover-heading">
        <p className="mkt-motto" lang="en">{track.motto}</p>
        <h1>{track.coverLines.map(line => <span key={line}>{line}</span>)}</h1>
        <p className="mkt-brief">{track.brief}</p>
      </div>
      <dl className="mkt-cover-details">
        <div><dt>2027 冬季营期</dt><dd className="mkt-date">{track.date}</dd></div>
        <div><dt>线下营地</dt><dd>{track.site}</dd></div>
      </dl>
    </div>
    <figure className="mkt-cover-image" data-track={track.id}>
      <img src={makerImage(track.id)} alt={track.imageAlt} />
      <figcaption><span>{track.fields.join(' / ')}</span><b>概念图</b></figcaption>
    </figure>
  </section>
}

const panelTitles = ['专业内容', '结营成果', '学科与适配']

function Disciplines({ track }: { track: MakerTrack }) {
  return <div className="mkt-fit">
    <h3>{track.fields.join(' / ')}</h3>
    <div className="mkt-chart" aria-hidden="true">{track.disciplines.map((item, i) =>
      <span key={item.name} className={'mkt-color-' + i} style={{ width: item.share + '%' }} />)}</div>
    <dl className="mkt-legend" aria-label="学科比重">{track.disciplines.map((item, i) =>
      <div key={item.name}><dt><i className={'mkt-color-' + i} />{item.name}</dt><dd>{item.share}%</dd></div>)}</dl>
    <div className="mkt-fit-line"><b>入营基础</b><p>{track.entry}</p></div>
    <div className="mkt-fit-line"><b>后续方向</b><p>{track.extension}</p></div>
  </div>
}

function ProjectDetail({ track }: { track: MakerTrack }) {
  const [panel, setPanel] = useState(0)
  const infoId = useId()
  const rows = panel === 0 ? track.steps : track.deliverables
  return <section className="mkt-project" aria-label={track.title + '项目说明'}>
    <div className="mkt-project-cover">
      <p className="mkt-chapter-counter">营地 {track.number} <span>/</span> {track.short}</p>
      <h1>{track.challenge.map(line => <span key={line}>{line}</span>)}</h1>
      <p className="mkt-project-lead">{track.challengeLead}</p>
      <picture><img src={makerImage(track.id + '-practice')} alt={track.practiceAlt} /></picture>
      <div className="mkt-project-eligibility"><b>{track.grade}</b><b>难度 · {track.difficulty}</b>{track.id === 'agent' && <b>需 Python 基础</b>}</div>
    </div>
    <div className="mkt-project-info">
      <div className="mkt-switches" role="group" aria-label="选择项目资料">
        {panelTitles.map((title, i) => <button type="button" key={title} aria-pressed={panel === i} aria-controls={infoId} onClick={() => setPanel(i)}>{title}</button>)}
      </div>
      <div className="mkt-panel" id={infoId} aria-live="polite">
        <div className="mkt-panel-change" key={panel}>
          {panel === 2 ? <Disciplines track={track} /> : <>
            <ol className="mkt-project-rows">{rows.map((row, i) => <li key={row.name}>
              <span className="mkt-row-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{row.name}</h3><p>{row.text}</p></div>
            </li>)}</ol>
            {panel === 1 && track.id === 'agent' && <div className="mkt-links">
              <a href="https://china.hackmit.org/" target="_blank" rel="noreferrer">中国站正赛 ↗</a>
              <a href="https://aislmall.com/zh/collections/harvard-programmes/products/hackmit-china-2027" target="_blank" rel="noreferrer">邀约说明 ↗</a>
            </div>}
          </>}
        </div>
      </div>
    </div>
  </section>
}

export function TrackSlides({ index, detail }: { index: number; detail: boolean }) {
  const track = tracks[index]
  return detail
    ? <ProjectDetail key={track.id} track={track} />
    : <ChapterCover key={track.id} track={track} index={index} />
}
