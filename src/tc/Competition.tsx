import { useState } from 'react'
import { TCHeading } from './shared'
import { TCGallery } from './TCGallery'
import './competition.css'

const official = {
  impact: 'https://www.technovation.org/impact',
  history: 'https://www.technovation.org/about',
  partners: 'https://www.technovation.org/partner',
  competition: 'https://technovationchallenge.org/competition/',
  guide: 'https://technovationchallenge.org/submission-guidelines/',
  awards: 'https://technovationchallenge.org/award-structure/',
  eligibility: 'https://iridescentsupport.zendesk.com/hc/en-us/articles/115002714613-Eligibility-for-participation-students',
  platform: 'https://my.technovation.org/',
}

function Source({ href, children }: { href: string; children: string }) {
  return <a className="tc-comp-source" href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Switches({labels, selected, onSelect, controls, label}: {
  labels: readonly string[]; selected: number; onSelect: (value: number) => void; controls: string; label: string
}) {
  return <div className="tc-comp-switches" role="group" aria-label={label}>{labels.map((name,i)=>
    <button key={name} type="button" aria-controls={controls} aria-pressed={selected===i} onClick={()=>onSelect(i)}>{name}</button>
  )}</div>
}

const evidence = [
  {
    tab:'全球规模', title:'从工程教育走向全球创新社区',
    stats:[['160+', '国家和地区'], ['50 万', '历年触达人数'], ['2.5 万', '学生原型']],
    detail:'2006 年，航空航天工程师 Tara Chklovski 创立了 Technovation 的前身。2010 年，学生开始用手机应用解决社区问题，并学习如何让产品真正被采用。',
    images:['global-group','summit-pitch','prototype-demo'],
  },
  {
    tab:'赛季成果', title:'从报名到完成作品，学生走了多远？',
    stats:[['3.3 万', '女生注册'], ['1.1 万', '学生组队开发'], ['3,200', '技术解决方案']],
    detail:'2025 年，来自 120 个国家的女生报名。团队完成了人工智能及其他技术作品，志愿者贡献了 13.6 万小时。以上数字均来自主办方当季影响报告。',
    images:['prototype-demo','student-explains','student-medals'],
  },
  {
    tab:'行业参与', title:'行业伙伴如何参与项目？',
    stats:[['2017', 'Google 承办峰会'], ['2018', 'Google 开始支持 AI 课程'], ['1,000+', 'EY 专业人士参与']],
    detail:'Google 承办过 World Summit，并支持 AI 课程开发。安永（EY）的专业人士担任导师或评委，学生因此有机会向从业者解释自己的设计与技术取舍。',
    images:['judge-panel','booth-exchange','summit-pitch'],
  },
]

function Background() {
  const [selected,setSelected]=useState(0)
  const entry=evidence[selected]
  return <section className="tc-paper tc-comp-slide">
    <TCHeading kicker="01 / BACKGROUND" title="认识 Technovation Challenge" lead="这项全球科技创新与创业挑战面向 8–18 岁学生。团队围绕社区问题开发软件、AI 应用或可编程硬件，用原型和真实用户反馈接受评审。"/>
    <div className="tc-comp-layout">
      <div className="tc-comp-info">
        <Switches labels={evidence.map(item=>item.tab)} selected={selected} onSelect={setSelected} controls="tc-impact-evidence" label="查看赛事影响"/>
        <div key={selected} id="tc-impact-evidence" className="tc-comp-evidence tc-comp-enter" aria-live="polite">
          <h2>{entry.title}</h2>
          <dl className="tc-comp-stats">{entry.stats.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p>{entry.detail}</p>
        </div>
      </div>
      <TCGallery ids={entry.images} label="Technovation 活动现场" className="tc-comp-gallery"/>
    </div>
    <footer className="tc-comp-sources"><Source href={official.impact}>全球影响报告</Source><Source href={official.history}>组织沿革</Source><Source href={official.partners}>合作伙伴</Source></footer>
  </section>
}

const reasons = [
  {
    tab: '项目实践', images: ['team-work', 'prototype-demo', 'summit-pitch'],
    points: [
      ['研究真实问题', '查阅资料、实地观察，通过访谈和问卷了解用户需求。把生活中的观察转化为可以验证的研究问题。'],
      ['产品开发与验证', '用编程、AI、建模或硬件设计搭建原型，邀请真实用户试用。根据反馈改进功能，展示作品如何解决问题。'],
      ['国际化项目经历', '按 TC 赛季要求准备技术作品与英文材料。符合资格并完成提交的团队可进入国际竞赛评审流程。'],
    ],
  },
  {
    tab: '综合提升', images: ['student-explains', 'booth-exchange', 'judge-panel'],
    points: [
      ['学科知识拓展', '从课题出发，结合物理、化学、生物与计算机科学知识。引入商业和社会科学视角，分析用户需求与应用场景。'],
      ['综合能力提升', '按分工练习调研、编程建模、交互与视觉设计、商业分析和写作。通过协调进度与分工，学习团队协作和项目管理。'],
      ['申请背景丰富', '整理个人贡献、成果与反思，作为活动列表、简历和文书素材。参赛、获奖及领导经历按实际情况呈现。'],
    ],
  },
]

function Value() {
  const [selected,setSelected]=useState(0)
  const reason=reasons[selected]
  return <section className="tc-wine tc-comp-slide tc-comp-value">
    <TCHeading kicker="02 / WHY TAKE PART" title="为什么值得参加？" lead="从真实问题出发，完成跨学科创新小组科研，积累专业探索、项目实践与申请素材。"/>
    <div className="tc-comp-layout">
      <div className="tc-comp-info">
        <Switches labels={reasons.map(item=>item.tab)} selected={selected} onSelect={setSelected} controls="tc-reason" label="切换能力主题"/>
        <div key={selected} id="tc-reason" aria-live="polite" className="tc-comp-reasons tc-comp-enter">
          {reason.points.map(([title,body],i)=><article key={title}>
            <span>0{i+1}</span><h2>{title}</h2><p>{body}</p>
          </article>)}
        </div>
      </div>
      <TCGallery ids={reason.images} label="从用户研究到路演" className="tc-comp-gallery"/>
    </div>
    <footer className="tc-comp-sources"><Source href={official.competition}>全球评审流程</Source><Source href={official.guide}>作品提交指南</Source><Source href={official.awards}>奖项与教育津贴</Source></footer>
  </section>
}

const judgingDates = [
  {date:'05.11 – 06.07',title:'首轮评审',detail:'团队根据所在地参加线上评审或地区路演。评委按年龄组、通道及相应评分标准审阅作品。',images:['judge-panel','student-explains']},
  {date:'06.14',title:'半决赛名单',detail:'主办方公布半决赛入围团队。核对团队名称及所在通道，留意官方通知。',images:['global-group','team-work']},
  {date:'06.15 – 06.28',title:'线上半决赛',detail:'半决赛采用线上评审，评委从入围作品中评选全球决赛团队及地区荣誉团队。',images:['judge-panel','prototype-demo']},
  {date:'07 月',title:'全球线上庆典',detail:'在面向参赛者与志愿者的线上庆典中，主办方公布决赛入围及地区荣誉名单。',images:['student-medals','global-group']},
  {date:'日期待公布',title:'World Summit',detail:'Girls 通道决赛团队在峰会上向评委展示作品、角逐大奖。举办日期和地点待主办方公布。',images:['summit-pitch','booth-exchange']},
]

function Timeline() {
  const [selected,setSelected]=useState(0)
  const stage=judgingDates[selected]
  return <section className="tc-paper tc-comp-slide tc-comp-calendar">
    <TCHeading kicker="03 / SEASON CALENDAR" title="2026–2027 竞赛时间线" lead="2026 年 10 月开放报名。官方建议在 2027 年 2 月 10 日前启动项目，给开发和测试预留约 12 周。"/>
    <div className="tc-comp-layout">
      <div className="tc-comp-info">
        <div className="tc-comp-deadlines">
          <div><h3>学生、导师及团队注册截止</h3><p><strong>03.12</strong><b>07:59</b><span>北京时间</span></p><small>（2027 年 3 月 11 日 23:59 UTC）</small></div>
          <div><h3>作品提交截止</h3><p><strong>05.06</strong><b>08:00</b><span>北京时间</span></p><small>（2027 年 5 月 5 日 17:00 PDT）</small></div>
        </div>
        <div role="group" aria-label="逐项查看评审日程" className="tc-comp-judging">{judgingDates.map(({date,title},i)=>
          <button type="button" key={title} aria-pressed={i===selected} aria-controls="tc-stage-detail" onClick={()=>setSelected(i)}><span>{date}</span><strong>{title}</strong></button>)}</div>
        <div id="tc-stage-detail" aria-live="polite" className="tc-comp-stage-detail tc-comp-enter" key={selected}><b>{stage.title}</b><p>{stage.detail}</p></div>
        <p className="tc-comp-coaching"><strong>3 月冲刺班</strong> 开班前建议完成注册、组队和选题。约 1 个月集中完成核心科研实践，再按 5 月提交节点完善材料。</p>
      </div>
      <TCGallery ids={stage.images} label="历届活动影像" className="tc-comp-gallery"/>
    </div>
    <div className="tc-comp-plans" aria-label="重点推荐">
      <article><h3>G11 下学期</h3><p>完成一次科研与创新实践，记录个人贡献，为本科申请积累素材。</p></article>
      <article><h3>G10–G11 夏校申请</h3><p>按意向专业选题，结合截止日期准备阶段成果。截止较早可优先考虑 1 月班。</p></article>
      <article><h3>国际考试规划</h3><p>提前安排用户测试与材料提交，为 5–6 月大考留出复习时间。</p></article>
    </div>
    <footer className="tc-comp-sources"><Source href={official.competition}>查看官方赛历</Source></footer>
  </section>
}

const eligibilityTabs = ['年龄与通道','组队与注册','学生与导师']
const eligibilityImages = [['booth-exchange','global-group'],['team-work','student-explains'],['prototype-demo','team-work']]

function Eligibility() {
  const [tab,setTab]=useState(0)
  return <section className="tc-paper tc-comp-slide tc-comp-eligibility">
    <TCHeading kicker="04 / ELIGIBILITY" title="谁可以参加，如何组队？" lead="8–18 岁可参赛，每队 1–5 人，每位学生限加入一支队伍。本项目重点面向 13–18 岁的 Junior 与 Senior 组，按队伍构成匹配通道。"/>
    <div className="tc-comp-layout">
      <div className="tc-comp-info">
        <Switches labels={eligibilityTabs} selected={tab} onSelect={setTab} controls="tc-comp-guide" label="参赛要求主题"/>
        <div className="tc-comp-guide tc-comp-enter" id="tc-comp-guide" aria-live="polite" key={tab}>
          {tab===0 && <>
            <h2>按最年长队员在 2027 年 8 月 1 日的年龄分组</h2>
            <dl className="tc-comp-ages">{[['Beginner','8–12'],['Junior','13–15'],['Senior','16–18']].map(([group,age])=><div key={group}><dt>{group}</dt><dd>{group==='Beginner'?age:<strong>{age}</strong>}<small> 岁</small></dd></div>)}</dl>
            <div className="tc-comp-row"><b>Girls Track</b><p>面向女生团队，也欢迎希望在女性认同环境中参赛的非二元性别、性别流动及跨性别成员。</p></div>
            <div className="tc-comp-row"><b>Co-ed / Mixed</b><p>面向混合团队或男生团队。两条通道分别评审，同一年龄组按相同要求提交。</p></div>
          </>}
          {tab===1 && <>
            <h2>每位队员都要完成个人注册</h2>
            <div className="tc-comp-row"><b>组建团队</b><p>可跨校、跨国组队，通过当地 Chapter、Club 或线上参与。<strong className="tc-comp-free">官方课程、注册及提交免费</strong>本项目的辅导安排另行说明。</p></div>
            <div className="tc-comp-row"><b>个人资料</b><p>在官方平台填写所在地、年龄等信息，完成家长同意流程，并核对团队成员名单。</p></div>
            <div className="tc-comp-row"><b>监护人同意</b><p>年龄基准日未满 16 岁的学生，填写姓名、照片、位置等可识别信息前，须先取得监护人同意。</p></div>
            <Source href={official.platform}>前往官方注册平台</Source>
          </>}
          {tab===2 && <>
            <h2>每位学生都能解释自己的关键贡献</h2>
            <div className="tc-comp-row"><b>学生完成</b><p>提出问题，做设计与技术决策，开发产品、分析试用结果，亲自撰写并提交作品。</p></div>
            <div className="tc-comp-row"><b>导师支持</b><p>讲解方法、推荐资源，对已有作品给反馈。参赛交付物的设计、开发与写作由学生承担。</p></div>
            <div className="tc-comp-row"><b>披露 AI 使用</b><p>列出工具、使用环节，以及团队如何验证、修改或发展生成结果。同步注明代码库、数据等来源。</p></div>
          </>}
        </div>
      </div>
      <TCGallery ids={eligibilityImages[tab]} label="团队与项目现场" className="tc-comp-gallery"/>
    </div>
    <footer className="tc-comp-sources"><Source href={official.eligibility}>官方参赛资格</Source><Source href={official.guide}>组别与注册</Source><Source href={official.competition}>诚信准则</Source></footer>
  </section>
}

export function Competition({page}:{page:number}) {
  if(page===2) return <Background/>
  if(page===3) return <Value/>
  if(page===4) return <Timeline/>
  return <Eligibility/>
}
