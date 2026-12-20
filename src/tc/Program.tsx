import { useState } from 'react'
import { TCHeading } from './shared'
import { StudioImage, type StudioSubject } from './StudioImage'
import { TCGallery } from './TCGallery'
import './program.css'

const roles = [
  { label:'STUDENT TEAM', title:'学生主导实践', tasks:[
    '访谈用户，分析资料与需求', '分配研究、技术与设计任务', '亲自设计并开发原型',
    '测试功能，按反馈改进方案', '撰写文档，录制视频并解释决策',
  ] },
  { label:'MENTOR', title:'导师方法指导', tasks:[
    '引导学生明确研究问题', '教授调研方法，示范工具操作', '提供学习资料与技术资源',
    '点评阶段成果，检查验证方法', '指导学生用证据解释结论',
  ] },
  { label:'PROJECT LOG', title:'全过程证据', tasks:[
    '团队研究日志与个人任务工时', '原型版本与修改依据', '用户反馈与测试数据',
    '资料引用与 AI 工具使用记录', '个人贡献、协作与学习反思',
  ] },
]

const guidance = [
  { level: 'Beginner', focus: '把功能展示清楚', evidence: '请一位目标用户完成一个任务，记录哪里顺利、哪里需要帮助，再用原型演示关键功能。' },
  { level: 'Junior', focus: '从用户需求到产品推广', evidence: '调研需求，邀请用户试用，记录至少两轮原型迭代。根据反馈说明产品如何改进、怎样推广给更多用户。' },
  { level: 'Senior', focus: '从系统分析到商业画布', evidence: '分析问题成因与利益相关者，完成至少两轮迭代和技术验证。用商业画布说明市场与成本，记录个人决策和贡献。' },
]

function Mentorship() {
  const [level, setLevel] = useState(1)
  return <section className="tc-paper tcp-page">
    <TCHeading kicker="07 / MENTORSHIP" title="学生主导，导师怎样参与？" lead="学生按分工完成研究、技术作品、文档和视频。导师示范方法、点评阶段成果，每位学生都要能解释自己的决定。"/>
    <div className="tcp-mentor-practice"><div className="tcp-roles">
      {roles.map(role=><article key={role.label}>
        <span className="tcp-eyebrow">{role.label}</span><h3>{role.title}</h3>
        <ul>{role.tasks.map(task=><li key={task}>{task}</li>)}</ul>
      </article>)}
    </div>
    <StudioImage subject={(['feedback','evidence','business'] as const)[level]} caption="研究记录与原型示例"/></div>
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
  return <section className="tc-paper tcp-page tcp-plan">
    <TCHeading kicker="08 / TRAINING PLAN" title="两期开班，同一套完整科研实践" lead="任选一期，用约 1 个月集中推进核心课题。通过 28 小时线上与线下指导，围绕真实议题开发可运行产品，整理个人科研记录。"/>
    <div className="tcp-schedule">
      <div className="tcp-cohorts"><div className="tcp-months" role="group" aria-label="开班方案">
        {['1 月','3 月'].map((month,i)=><button key={month} type="button" aria-pressed={i===cohort} onClick={()=>setCohort(i)}><small>方案 {i===0?'A':'B'}</small><strong>{month}</strong><span>2027 年开班</span></button>)}
      </div><div className="tcp-cohort-body"><div className="tcp-cohort-note" aria-live="polite"><h3>{cohort===0?'1 月班':'3 月班'}</h3><p>{cohort===0?'适合希望尽早启动、提前积累申请素材的学生。可对照夏校截止日期安排阶段成果。':'适合春季集中实践、为后续考试预留时间的学生。建议提前完成注册、组队与选题。'}</p></div><StudioImage subject="planner"/></div></div>
      <div className="tcp-hours">
        <div className="tcp-hour-top"><span className="tcp-eyebrow">课程总时长</span><div><b>28</b><span>小时</span></div></div>
        <div className="tcp-chart" role="img" aria-label="14个单元，每单元2小时。4个线上单元、第一天线下5个单元、第二天线下5个单元。">{Array.from({length:14},(_,i)=><i key={i} className={i<4?'online':i<9?'first':'second'}/>)}</div>
        <dl className="tcp-hours-list"><div><dt><i/>线上课程</dt><dd>4 次 × 2 小时</dd><strong>8 小时</strong></div><div><dt><i/>线下集训</dt><dd>2 天 × 10 小时</dd><strong>20 小时</strong></div></dl>
      </div>
    </div>
    <ol className="tcp-research" aria-label="研究流程">
      {['需求研究','方案设计','原型开发','用户测试与迭代','成果展示及档案整理'].map(step=><li key={step}>{step}</li>)}
    </ol>
    <div className="tcp-paths">
      <p><b>小组科研成果</b>汇总技术作品与过程证据，为每位学生整理个人贡献和成长档案。</p>
      <p><b>国际竞赛衔接</b>符合 TC 参赛条件的团队按组别准备英文材料，核对作品后提交。</p>
    </div>
    <p className="tcp-foot">测试、迭代、英文材料及提交按项目进度完成。具体日期和集训地点以开课通知为准。</p>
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
  {
    title:'TC 参赛材料与递交', summary:'按组别准备英文材料、作品链接和视频，记录实际递交状态。',
    image:'judging', caption:'竞赛材料与评审核对示意',
    items:'英文书面材料、可访问的技术作品、4 分钟以内的项目视频、组别专项材料及平台递交记录。',
    check:'按官方清单逐项核对，以访客身份试开链接，并在平台确认实际递交状态。',
  },
  {
    title:'创新科研作品', summary:'展示能运行的软件、AI 系统或编程硬件原型。',
    image:'web', caption:'交互式网页原型示例',
    items:'提供运行入口、核心功能说明、源代码或硬件系统文件。如需登录，附上演示账号。',
    check:'请测试者按说明独立完成核心任务，记录操作结果和遇到的困难。',
  },
  {
    title:'科研过程与成长记录', summary:'从问题研究到测试改版，记录每位成员的贡献与反思。',
    image:'evidence', caption:'用户测试与版本对照示例',
    items:'研究笔记、访谈或问卷摘要、版本对比、真实用户反馈、测试记录及个人学习反思。',
    check:'从一次关键改动出发，找到对应的用户反馈、修改理由、复测结果和学生分工。',
  },
  {
    title:'产品功能展示视频', summary:'用真实操作展示问题、核心技术、运行效果和迭代过程。',
    image:'storyboard', caption:'产品演示视频分镜示例',
    items:'展示产品功能与开发过程的演示成片。符合 TC 时长与英文字幕要求时，可共用参赛视频。',
    check:'完整播放视频，核对演示功能、测试数据与学生实际完成的工作是否一致。',
  },
  {
    title:'个人升学申请素材档案', summary:'按个人角色、技能和成果整理材料，便于顾问检索与选用。',
    image:'portfolio', caption:'个人档案与项目证据索引示例',
    items:'团队项目材料索引和每人一份个人档案，建议包含中英文信息表、证据索引和个人故事素材。',
    check:'用研究记录或作品核实个人职责、实际投入和成果。',
  },
] as const

