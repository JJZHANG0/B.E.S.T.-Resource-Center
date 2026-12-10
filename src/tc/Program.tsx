import { useState } from 'react'
import { TCHeading } from './shared'
import { StudioImage, type StudioSubject } from './StudioImage'
import './program.css'

const guidance = [
  { level: 'Beginner', focus: '把功能展示清楚', evidence: '请一位目标用户完成一个任务，记录哪里顺利、哪里需要帮助，再用原型演示关键功能。' },
  { level: 'Junior', focus: '用反馈推动迭代', evidence: '把至少两轮测试的反馈和修改一一对应。说明用户为什么愿意采用方案，以及用什么指标检验改动。' },
  { level: 'Senior', focus: '解释系统与商业逻辑', evidence: '在至少两轮迭代基础上，分析利益相关者之间的关系，说明技术取舍、市场需求和运营成本。' },
]

function Mentorship() {
  const [level, setLevel] = useState(0)
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="07 / MENTORSHIP" title="学生主导，导师怎样参与？" lead="从第一份访谈记录到最后一次演示，每项设计决定都由团队作出，并留下判断依据。"/>
    <div className="tcp-mentor-practice"><div className="tcp-roles">
      <article><span className="tcp-eyebrow">STUDENT TEAM</span><h3>学生做决定</h3><p>界定问题，选择技术，亲自开发、测试，用自己的语言解释作品与证据。</p></article>
      <article><span className="tcp-eyebrow">MENTOR</span><h3>导师提问题</h3><p>讲解方法，示范工具，提供资源。在学生提交阶段成果后，帮助检查证据是否支持结论。</p></article>
      <article><span className="tcp-eyebrow">PROJECT LOG</span><h3>过程有记录</h3><p>保留访谈原话、原型版本、测试结果和修改原因，注明引用资料与 AI 工具的使用环节。</p></article>
    </div>
    <StudioImage subject={(['feedback','evidence','business'] as const)[level]}/></div>
    <div className="tcp-guidance">
      <div><span className="tcp-eyebrow">按组别查看指导重点</span><div className="tcp-switch" role="group" aria-label="指导组别">
        {guidance.map((item,i)=><button key={item.level} type="button" aria-pressed={level===i} onClick={()=>setLevel(i)}>{item.level}</button>)}
      </div></div>
      <div aria-live="polite"><h3>{guidance[level].focus}</h3><p>{guidance[level].evidence}</p></div>
    </div>
  </section>
}

function Schedule() {
  const [cohort, setCohort] = useState(0)
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="08 / TRAINING PLAN" title="两个开班月份，同一套课程" lead="任选一期参加。两期均安排 4 次线上课，再用 2 天线下集训练习开发、测试和展示。"/>
    <div className="tcp-schedule">
      <div className="tcp-cohorts"><div className="tcp-months" role="group" aria-label="开班方案">
        {['1 月','3 月'].map((month,i)=><button key={month} type="button" aria-pressed={i===cohort} onClick={()=>setCohort(i)}><small>方案 {i===0?'A':'B'}</small><strong>{month}</strong><span>2027 年开班</span></button>)}
      </div><div className="tcp-cohort-body"><div className="tcp-cohort-note" aria-live="polite"><h3>{cohort===0?'1 月开班准备':'3 月冲刺准备'}</h3><p>{cohort===0?'建议先记录身边反复出现的问题，想一想哪些人能帮助团队了解真实需求。':'课期紧凑，建议开班前完成平台注册、组队与初步选题，并提前预约目标用户访谈。'}</p></div><StudioImage subject="planner"/></div></div>
      <div className="tcp-hours">
        <div className="tcp-hour-top"><span className="tcp-eyebrow">课程总时长</span><div><b>28</b><span>小时</span></div></div>
        <div className="tcp-chart" role="img" aria-label="14个单元，每单元2小时。4个线上单元、第一天线下5个单元、第二天线下5个单元。">{Array.from({length:14},(_,i)=><i key={i} className={i<4?'online':i<9?'first':'second'}/>)}</div>
        <dl className="tcp-hours-list"><div><dt><i/>线上课程</dt><dd>4 次 × 2 小时</dd><strong>8 小时</strong></div><div><dt><i/>线下第一天</dt><dd>5 单元 × 2 小时</dd><strong>10 小时</strong></div><div><dt><i/>线下第二天</dt><dd>5 单元 × 2 小时</dd><strong>10 小时</strong></div></dl>
      </div>
    </div>
    <p className="tcp-foot">具体上课日期、集训地点和休息安排，以项目方开课通知为准。</p>
  </section>
}

