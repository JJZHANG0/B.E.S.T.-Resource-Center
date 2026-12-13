import { useState } from 'react'
import { tracks } from './tracks'
import './editorial.css'

const chapterHref = (index: number) => '#maker-' + String(4 + 2 * index).padStart(2, '0')
const asset = (id: string) => './assets/maker/' + id + '.webp'

const exhibitTitles: Record<string, string> = {
  fullstack: '一款可上线的 AI 产品',
  agent: '一款可路演的 AI 智能体',
  wearable: '一台可佩戴的监测装置',
  drone: '一架陆空两栖无人机',
  arm: '一套视觉分拣机械臂',
  rover: '一辆室内自主导航小车',
}

function Arrow() {
  return <span aria-hidden="true" className="mke-arrow">↗</span>
}

function Cover() {
  return <section className="mke-page mke-cover" aria-labelledby="mke-cover-title">
    <div className="mke-cover-copy">
      <p className="mke-eyebrow"><i/>2027 WINTER CAMP</p>
      <h1 id="mke-cover-title"><span>AI-Makerathon</span>创客马拉松</h1>
      <p className="mke-cover-deck">2027 寒假 · 人工智能工程挑战营</p>
      <p className="mke-cover-lead">从可上线的 AI 产品到能自主导航的小车。<br/>选一个你想解决的问题，做出能演示的作品。</p>
      <a className="mke-primary" href="#maker-03">探索六大主题 <Arrow/></a>
      <div className="mke-cover-locations"><b>湖州 × 深圳</b><span>1 月 26 日开营 · 面向 8–12 年级</span></div>
    </div>
    <figure className="mke-poster">
      <img src={asset('hero')} alt="蓝色关节机械臂在工作台上夹起一块电路板的概念图"/>
      <figcaption><span>2027 / WINTER</span><b>人工智能创客马拉松</b></figcaption>
    </figure>
  </section>
}

const phases = [
  { title: '定义问题', question: '谁会使用这件作品？', body: '从校园、家庭或模拟产业场景里选一个需求，写下目标用户、使用条件和验收标准。', record: '任务书 · 需求清单', photo: 'fullstack', alt: '全栈产品的开发工作台' },
  { title: '制作原型', question: '第一版需要跑通什么？', body: '把核心任务拆成可测试的模块，完成软硬件联调。每日保留源码、参数和工程日志。', record: '原型 · 版本记录', photo: 'wearable', alt: '穿戴设备的电路与硬件' },
  { title: '验证与答辩', question: '怎样证明它真的有效？', body: '在约定场景里重复测试，比较改动前后的表现。用现场演示、数据与技术报告解释设计取舍。', record: '测试记录 · 项目答辩', photo: 'arm', alt: '用于分拣测试的机械臂' },
]

function Method() {
  const [selection, select] = useState(0)
  const phase = phases[selection]
  return <section className="mke-page mke-method" aria-labelledby="mke-method-title">
    <p className="mke-eyebrow"><i/>ENGINEERING PRACTICE</p>
    <h1 className="mke-title" id="mke-method-title">一个问题，怎样成为一件作品？</h1>
    <p className="mke-sub">以浙江大学控制学院 SRTP 科研训练方法为参考，用 PBL 项目式学习串起设计、制作与验证。</p>
    <div className="mke-method-body">
      <div className="mke-method-left">
        <div className="mke-phase-tabs" role="group" aria-label="工程训练阶段">
          {phases.map(({ title }, i) => <button type="button" key={title} aria-pressed={selection === i} onClick={() => select(i)}>{title}</button>)}
        </div>
        <article key={phase.title} className="mke-phase-content" aria-live="polite">
          <h2>{phase.question}</h2><p>{phase.body}</p>
          <div className="mke-written"><b>这一阶段留下</b><span>{phase.record}</span></div>
        </article>
      </div>
      <figure className="mke-method-photo"><img key={phase.photo} src={asset(phase.photo)} alt={phase.alt}/></figure>
    </div>
    <dl className="mke-metrics">
      <div><dt>持续开展工程实践</dt><dd>8 <small>年</small></dd></div>
      <div><dt>寒暑假累计开营</dt><dd>16 <small>季</small></dd></div>
      <div><dt>持续迭代工程主题</dt><dd>N<span>+</span></dd></div>
      <div><dt>累计参与学员</dt><dd><small>近</small> 1,000 <small>名</small></dd></div>
    </dl>
  </section>
}