const profileFields = [
  ['项目身份','记录项目中英文名称、研究方向、对应的 SDG、所属团队、项目周期、实际参与时长和本人职责。'],
  ['个人贡献','我负责什么？怎样做？产出了什么？效果如何？用版本或文件说明自己作出的技术或研究决策，以及解决难题的过程。'],
  ['能力成长','对照意向专业，记录学科知识、研究工具及编程、设计和测试技能。用具体任务说明跨学科思考、协作及实际承担的组织工作。'],
  ['成果证据','分开列出个人与团队作品链接、真实测试数据和反馈，说明回应了什么社会议题。参赛、晋级及获奖情况按实际结果记录。'],
  ['申请使用索引','活动列表写参与周期、角色与贡献，简历列技能和成果，文书或面试讲挑战、决策与反思，作品集展示原型、演示和研究证据。按学校或夏校要求选用。'],
]

function PersonalProfile() {
  const [field, setField] = useState(0)
  return <div className="tcp-profile-fields">
    <div className="tcp-switch" role="group" aria-label="个人档案字段">
      {profileFields.map(([name],i)=><button key={name} type="button" aria-pressed={field===i}
        aria-controls="tc-profile-detail" onClick={()=>setField(i)}>{name}</button>)}
    </div>
    <p id="tc-profile-detail" aria-live="polite">{profileFields[field][1]}</p>
  </div>
}

function Deliverables() {
  const [selected,setSelected]=useState(4)
  const sample=outcomes[selected]
  return <section className="tc-paper tcp-page tcp-results">
    <TCHeading kicker="08 / DELIVERABLES" title="集训结束，学生带走什么？" lead="团队整理科研作品与竞赛材料，每位学生记录自己的贡献。选择一项成果，查看交付内容和验收方法。"/>
    <div className="tcp-deliverables">
      <div className="tcp-outcomes" role="group" aria-label="选择项目成果">{outcomes.map(({title,summary},i)=>
        <button key={title} type="button" aria-pressed={selected===i} aria-controls="tc-delivery" onClick={()=>setSelected(i)}>
          <b>{String(i+1).padStart(2,'0')}</b><span><strong>{title}</strong><small>{summary}</small></span><i aria-hidden="true">↗</i>
        </button>)}
      </div>
      <aside id="tc-delivery" className={'tcp-sample'+(selected===4?' tcp-archive':'')} aria-label={sample.title}>
        <div className="tcp-package" key={selected}>
          <StudioImage subject={sample.image} caption={sample.caption}/>
          <div className="tcp-inventory" aria-live="polite"><b>交付内容</b><p>{sample.items}</p></div>
          <div className="tcp-sample-check" aria-live="polite"><b>验收方法</b><p>{sample.check}</p></div>
        </div>
        {selected===4 && <PersonalProfile/>}
      </aside>
    </div>
    <div className="tcp-followup"><p><strong>学生课后任务</strong>按分工完成复测和材料修改，核对后提交。</p><p><strong>家庭支持</strong>协调时间、访谈场地与监护人同意，让学生亲自提问和测试。</p></div>
  </section>
}