const modules = [
  { title:'线上准备', mode:'线上课程', start:1, rows:[
    ['发现社区问题','确定受影响的人群与使用场景，形成一份访谈提纲。'],
    ['开展用户研究','整理访谈记录，区分用户原话、团队观察与尚待验证的假设。'],
    ['界定最小可行产品','画出核心使用流程，选择要首先验证的一项关键功能。'],
    ['搭建开发环境','建立项目文件与版本记录，准备原型草图和测试任务。'],
  ] },
  { title:'集训第一天', mode:'线下集训', start:5, rows:[
    ['设计功能流程','明确输入、处理与输出，把原型拆成可以分别完成的任务。'],
    ['开发核心功能','实现一个能操作的核心流程，保留首版运行记录。'],
    ['联调与排错','记录可复现的问题、修改方法和调试结果。'],
    ['第一轮用户测试','请目标用户试用，记录任务完成情况及遇到的障碍。'],
    ['根据反馈改版','对照前后版本，说明团队接受哪些意见以及改动原因。'],
  ] },
  { title:'集训第二天', mode:'线下集训', start:10, rows:[
    ['复测与再次改版','请用户试用新版，记录仍待解决的问题和下一轮修改。'],
    ['分析项目效果','对照测试指标，按组别梳理使用价值、采纳条件或商业假设。'],
    ['准备英文材料','整理技术选择、迭代过程、引用与工具披露，写出英文初稿。'],
    ['录制产品演示','编写分镜，录制操作过程，为非英语讲解配上英文字幕。'],
    ['模拟评审与自检','按组别核对材料，试开代码、产品和视频链接，列出课后任务。'],
  ] },
]

function Curriculum() {
  const [stage, setStage] = useState(0)
  const group = modules[stage]
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="08 / LEARNING SEQUENCE" title="14 个单元，怎样推进一个项目？" lead="以下是依据参赛任务整理的参考教学安排，每个单元 2 小时。实际课序可按团队进度调整。"/>
    <div className="tcp-curriculum">
      <div className="tcp-stage-visual"><div className="tcp-stage-buttons" role="group" aria-label="选择教学阶段">{modules.map((item,i)=><button type="button" key={item.title} aria-pressed={stage===i} onClick={()=>setStage(i)}><span>单元 {String(item.start).padStart(2,'0')}–{String(item.start+item.rows.length-1).padStart(2,'0')}</span><strong>{item.title}</strong><small>{item.rows.length*2} 小时</small></button>)}</div>
      <StudioImage subject={(['lab','hardware','storyboard'] as const)[stage]}/></div>
      <div className="tcp-lesson-list" aria-live="polite"><div className="tcp-lesson-header"><span>单元</span><span>训练任务</span><span>课堂产出</span></div>
        <ol start={group.start}>{group.rows.map(([name,outcome],i)=><li key={name}><b>{String(i+group.start).padStart(2,'0')}</b><strong>{name}</strong><span>{outcome}</span></li>)}</ol>
      </div>
    </div>
  </section>
}

const outcomes = [
  ['可运行作品','核心流程可演示，代码或项目链接可访问，必要时附体验说明。'],
  ['用户与版本记录','每条关键反馈能追溯到测试；每次改动有前后版本和理由。'],
  ['英文书面材料','按所在组别整理英文稿，列清资料来源、AI 工具和学生贡献。'],
  ['项目视频与自检表','形成产品演示视频初稿，核查时长、英文字幕需求和访问权限。'],
]

const outcomeSamples: {image:StudioSubject;check:string}[] = [
  {image:'portfolio',check:'把作品链接发给一位新用户，请对方独立完成核心任务。'},
  {image:'evidence',check:'选一条用户反馈，找到对应的旧版本、修改说明以及复测结果。'},
  {image:'feedback',check:'圈出一项关键结论，检查能否在访谈、测试或资料来源里找到依据。'},
  {image:'storyboard',check:'从头播放一次，检查时长、演示画面、英文字幕及链接权限。'},
]