function Directory() {
  const [current, choose] = useState(0)
  const track = tracks[current]
  return <section className="mke-page mke-directory" aria-labelledby="mke-directory-title">
    <div className="mke-dir-head"><div><p className="mke-eyebrow"><i/>PROGRAM INDEX</p><h1 className="mke-title" id="mke-directory-title">六大工程主题</h1></div><a className="mke-text-link" href="#maker-16">按营期查看 <Arrow/></a></div>
    <div className="mke-dir-body">
      <nav className="mke-track-list" aria-label="直接进入主题章节">
        {tracks.map((item, i) => <a key={item.id} className={current === i ? 'is-shown' : ''} href={chapterHref(i)} onFocus={() => choose(i)} onMouseEnter={() => choose(i)}>
          <span className="mke-idx">{String(i + 1).padStart(2, '0')}</span>
          <span className="mke-list-copy"><strong>{item.short}</strong><small>{item.fields.slice(0, 2).join(' / ')}</small></span>
          {item.priority && <span className="mke-recruiting">重点招募</span>}<Arrow/>
        </a>)}
      </nav>
      <figure className="mke-dir-preview"><img key={track.id} src={asset(track.id)} alt={track.imageAlt}/>
        <figcaption><small>结营作品</small><strong>{exhibitTitles[track.id]}</strong></figcaption>
      </figure>
    </div>
  </section>
}

const sessions = [
  { label: '第一期', begin: '01.26', end: '02.01', detail: '1 月 26 日至 2 月 1 日', date: '1.26–2.1' },
  { label: '第二期', begin: '02.11', end: '02.17', detail: '2 月 11 日至 2 月 17 日', date: '2.11–2.17' },
]

function Calendar() {
  const [selected, choose] = useState(0)
  const session = sessions[selected]
  const programs = tracks.flatMap((track, index) => track.date === session.date ? [{ track, index }] : [])
  const sites = new Set(programs.map(({ track }) => track.site))
  return <section className="mke-page mke-calendar" aria-labelledby="mke-cal-title">
    <p className="mke-eyebrow"><i/>WINTER SESSIONS</p>
    <h1 className="mke-title" id="mke-cal-title">这个寒假，哪一期适合你？</h1>
    <div className="mke-cal-body">
      <div className="mke-cal-date">
        <div className="mke-cal-tabs" role="group" aria-label="选择 2027 寒假营期">
          {sessions.map(({ label }, i) => <button key={label} type="button" aria-pressed={selected === i} onClick={() => choose(i)}>{label}</button>)}
        </div>
        <div key={session.label} className="mke-dateplate" aria-label={session.detail}>
          <small>2027</small><strong>{session.begin}<span>—</span><br/>{session.end}</strong>
          <p>七天线下营 · {sites.size} 处基地</p>
        </div>
      </div>
      <div key={selected} className="mke-cal-programs" aria-live="polite">
        {programs.map(({ track, index }) => <a key={track.id} href={chapterHref(index)}>
          <img src={asset(track.id)} alt=""/>
          <div><small>{track.site}</small><strong>{track.short}</strong></div><Arrow/>
        </a>)}
      </div>
    </div>
    <p className="mke-cal-note"><b>适配年级</b>8–12 年级<span/>HackMIT 中国赛区集训需具备 Python 基础。</p>
  </section>
}

const evidence = [
  { label: '作品集', description: '可演示产品、源码或整机，加上一段记录真实测试的演示。' },
  { label: '工程档案', description: '架构、参数、版本与测试记录，说明你如何作出关键决定。' },
  { label: '结营与后续指导', description: '项目结业证书、研究性学习获奖证书，以及技术报告与后续学习评估。' },
]
const signup = ['适配性评估', '签约缴费', '行前预习', '入营准备', '正式开营']

function Closing() {
  return <section className="mke-page mke-end" aria-labelledby="mke-end-title">
    <div className="mke-end-poster"><div><p className="mke-eyebrow"><i/>FROM IDEA TO IMPACT</p><h1 id="mke-end-title">让作品<br/><em>发声。</em></h1><p className="mke-end-slogan">Let your work speak.</p></div>
      <div className="mke-end-evidence"><h2>结营时，你带走什么？</h2>
        <dl>{evidence.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.description}</dd></div>)}</dl>
      </div>
    </div>
    <div className="mke-enrol"><div className="mke-enrol-label"><h2>报名流程</h2><a href="#maker-16">回看营期 <Arrow/></a></div><ol>{signup.map(item => <li key={item}>{item}</li>)}</ol></div>
  </section>
}

export function Editorial({ page }: { page: number }) {
  switch (page) {
    case 1: return <Cover/>
    case 2: return <Method/>
    case 3: return <Directory/>
    case 16: return <Calendar/>
    case 17: return <Closing/>
    default: return null
  }
}
