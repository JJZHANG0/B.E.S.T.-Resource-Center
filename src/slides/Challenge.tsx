import { useState, type CSSProperties, type ReactNode } from 'react'
import { categories, filters, prompts, roles, seasonTracks } from './challengeData'
import { ChallengeGallery } from '../components/ChallengeGallery'
import '../styles/challenge.css'

const img = (name:string) => `./assets/images/${name}`
const index = (i:number) => String(i+1).padStart(2,'0')

function Heading({en, title, lead}:{en:string;title:string;lead?:string}) {
  return <div className="ch-head"><div className="ch-eyebrow">{en}</div><h2>{title}</h2>{lead && <p>{lead}</p>}</div>
}
function QuestionCards() {
  const [open,setOpen] = useState<string|null>('CREATE')
  return <section className="ch-page ch-questions">
    <Heading en="WHAT WOULD YOU CHANGE?" title="如果给你一个机会，你最想改变什么？" lead="选择一张照片，和身边的同学分享一个具体场景。"/>
    <div className="ch-question-grid">{prompts.map(p=><button type="button" key={p.tag} aria-expanded={open===p.tag} className="ch-q" onClick={()=>setOpen(open===p.tag?null:p.tag)}>
      <div className="ch-q-photo"><img src={img(p.photo)} alt={p.alt}/><span className="ch-photo-label">{p.tag}</span></div>
      <div className="ch-q-title"><small>{p.label}</small><b aria-hidden="true">{open===p.tag?'−':'+'}</b></div><strong>{p.question}</strong>{open===p.tag && <p className="ch-answer">{p.detail}</p>}
    </button>)}</div>
  </section>
}
const history = [
  { year: '1969', title: '皮特·康莱德登上月球', detail: '11 月，皮特指挥阿波罗 12 号，成为第三位踏上月球的人。结束宇航员生涯后，他还创办了自己的商业航天公司。' },
  { year: '2007', title: '南希·康莱德创办挑战赛', detail: '为纪念已故丈夫皮特，曾任教师的南希创办了这项赛事。她希望学生有机会做发明，也学习怎样让发明成为人们用得上的产品。' },
  { year: '2023', title: '与休斯敦太空中心携手', detail: '康莱德基金会与休斯敦太空中心宣布合作。同年 4 月，入围团队在中心向评委介绍作品，并向公众展示自己的发明。' },
  { year: '2026', title: '挑战赛迎来二十周年', detail: '上一赛季有来自 70 多个国家的 8,000 多名学生参赛。各赛道获得最高荣誉的团队被授予“皮特·康莱德学者”称号。' },
]