function Deliverables() {
  const [selected,setSelected]=useState(0)
  const sample=outcomeSamples[selected]
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="08 / DELIVERABLES" title="集训结束，团队带走什么？" lead="点选一项成果，查看如何验收。离开集训前，团队应明确下一轮用户测试与提交任务。"/>
    <div className="tcp-deliverables">
      <div className="tcp-outcomes" role="group" aria-label="选择团队成果">{outcomes.map(([title,body],i)=>
        <button key={title} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>
          <b>{String(i+1).padStart(2,'0')}</b><span><strong>{title}</strong><small>{body}</small></span><i aria-hidden="true">↗</i>
        </button>)}</div>
      <aside className="tcp-sample"><StudioImage subject={sample.image}/><div key={selected} className="tcp-sample-check" aria-live="polite"><b>验收方法</b><p>{sample.check}</p></div></aside>
    </div>
    <div className="tcp-followup"><p><strong>学生课后任务</strong>按分工完成调研、编码及材料修改，复核后提交。</p><p><strong>家庭配合</strong>协调时间、访谈场地及监护人同意，让学生亲自提问与测试。</p></div>
  </section>
}

const prepQuestions: {title:string;image:StudioSubject;photo:string;prompt:string}[] = [
  {title:'观察现场',image:'fieldnotes',photo:'team-work',prompt:'在学校或社区记录一个反复出现的困难。写下出现的时间、地点，以及当时发生了什么。'},
  {title:'预约访谈',image:'feedback',photo:'booth-exchange',prompt:'找到一位亲历者，征得同意后预约一次短访谈，请对方回忆最近一次遇到这个问题的过程。'},
  {title:'练习原型',image:'lab',photo:'prototype-demo',prompt:'挑一个熟悉的工具，练习把一次点击或一条输入转成可见的结果，并录下一段操作。'},
]

function Recruitment() {
  const [step,setStep]=useState(0)
  const prep=prepQuestions[step]
  return <section className="tc-wine tcp-page tcp-recruit">
    <TCHeading kicker="09 / TEAM RECRUITMENT" title="精英战队招募" lead="本季计划招募五个课题方向的团队。方向公布前，可以先做以下准备。"/>
    <div className="tcp-recruit-body">
      <div className="tcp-open-count"><span>本季拟设</span><div><strong>05</strong><p>个课题方向</p></div><small>课题名称与研究内容待项目方公布。</small></div>
      <div className="tcp-prep"><h3>加入团队前，可以先做什么？</h3><div className="tcp-switch" role="group" aria-label="选择招募准备任务">
        {prepQuestions.map((item,i)=><button key={item.title} type="button" aria-pressed={step===i} onClick={()=>setStep(i)}>{item.title}</button>)}</div>
        <StudioImage subject={prep.image} photoIds={[prep.photo]} label="招募准备与 Technovation 官方活动现场"/><p key={step} aria-live="polite">{prep.prompt}</p>
      </div>
    </div>
  </section>
}