type Topic = {
  name: string
  english: string
  image: string
  caption: string
  users: string
  subjects: string
  product: string
  sdg: string
  output: string
  majors: string[]
}

const topics: Topic[] = [
  {
    name:'知鹿', english:'CERVUS', image:'./assets/tc/topics/cervus.png',
    caption:'面向散养鹿场的低功耗智能监测项圈',
    users:'散养梅花鹿活动范围大，养殖员靠人工巡查很难及时发现异常。',
    subjects:'结合动物行为学与电子工程，分析鹿的活动量和体表温度变化。',
    product:'项圈监测活动量和体表温度，利用北斗或 GPS 定位，通过 LoRa 回传数据。鹿长时间静卧或越界时，系统会提醒养殖员前往查看。',
    sdg:'SDG 8 体面工作和经济增长　·　SDG 9 产业、创新和基础设施',
    output:'智能项圈原型、鹿场监测界面、异常提醒与续航测试记录。',
    majors:['电子工程','计算机科学','通信工程','生物科学','农业科学','数据分析','市场营销','工商管理','创新创业'],
  },
  {
    name:'野见', english:'WildScope', image:'./assets/tc/topics/wildscope.png',
    caption:'AI 自然探索应用与个人数字物种图鉴',
    users:'城市青少年遇到陌生的动植物时，常常难以辨认，也缺少持续观察的机会。',
    subjects:'结合计算机视觉与生物分类学，比较相似物种的外形特征。',
    product:'拍照后，AI 列出候选物种和识别置信度。用户比对特征、确认物种，将观察记录存入个人图鉴。应用再推荐本地物种和观察任务。',
    sdg:'SDG 4 优质教育　·　SDG 15 陆地生物',
    output:'拍照识别应用原型、个人数字图鉴、经核实的本地物种观察记录。',
    majors:['人工智能','计算机科学','生物科学','环境科学','教育技术学','商业分析','市场营销','工商管理','创新创业'],
  },
  {
    name:'澄息', english:'Breevo', image:'./assets/tc/topics/breevo.png',
    caption:'双侧定向送风的颈挂式空气过滤装置',
    users:'鼻炎患者和颗粒物敏感人群在通勤或户外活动时，难以避开花粉和粉尘。',
    subjects:'结合流体力学与环境工程，研究喷嘴角度如何影响气流覆盖范围。',
    product:'颈挂装置用微型风机将过滤后的空气从两侧送向口鼻。通过气流可视化和颗粒物浓度测量，检验侧风、行走和转头时的送风效果。',
    sdg:'SDG 3 良好健康与福祉　·　SDG 9 产业、创新和基础设施',
    output:'颈挂装置原型、气流可视化视频、不同场景下的颗粒物浓度对比。',
    majors:['机械工程','环境工程','生物医学工程','材料科学','公共卫生','商业分析','市场营销','工商管理','创新创业'],
  },
  {
    name:'岁语', english:'Seyo', image:'./assets/tc/topics/seyo.png',
    caption:'陪伴长者讲述人生故事的 AI 记忆伴侣',
    users:'长者的回忆散落在日常交谈中，家人很难完整记录和查找往事。',
    subjects:'结合人工智能、心理学与传播学，设计适合长者的口述访谈。',
    product:'系统将长者的讲述转成文字，用知识图谱关联人物与事件。AI 根据过往对话，针对时间线中缺失的经历追问，逐步整理出可检索的家庭档案。',
    sdg:'SDG 3 良好健康与福祉　·　SDG 10 减少不平等',
    output:'语音对话原型、人生时间线、结合家庭照片和录音的人物传记。',
    majors:['人工智能','计算机科学','心理学','社会学','传播学','商业分析','市场营销','工商管理','创新创业'],
  },
]

function Recruitment() {
  const [step,setStep]=useState(0)
  const topic=topics[step]
  const fields=[
    ['问题与目标用户',topic.users],
    ['关联学科与专业',topic.subjects],
    ['核心技术与产品',topic.product],
    ['可持续发展目标',topic.sdg],
    ['预期产出',topic.output],
  ]
  return <section className="tc-wine tcp-page tcp-recruit">
    <TCHeading kicker="09 / RESEARCH TOPICS" title="跨学科创新小组科研课题" lead="学生可根据专业兴趣，从 4 个课题中选择研究方向，也可与导师讨论个性化选题。"/>
    <div className="tcp-topics">
      <div className="tcp-switch" role="group" aria-label="选择科研课题">
        {topics.map(({name,english},i)=><button type="button" key={name} aria-pressed={step===i}
          aria-controls="tc-topic" onClick={()=>setStep(i)}>{name} <span>{english}</span></button>)}
      </div>
      <div id="tc-topic" aria-live="polite" aria-atomic="true">
        <TCGallery items={[{src:topic.image,caption:topic.caption}]} label={topic.name+' · '+topic.english}/>
        <dl>{fields.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="tcp-topic-majors">
          <h3>适配申请专业</h3>
          <ul>{topic.majors.map(major=><li key={major}>{major}</li>)}</ul>
        </div>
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