function About() {
  return <section className="ch-page ch-about">
    <div className="ch-about-introduction">
      <Heading en="THE CONRAD CHALLENGE" title="认识康莱德挑战"/>
      <p className="ch-intro">康莱德挑战（Conrad Challenge）是一项面向全球青少年的国际STEM创新与创业赛事，由Nancy Conrad于2007年创立，以阿波罗12号宇航员Charles “Pete” Conrad的探索精神为灵感。赛事鼓励13–18岁的学生组成团队，围绕真实世界的挑战，融合科学、技术、工程、数学与商业思维，设计并验证具有实际应用价值的创新方案。赛事已吸引来自全球<strong>72</strong>个国家和地区、超过<strong>1,000</strong>所学校参与。2026–2027赛季，康莱德挑战迎来创办<strong>20周年</strong>，持续推动新一代青年创新者将创意转化为现实影响力。</p>
      <a className="ch-collegevine" href="https://blog.collegevine.com/11-academic-competitions-to-boost-your-high-school-profile" target="_blank" rel="noopener noreferrer" aria-label="TOP 3，查看 CollegeVine 2023 年高中学术竞赛指南原文，康莱德挑战是共 30 项竞赛中的第 3 项">
        <span className="ch-collegevine-position">
          <span className="ch-collegevine-ordinal" lang="en">TOP <strong>3</strong></span>
          <span className="ch-collegevine-total">原文收录顺序 · 共 30 项</span>
        </span>
        <span className="ch-collegevine-copy" lang="en">
          <span className="ch-collegevine-label">CollegeVine <span>· 2023</span></span>
          <span className="ch-collegevine-title">Featured in CollegeVine's Guide to High School Academic Competitions</span>
        </span>
        <span className="ch-collegevine-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
    <ol className="ch-history" aria-label="康莱德挑战的起源与发展">
      {history.map(({ year, title, detail }) => <li key={year}>
        <span className="ch-history-year">{year}</span>
        <div><h3>{title}</h3><p>{detail}</p></div>
      </li>)}
    </ol>
    <ChallengeGallery/>
  </section>
}
const transformations = [
  { en: 'IDEA', title: '创意', action: '记录一个真实困扰', majors: ['工业设计', '用户体验设计', '视觉传达设计', '计算艺术', '建筑学'] },
  { en: 'RESEARCH', title: '研究', action: '找到用户需求的证据', majors: ['心理学', '人类学', '社会学', '认知科学', '统计与数据科学'] },
  { en: 'INNOVATION', title: '创新', action: '制作可演示的原型', majors: ['计算机科学', '机械工程', '电气工程', '材料工程', '生物工程'] },
  { en: 'BUSINESS', title: '商业', action: '验证采用与付费意愿', majors: ['市场营销', '经济学', '会计学', '金融学', '物流管理'] },
  { en: 'IMPACT', title: '社会影响', action: '衡量使用后的改变', majors: ['公共政策分析', '公共卫生', '环境科学', '社会工作', '城市与区域规划'] },
]
function ProcessGlyph({id}:{id:number}) {
  const strokes:ReactNode[] = [
    <><path d="M65 22v10m-33 5 8 7m-20 20h12m65 0h12m-19-20 8-8"/><path d="M51 76c0-7-9-11-9-24a23 23 0 0 1 46 0c0 13-9 17-9 24ZM53 86h24m-20 8h16"/></>,
    <><circle cx="58" cy="52" r="24"/><circle cx="58" cy="52" r="17" strokeDasharray="3 5"/><path d="m76 70 23 23M48 54l8-8 5 5 8-10"/></>,
    <><path d="m65 24 32 18v37L65 98 33 79V42Z M33 42l32 20 32-20 M65 62v36 M49 33l33 20v13"/></>,
    <><path d="M31 88h72M38 84V65h12v19m8 0V51h12v33m8 0V38h12v46M34 49l21-16 15 4 22-17m-14 1 14-1-1 13"/></>,
    <><ellipse cx="65" cy="63" rx="40" ry="20"/><ellipse cx="65" cy="63" rx="27" ry="13"/><path d="M65 64V25m0 2c11-8 17 7 32 0v20c-15 7-21-8-32 0"/><circle cx="65" cy="63" r="3"/></>,
  ]
  return <svg viewBox="0 0 130 115" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{strokes[id]}</svg>
}
function Transformations() {
  return <section className="ch-page ch-transform">
    <Heading en="MORE THAN A COMPETITION" title="不只是一场比赛" lead="从一个想法，到一个真正能够解决问题的创新项目。沿着这五个阶段，探索相关的本科专业。"/>
    <ol className="ch-transform-list">
      {transformations.map(({ en, title, action, majors }, i) => <li key={en} style={{ '--ch-i': i } as CSSProperties}>
        <ProcessGlyph id={i}/>
        <div className="ch-station" aria-hidden="true"><i/></div>
        <div className="ch-transform-copy"><small>{en}</small><h3>{title}</h3><p>{action}</p></div>
        <ul className="ch-major-list" aria-label={title + '相关本科专业'}>
          {majors.map(major => <li key={major}>{major}</li>)}
        </ul>
      </li>)}
    </ol>
  </section>
}
function SeasonTimelines() {
  const [selection, setSelection] = useState({ track: 0, event: 0 })
  const activeTrack = seasonTracks[selection.track]
  const activeEvent = activeTrack.events[selection.event]
  return <section className="ch-page ch-season">
    <Heading en="CONRAD CHALLENGE · SEASON PLANNER" title="2027–2028 赛季时间轴"
      lead="以下为备赛推演，日期与地点均为预计安排，以当季组委会公告为准。"/>
    <div className="ch-season-tracks">{seasonTracks.map((track, trackIndex) =>
      <section className="ch-season-track" data-region={track.id} key={track.id} aria-labelledby={'season-' + track.id}>
        <header><small>{track.en}</small><h3 id={'season-' + track.id}>{track.title}</h3></header>
        <ol>{track.events.map((event, eventIndex) => <li key={event.title}>
          <button type="button" aria-pressed={selection.track === trackIndex && selection.event === eventIndex}
            onClick={() => setSelection({ track: trackIndex, event: eventIndex })}>
            <span className="ch-season-year">{event.year}</span>
            <strong>{event.date}</strong>
            <span className="ch-season-line" aria-hidden="true"><i/></span>
            <span className="ch-season-name">{event.title}</span>
          </button>
          {selection.track === trackIndex && selection.event === eventIndex &&
            <p className="ch-season-inline-task">{event.task}</p>}
        </li>)}</ol>
      </section>
    )}</div>
    <div className="ch-season-task" data-region={activeTrack.id} aria-live="polite" aria-atomic="true">
      <small>备赛提示</small>
      <div><h3>{activeTrack.title} · {activeEvent.title}</h3><p>{activeEvent.task}</p></div>
    </div>
  </section>
}