type Mentor = {name:string; field:string; focus:string; background:string; work:string}
const mentors: Mentor[] = [
  {name:'Mr. Z',field:'项目与商业',focus:'MVP 与创业孵化',background:'加州大学戴维斯分校计算机科学背景，项目经理、AI 全栈工程师。曾指导康莱德冠军与 Diamond Challenge 金奖团队。',work:'将学生的创意拆成用户问题、技术路线与验证任务，统筹原型开发、市场调研及路演准备。'},
  {name:'Mr. D',field:'计算与研究',focus:'全栈与分布式系统',background:'浙江大学计算机硕士，在国家电网与阿里云拥有十余年核心系统开发经验，参与企业级数据库和分布式架构设计。',work:'指导学生拆解软件架构与开发任务，建立可测试的功能流程。'},
  {name:'Mr. H',field:'工程与硬件',focus:'机器人控制与建模',background:'波士顿大学机械工程硕士，曾参与保时捷自动驾驶系统研发，研究柔性机器人及智能穿戴设备。',work:'结合 ROS、Python、工程仿真与嵌入式开发，指导从动力学建模到系统实现的过程。'},
  {name:'Mr. D',field:'工程与硬件',focus:'外骨骼与运动控制',background:'参与苹果产业链定制设备、下肢助力及康复外骨骼研发，具备结构设计、驱动控制与电子开发经验。',work:'指导学生将机械结构、动作需求与控制系统整合为可测试的硬件原型。'},
  {name:'Mr. L',field:'计算与研究',focus:'科研设计与课程研发',background:'华东理工大学硕士，在校期间发表 4 篇 SCI 论文、申请 2 项专利。曾任教育集团课程研发经理。',work:'将实验设计与 Python、Arduino、3D 建模等工具结合，指导数据记录和研究成果表达。'},
  {name:'Ms. C',field:'项目与商业',focus:'应用金融与商业路演',background:'新南威尔士大学应用金融与会计硕士，曾任汇丰银行高级投资顾问，具备金融分析与商业项目指导经验。',work:'指导学生梳理商业方案，说明市场、财务假设和产品价值，并组织路演表达。'},
  {name:'Mr. L',field:'工程与硬件',focus:'电路与机器人硬件',background:'思铺首席硬件开发工程师，参与扑翼飞行器、轮腿机器人研发，具有电路设计和机器人系统实现经验。',work:'从硬件架构与机械结构出发，指导设备装配、控制与整机验证。'},
  {name:'Mr. Q',field:'计算与研究',focus:'人工智能与交互设计',background:'康奈尔大学信息科学硕士，华盛顿大学大气科学与数据科学学士，曾参与 Amazon、Ecolab、网易传媒的 AI 与数据工程项目。',work:'指导计算机视觉、机器学习与人机交互项目，帮助学生制作可操作的演示原型。'},
  {name:'Mr. X',field:'工程与硬件',focus:'开源硬件与三维设计',background:'过程装备与控制工程专业，中级青少年信息科技教学老师，从事机器人编程、Arduino、ESP32 与 SolidWorks 教学。',work:'指导学生搭建开源硬件，完成三维模型与机器人功能验证。'},
  {name:'Mr. P',field:'项目与商业',focus:'商业建模与市场分析',background:'加州大学圣芭芭拉分校毕业，曾任投资分析师并参与企业 IPO 项目。曾任 IB 教师及 BPA 金奖教练。',work:'结合市场洞察、金融分析与商业课程，指导团队说明商业逻辑及战略选择。'},
  {name:'Ms. X',field:'项目与商业',focus:'科研转化与产品验证',background:'中国科学院大学硕士，曾参与国家级科研项目及产学研转化，具有科技项目孵化与商业化经验。',work:'指导团队沿着需求调研、方案设计、原型验证和路演表达推进。'},
  {name:'Mr. H',field:'计算与研究',focus:'信号处理与智能算法',background:'东南大学电磁场与微波技术博士研究生，研究方向涵盖雷达信号处理、电磁场与智能优化算法。',work:'帮助学生明确科研问题，设计可执行的实验路径，整理数据并表达研究成果。'},
  {name:'Mr. M',field:'工程与硬件',focus:'智能制造与嵌入式系统',background:'机械工程硕士、智能制造工程本科，参与国家级、省级及产业级科研项目，有嵌入式系统和工业智能检测实践。',work:'指导学生结合机器视觉、智能硬件和端云协同，开发可验证的工程原型。'},
  {name:'Mr. W',field:'工程与硬件',focus:'人工智能与仿生工程',background:'东华大学人工智能博士在读，具有机械工程硕士背景，指导过仿生机器人、无人机降噪与水下 ROV 等项目。',work:'结合人工智能、机械设计与实验设计，指导团队把工程问题转化为可操作的验证任务。'},
]
const facultyArt: Record<string,StudioSubject> = {'项目与商业':'business','计算与研究':'computing','工程与硬件':'engineering'}
const fields = Object.keys(facultyArt)

function Faculty() {
  const [selected, setSelected] = useState(0)
  const mentor=mentors[selected]
  const group=mentors.filter(item=>item.field===mentor.field)
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="10 / FACULTY" title="核心师资介绍" lead="按项目所需的指导方向选择导师，查看其专业背景与指导重点。"/>
    <div className="tcp-faculty-tabs" role="group" aria-label="导师方向">{fields.map(field=><button key={field} type="button" aria-pressed={field===mentor.field} onClick={()=>setSelected(mentors.findIndex(item=>item.field===field))}>{field}</button>)}</div>
    <div className="tcp-faculty-layout"><div className="tcp-roster" role="group" aria-label="选择导师">{group.map(item=><button key={item.focus} type="button" aria-pressed={mentor===item} onClick={()=>setSelected(mentors.indexOf(item))}><b>{item.name}</b><span>{item.focus}</span></button>)}</div>
      <article className="tcp-profile" aria-live="polite" aria-label="导师简介"><span className="tcp-eyebrow">{mentor.field}</span><h3>{mentor.name}</h3><h4>{mentor.focus}</h4><p>{mentor.background}</p><div><b>指导重点</b><p>{mentor.work}</p></div></article>
      <StudioImage subject={facultyArt[mentor.field]}/></div>
    <p className="tcp-foot">Ms. Z 的导师简介待补充。</p>
  </section>
}

export function Program({page}:{page:number}) {
  switch(page) {
    case 10: return <Mentorship/>
    case 11: return <Schedule/>
    case 12: return <Curriculum/>
    case 13: return <Deliverables/>
    case 14: return <Recruitment/>
    case 15: return <Faculty/>
    default: return null
  }
}
