import { useState } from 'react'
import { TCHeading } from './shared'
import { StudioImage, type StudioSubject } from './StudioImage'
import './submissions.css'

const official = 'https://technovationchallenge.org/'
const guidelines = official + 'submission-guidelines/'
const divisions = ['Beginner', 'Junior', 'Senior'] as const
type Division = typeof divisions[number]

function Source({ href = guidelines, children = '官方提交指南' }: { href?: string; children?: string }) {
  return <a className="tcsub-source" href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Selector<T extends string>({ label, options, value, select }: {
  label: string; options: readonly T[]; value: T; select: (choice: T) => void
}) {
  return <div className="tcsub-selector" role="group" aria-label={label}>
    {options.map(item => <button key={item} type="button" aria-pressed={value === item}
      onClick={() => select(item)}>{item}</button>)}
  </div>
}

const formats = {
  '交互网页': ['Web App', '源码 ZIP ＋ 在线网址', '提供可直接操作核心功能的在线网页，并附源码压缩包。'],
  '编程硬件': ['Coded Hardware', '源码 ZIP 或项目链接', '机器人或传感设备可提交源码压缩包或项目网址。视频中展示输入与设备响应。'],
  '积木编程': ['Block Programming', '工程文件或平台链接', 'App Inventor 提交 .aia。Thunkable 提交项目详情链接。仅 Beginner 可提交 Scratch 项目页。'],
} as const
type Format = keyof typeof formats
const formatImages: Record<Format,StudioSubject> = {交互网页:'web',编程硬件:'hardware',积木编程:'blocks'}

function Manifest() {
  const [format, setFormat] = useState<Format>('交互网页')
  const [en, artifact, explanation] = formats[format]
  const checklist = [
    ['项目登记', '确认参赛组别、团队信息与项目名称。'],
    ['技术作品', '开发交互式网页、App、AI 工具或编程硬件，按作品类型提交源代码、可访问链接或两者。', '计算机科学 · 工程与设计 · 数据分析 · 编程与 AI 应用 · 原型验证'],
    ['项目视频', '用 4 分钟以内的视频展示真实问题、方案开发、用户反馈、迭代过程和运行效果。', '英文表达 · 视觉传播 · 项目叙事 · 演示与证据整合'],
    ['英文书面材料', '说明研究与开发过程、伦理考量和学习反思。Junior 补充用户推广方案，Senior 补充商业画布。', '研究方法 · 社会科学 · 商业分析 · 英文写作 · 批判性思维'],
  ]
  return <section className="tc-paper tcsub-page">
    <TCHeading kicker="SUBMISSION GUIDELINES" title="数字作品与提交清单" lead="用代码或 AI 解决一个社区问题，并邀请真实用户试用。每支团队通过官方平台提交一套材料。"/>
    <div className="tcsub-manifest">
      <div className="tcsub-file-list">{checklist.map(([name, desc, skills], i) =>
        <div key={name} className="tcsub-file"><span className="tcsub-file-index">{String(i + 1).padStart(2, '0')}</span>
          <div><h2>{name}</h2><p>{desc}</p>
            {skills && <p className="tcsub-skills"><b>学科与技能</b>{skills}</p>}
          </div></div>)}</div>
      <div className="tcsub-specimen">
        <h2>你的作品要交什么文件？</h2>
        <Selector label="技术作品形态" options={Object.keys(formats) as Format[]} value={format} select={setFormat}/>
        <div className="tcsub-format-body"><StudioImage subject={formatImages[format]}/>
        <div className="tcsub-format-result" key={format}>
          <span lang="en">{en}</span><h3>{artifact}</h3><p>{explanation}</p>
        </div></div>
        <p className="tcsub-tip">提交前，用访客身份测试链接。如需登录，可附演示账号和操作说明。</p>
      </div>
    </div>
    <div className="tcsub-footer"><Source/></div>
  </section>
}

const scenes = [
  ['00:00–00:35', '用户与问题', '用一段用户经历说明问题从何而来。'],
  ['00:35–01:50', '让产品运行', '录下实际操作，解释关键功能和技术选择。'],
  ['01:50–03:10', '展示改动', '把用户反馈、版本差异与调试过程放在一起。'],
  ['03:10–04:00', '验证影响', '用测试结果说明成效，再交代下一步计划。'],
]
const videoGuidance: Record<Division, string> = {
  Beginner: '演示 1–2 个关键功能，说明为什么选择这些工具。展示用户怎样试用，以及团队下一步想改进什么。',
  Junior: '关联一个 SDG，展示目标用户的反馈、至少两轮迭代和调试过程，用测试数据验证改进效果。',
  Senior: '关联一个 SDG，解释问题的系统性成因与利益相关者。展示商业模式、至少两轮迭代及验证证据。',
}

function Video() {
  const [division,setDivision] = useState<Division>('Junior')
  const [scene,setScene] = useState(1)
  return <section className="tc-wine tcsub-page tcsub-video">
    <TCHeading kicker="PROJECT VIDEO" title="四分钟项目视频：从议题到影响" lead="一支视频同时讲清问题与技术。可上传至 YouTube 或 Vimeo，设置为公开或凭链接可看。"/>
    <div className="tcsub-video-grid"><div className="tcsub-edit">
      <div className="tcsub-edit-header"><strong>04<span>:</span>00</strong><div><b>视频时长上限</b><p>下方为课堂分镜建议，可根据作品调整。</p></div></div>
      <ol className="tcsub-scenes" aria-label="项目视频分镜">{scenes.map(([time, name, desc],i) =>
        <li key={time}><button type="button" aria-pressed={scene===i} onClick={()=>setScene(i)}>
          <span className="tcsub-time">{time}</span><strong>{name}</strong><small>{desc}</small>
        </button></li>)}</ol>
    </div>
    <StudioImage subject={(['fieldnotes','storyboard','evidence','portfolio'] as const)[scene]}/></div>
    <div className="tcsub-video-focus">
      <Selector label="视频各组侧重点" options={divisions} value={division} select={setDivision}/>
      <p key={division}>{videoGuidance[division]}</p>
    </div>
    <section className="tcsub-impact">
      <h2>社会责任与全球视野 <span lang="en">Social Responsibility &amp; Global Citizenship</span></h2>
      <p>围绕一个联合国可持续发展目标（SDG），调研社区或环境问题。让真实用户试用技术方案，验证哪些变化可以持续。</p>
      <ul aria-label="可关联的申请维度">
        <li>社区参与 <span>Community Engagement</span></li>
        <li>社会影响 <span>Social Impact</span></li>
        <li>全球视野 <span>Global Citizenship</span></li>
        <li>环境责任 <span>Environmental Stewardship</span></li>
      </ul>
    </section>
    <div className="tcsub-footer"><span>非英语配音须配英文字幕。英语配音也建议加字幕。</span><Source/></div>
  </section>
}

type WritingRow = readonly [string, string, string]
const written: Record<Division, WritingRow[]> = {
  Beginner: [
    ['项目简介', '100 词', '写出用户遇到的问题，以及产品如何帮助他们。'],
    ['安全设计', '150 词', '说明设计如何保护使用者与环境。'],
    ['资源说明', '列出来源', '记录获得的人员支持、网站、工具和其他资源。'],
    ['学习反思', '200 词', '回顾一次挑战、学会的技能，以及下次会怎样改。'],
  ],
  Junior: [
    ['项目简介', '100 词', '界定问题、目标用户及解决方案。'],
    ['伦理与核验', '150 / 100 词', '分别回答至少两项伦理考量，以及核查信息的具体例子。'],
    ['资源说明', '列出来源', '说明各项工具、资料和 AI 系统的贡献与限制。'],
    ['用户采纳', '各 300 词', '分两题说明测试人数、反馈与调整，以及第一年的用户推广计划。'],
    ['学习反思', '200 词', '说明理解如何改变、解决过的难题和最重要的收获。'],
  ],
  Senior: [
    ['项目简介', '100 词', '界定问题并说明技术方案。'],
    ['伦理与核验', '150 / 100 词', '分别说明至少两项伦理考量，以及如何核验信息和 AI 输出。'],
    ['资源说明', '列出来源', '列出使用的工具、资料与 AI 系统，说明用途和局限。'],
    ['学习反思', '200 词', '解释团队的认识、技能和决策怎样发生变化。'],
    ['商业画布', 'DOC / PDF', '呈现价值主张、市场、竞争、获客方式、成本与收入来源。'],
  ],
}
const evidence: Record<Division, [string,string,string]> = {
  Beginner: ['访问过谁？', '保留用户尝试功能时的观察和反馈。', '记录一次改动，并说明它回应了哪条反馈。'],
  Junior: ['如何证明改动有效？', '保留至少两轮版本、反馈与测试指标。', '展示一次调试过程，比较改动前后的表现。'],
  Senior: ['技术效果能否持续？', '用至少两轮测试和指标检验技术成效。', '在画布中说明采纳过的专业意见，用市场数据支持成本和收入假设。'],
}

function Writing() {
  const [division, setDivision] = useState<Division>('Junior')
  const [prompt,first,second] = evidence[division]
  return <section className="tc-paper tcsub-page tcsub-written-page">
    <TCHeading kicker="WRITTEN COMPONENTS" title="英文材料与评审证据" lead="按团队年龄组核对每道题的英文词数上限，把每项结论对应到可查证的记录。"/>
    <Selector label="英文材料组别" options={divisions} value={division} select={setDivision}/>
    <div className="tcsub-writing" key={division}>
      <table className="tcsub-writing-table">
        <thead><tr><th scope="col">英文材料</th><th scope="col">上限或格式</th><th scope="col">应说明什么</th></tr></thead>
        <tbody>{written[division].map(([name,format,desc]) => <tr key={name}><th scope="row">{name}</th><td>{format}</td><td>{desc}</td></tr>)}</tbody>
      </table>
      <aside className="tcsub-evidence">
        <StudioImage subject={division==='Beginner'?'feedback':division==='Junior'?'evidence':'business'}/><h2>{prompt}</h2>
        <p>{first}</p><p>{second}</p>
        <Source href={official + division.toLowerCase() + '-rubric/'}>{division + ' 官方评分表'}</Source>
      </aside>
    </div>
    <div className="tcsub-footer"><span>使用 AI 时，书面披露工具名称、使用环节，以及学生的核查或改进。</span><Source/></div>
  </section>
}

const tracks = ['Girls Track', 'Co-ed / Mixed Track'] as const
function Awards() {
  const [track, setTrack] = useState<typeof tracks[number]>('Girls Track')
  const girls = track === 'Girls Track'
  return <section className="tc-paper tcsub-page tcsub-awards">
    <TCHeading kicker="GLOBAL JUDGING & AWARDS" title="全球评审与奖项" lead="首轮通过线上评审或区域路演选出半决赛团队。半决赛统一在线评审，选出地区荣誉团队与全球决赛入围团队。"/>
    <Selector label="查看赛道奖项" options={tracks} value={track} select={setTrack}/>
    <div className="tcsub-award-body"><div className="tcsub-prizes" key={track}>
      <article><span className="tcsub-eyeline">Regional Honors</span><h2>地区荣誉</h2><strong className="tcsub-prize-amount">$250<small> / 人</small></strong>
        <p>两条通道共 30 队。非洲、亚洲与大洋洲、欧洲、北美、拉丁美洲五区，在各通道每个年龄组各评出 1 队，赛程止于半决赛。</p></article>
      <article><span className="tcsub-eyeline">Global Finalists</span><h2>全球决赛入围</h2><strong className="tcsub-prize-amount">$500<small> / 人</small></strong>
        <p>{girls ? '共 15 队。Beginner 3 队来自不同地区。Junior 五区各 1 队。Senior 五区各 1 队，另有 2 个不限地区名额。入围者获峰会交通与食宿支持。' : '本届为首季。决赛队伍总数及各地区名额，将在 2027 年 5 月提交截止后确定。'}</p></article>
      <article className="tcsub-top-prize"><span className="tcsub-eyeline">{girls ? 'Grand Prize' : 'Additional Honors'}</span><h2>{girls ? '全球大奖' : '后续荣誉'}</h2>
        <strong className={girls ? 'tcsub-prize-amount' : 'tcsub-prize-pending'}>{girls ? <>$750<small> / 人</small></> : '待公布'}</strong>
        <p>{girls ? '在 World Summit 评出 3 队，每个年龄组 1 队。大奖成员按 750 美元领取，其余 12 支决赛队按 500 美元领取。' : '是否设立决赛入围以外的荣誉，预计于 2027 年 6 月或 7 月确定。World Summit 的参会席位本季面向 Girls Track 决赛团队。'}</p></article>
    </div>
    <StudioImage subject="judging" label="评审与官方赛事现场" photoIds={['judge-panel','summit-pitch','student-medals']}/></div>
    <div className="tcsub-footer"><span>金额均为每位获奖学生的美元教育津贴。</span><Source href={official+'award-structure/'}>官方奖项说明</Source></div>
  </section>
}

export function Submissions({page}:{page:number}) {
  if(page === 6) return <Manifest/>
  if(page === 7) return <Video/>
  if(page === 8) return <Writing/>
  return <Awards/>
}