function Categories() {
  const [selected, setSelected] = useState(0)
  return <section className="ch-page ch-categories">
    <Heading en="FIVE CATEGORIES OF INNOVATION" title="五大创新赛道" lead="选择一个赛道，了解它关注的问题，以及往届学生做过的项目。"/>
    <div className="ch-category-list">
      {categories.map((category, i) => {
        const active = i === selected
        return <div key={category.icon} className="ch-category-entry"
          style={{ '--ch-accent': category.color, '--category-column': i + 1 } as CSSProperties}>
          <button type="button" aria-pressed={active} aria-controls="category-detail" onClick={() => setSelected(i)}>
            <img className="ch-category-logo" src={'./assets/categories/' + category.icon + '.png'} alt=""/>
            <span className="ch-category-name">{category.zh}</span>
            <span className="ch-cat-en" lang="en">{category.en}</span>
          </button>
          {active && <section className="ch-cat-result" id="category-detail" aria-label={category.zh + '赛道详情'} aria-live="polite">
            <div className="ch-category-scope">
              <h3>{category.zh}</h3>
              <p>{category.description}</p>
              <a href={category.source} target="_blank" rel="noopener noreferrer">官网赛道原文 <span aria-hidden="true">↗</span></a>
            </div>
            <div className="ch-category-examples">
              <h4>官网列举的往届项目</h4>
              <ul>{category.examples.map(example => <li key={example}>{example}</li>)}</ul>
            </div>
          </section>}
        </div>
      })}
    </div>
  </section>
}
function Topic() {
  const [selected, setSelected] = useState(0)
  const step = filters[selected]
  return <section className="ch-page ch-topic">
    <Heading en="DEVELOPING A PROJECT" title="如何做一个好课题？" lead="2025 年项目案例 · 柔性传感胎心胎动监测腰带"/>
    <div className="ch-filter-body">
      <div className="ch-filter-list">{filters.map(({ en, title }, i) =>
        <button type="button" key={en} aria-pressed={selected === i} aria-controls="topic-detail"
          onClick={() => setSelected(i)} style={{ '--ch-i': i } as CSSProperties}>
          <b>{index(i)}</b><strong>{title}</strong><small>{en}</small>
        </button>)}
      </div>
      <div className="ch-filter-detail" id="topic-detail" aria-live="polite">
        <div key={selected} className="ch-topic-step">
          <div className="ch-filter-no">{index(selected)}<span> / 05</span></div>
          <h3>{step.question}</h3>
          <p>{step.example}</p>
          <p className="ch-topic-task"><b>动手做</b>{step.task}</p>
        </div>
      </div>
    </div>
  </section>
}
function Team() {
  return <section className="ch-page ch-team">
    <Heading en="BUILD YOUR DREAM TEAM" title="把互补的能力放进同一个团队"/>
    <div className="ch-team-body">
      <section className="ch-team-facts" aria-labelledby="team-eligibility">
        <h3 id="team-eligibility">官方组队要求</h3>
        <dl>
          <div><dt>每队学生</dt><dd>2–5 <span>人</span></dd></div>
          <div><dt>学生年龄</dt><dd>13–18 <span>岁</span></dd></div>
          <div><dt>团队教练</dt><dd>1 <span>名</span></dd><dd className="ch-coach-age">年龄超过 18 岁</dd></div>
        </dl>
        <a href="https://conrad.spacecenter.org/wp-content/uploads/2026/08/2026-2027-Conrad-Challenge-Student-Guide-Official.pdf#page=3" target="_blank" rel="noopener noreferrer">2026–27 赛季学生指南 <span aria-hidden="true">↗</span></a>
      </section>
      <section className="ch-role-side" aria-labelledby="team-roles">
        <h3 id="team-roles">建议能力分工</h3>
        <p>成员可以兼任，每项工作明确一位负责人。</p>
        <ol className="ch-role-list">
          {roles.map((role, i) => <li key={role.code} style={{ '--ch-i': i } as CSSProperties}>
            <b className="ch-role-code">{role.code}</b>
            <div className="ch-role-name"><strong>{role.title}</strong><span lang="en">{role.fullName}</span></div>
            <p>{role.work}</p>
          </li>)}
        </ol>
      </section>
    </div>
  </section>
}
export function Challenge({n}:{n:number}){
  const pages=[QuestionCards,About,Transformations,SeasonTimelines,Categories,Topic,Team]
  const Page=pages[n-2]
  return Page ? <Page/> : null
}
