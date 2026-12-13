type Entry = { name: string; text: string }
type Discipline = { name: string; share: number }

export type MakerTrack = {
  id: string
  title: string
  short: string
  coverLines: [string, string]
  motto: string
  date: string
  site: string
  priority: boolean
  grade: string
  fields: string[]
  brief: string
  imageAlt: string
  challenge: [string, string]
  challengeLead: string
  steps: Entry[]
  deliverables: Entry[]
  disciplines: Discipline[]
  entry: string
  extension: string
}

const january = '1.26–2.1'
const february = '2.11–2.17'
const huzhou = '浙江大学湖州研究院'
const shenzhen = '香港中文大学（深圳）'
const grade = '8–12 年级'

export const tracks: MakerTrack[] = [
  {
    id: 'fullstack',
    title: 'AI 原生全栈系统开发者挑战',
    short: 'AI 原生全栈',
    coverLines: ['AI 原生全栈', '系统开发者挑战'],
    motto: 'Don’t Just Tell. Build.',
    date: january, site: huzhou, priority: true, grade,
    fields: ['计算机科学', '软件工程', '人工智能', '数据科学'],
    brief: '把一个真实需求做成别人能打开、能使用的 AI 产品。在 24 小时独立开发中完成发布。',
    imageAlt: 'AI 产品开发工作站主题概念图',
    challenge: ['上线你的', '第一款 AI 产品'],
    challengeLead: '从用户的一次操作出发，打通界面、服务和数据，再把产品部署到云端。',
    steps: [
      { name: '定义产品', text: '写下目标用户最需要解决的问题，用交互原型走通一次核心操作。' },
      { name: '连接前后端', text: '设计数据表和 API，通过接口联调，让用户在页面上的操作真正保存下来。' },
      { name: '集成大模型', text: '把 LLM 或 Agent 接入产品功能，比较不同 Prompt 版本的输出。' },
      { name: '24 小时独立交付', text: '独立定义需求、开发、测试和部署。请另一位使用者打开链接，现场验收。' },
    ],
    deliverables: [
      { name: '可上线产品', text: '个人网站、AI 应用或数字作品集，附可访问链接与项目源码。' },
      { name: '工程档案', text: '保存架构说明、接口与数据流、Prompt 版本、部署记录和 Bug 台账。' },
      { name: '展示与延伸', text: '用一次真实用户操作演示成品。将产品链接、技术报告和个人贡献整理进作品集。' },
    ],
    disciplines: [{name:'系统架构与后端',share:40},{name:'数据库与 AI',share:30},{name:'交互与前端',share:20},{name:'跨学科任务',share:10}],
    entry: '适合对软件产品好奇的学生。初学者可从一个小功能起步，有开发经验的学生可重点承担后端、数据库或 Agent 集成。',
    extension: '结营后可继续扩展个人产品，或以现有作品为起点，评估后续 Hackathon 和科创课题。',
  },
  {
    id: 'agent',
    title: '2027 HackMIT 中国赛区集训挑战',
    short: 'HackMIT 智能体',
    coverLines: ['HackMIT 中国赛区', '集训挑战'],
    motto: 'Build the Agent.',
    date: january, site: shenzhen, priority: true, grade,
    fields: ['计算机科学', '人工智能', '软件工程'],
    brief: '让智能体检索资料、选择工具并完成任务。在 24 小时构建挑战中，把它交给评委现场试用。',
    imageAlt: '智能体工作流与项目演示主题概念图',
    challenge: ['让智能体完成', '一项真实任务'],
    challengeLead: '选定一个具体使用场景，将大模型、知识库和可调用的工具组织成完整应用。',
    steps: [
      {name:'确定场景',text:'从教育、健康或可持续发展等方向中选题，明确用户会给出什么输入、期待什么结果。'},
      {name:'建立知识库',text:'接入大模型 API，编写 Prompt。用 RAG 检索资料，对照原始文档检查回答依据。'},
      {name:'编排工作流',text:'让 Agent 按任务调用工具，记录检索结果、工具返回值与各版本的差异。'},
      {name:'24 小时构建与路演',text:'部署可演示应用，用同一项任务向评委展示过程和结果，回答技术与应用问题。'},
    ],
    deliverables: [
      {name:'可路演智能体',text:'用具体输入跑通真实场景，展示从检索、工具调用到任务完成的全过程。'},
      {name:'参赛材料包',text:'整理源码、架构说明、路演材料，以及 Prompt、工作流版本、检索效果与 Bug 记录。'},
      {name:'竞赛衔接',text:'中国站正赛为 3 月 26–28 日，赛程 36 小时。按赛事报名说明，8 支优胜队受邀赴 MIT 展示。'},
    ],
    disciplines: [{name:'工具调用与智能体',share:35},{name:'部署与工程化',share:25},{name:'知识库与模型交互',share:20},{name:'跨学科任务',share:20}],
    entry: '适合已有 Python 基础、能完成基本程序调试的学生。希望参赛的同学可以先带来一个选题和一份可用于检索的材料。',
    extension: '路演练习围绕创新、技术、影响、协作与陈述展开。用源码和演示验证每项主张，保留个人承担任务的记录。',
  },
  {
    id: 'wearable',
    title: '集成电路与智能穿戴装置创新设计',
    short: '智能穿戴',
    coverLines: ['集成电路与', '智能穿戴装置'],
    motto: 'From Chip to Product.',
    date: february, site: huzhou, priority: true, grade,
    fields: ['电子信息', '集成电路', '嵌入式系统', '生物医学工程'],
    brief: '从电路图和一块 PCB 开始，把传感器、屏幕和 AI 语音做进能戴在手腕上的设备。',
    imageAlt: '腕戴式智能设备与电路板主题概念图',
    challenge: ['让第一块板子', '在腕上工作'],
    challengeLead: '在运动追踪场景中检查采样、显示与交互，让每一次设计修改都有测试记录。',
    steps: [
      {name:'设计电路',text:'选定芯片和传感器，绘制原理图与 PCB，列出元器件清单。'},
      {name:'制板与焊接',text:'完成焊接和首次上电检查，记录板卡版本、连接问题及修复结果。'},
      {name:'开发固件',text:'使用 ESP32-S3 读取传感器，在 LVGL 界面显示数据，接入 AI 语音交互。'},
      {name:'整机验证',text:'把设备戴起来，在日常活动或运动测试中对照采样、显示与交互结果。'},
    ],
    deliverables: [
      {name:'智能穿戴整机',text:'一台可以佩戴、采样和交互的设备，可现场演示运动数据的读取与显示。'},
      {name:'软硬件档案',text:'提交原理图、PCB 版本、BOM、焊接记录、固件版本和功能测试数据。'},
      {name:'工程技术报告',text:'用板卡改版前后的现象与测量结果，解释一次电路或固件修正。'},
    ],
    disciplines: [{name:'电气与动力',share:50},{name:'控制与智能',share:30},{name:'结构与机构',share:10},{name:'跨学科任务',share:10}],
    entry:'适合喜欢焊接、拆解电子设备或对集成电路好奇的学生。可从电路识读入门，有经验的学生可深入 PCB 或固件开发。',
    extension:'作品集可展示整机、关键电路与测试结果，用一段现场演示说明从芯片选型到可佩戴设备的设计取舍。',
  },
  {
    id: 'drone',
    title: '多模态无人机创新设计',
    short: '多模态无人机',
    coverLines: ['多模态无人机', '创新设计'],
    motto: 'Make It Fly.',
    date: january, site: huzhou, priority: true, grade,
    fields: ['航空航天', '机械工程', '自动化'],
    brief: '设计一台既能在地面行走、又能起飞的样机，用陆空两种模式完成模拟物流任务。',
    imageAlt: '具有轮式底盘的教学用多模态无人机概念图',
    challenge: ['让一架样机', '连接地面与天空'],
    challengeLead: '从构型设计、结构制作到地面和飞行试验，观察同一个设计如何影响两种运动方式。',
    steps: [
      {name:'比较构型',text:'从地面行驶与飞行两类任务出发，绘制结构草图，说明整机布局的取舍。'},
      {name:'制作样机',text:'完成 CAD 建模、3D 打印与装配，检查结构、动力和传感器能否协同工作。'},
      {name:'陆空联调',text:'分别记录地面运动和飞行系统的测试现象，对照预期完成系统联调。'},
      {name:'模拟物流验证',text:'在营地测试场进行分级验证，展示陆空切换，整理模拟配送的任务记录。'},
    ],
    deliverables: [
      {name:'陆空多模态整机',text:'可演示地面行动和飞行两种工作模式的教学样机，附构型设计记录。'},
      {name:'测试与工程档案',text:'整理机械结构、动力匹配、控制与感知记录，以及分级验证的测试数据。'},
      {name:'任务展示',text:'用样机演示和测试报告说明何时选用地面模式、何时需要飞行。'},
    ],
    disciplines: [{name:'电气与动力',share:40},{name:'本体与结构',share:30},{name:'控制与智能',share:20},{name:'跨学科任务',share:10}],
    entry:'适合对航空航天、机械和自动化感兴趣的学生。初学者可从结构制作与测试入门，进阶学生可承担系统集成。',
    extension:'可将整机、设计草图与测试记录放在同一作品集中，说明个人如何用实验比较不同设计。',
  },
  {
    id: 'arm',
    title: '具身智能机器人创新挑战',
    short: '具身智能机器人',
    coverLines: ['具身智能机器人', '创新挑战'],
    motto: 'Give It a Hand.',
    date: january, site: huzhou, priority: false, grade,
    fields: ['计算机科学', '机器人', '自动化', '机械工程'],
    brief: '给机械臂装上“眼睛”，让它辨认物体、估计位置，再把目标抓取到正确的工位。',
    imageAlt: '带视觉系统与夹爪的桌面分拣机械臂概念图',
    challenge: ['让机械臂完成', '一次视觉分拣'],
    challengeLead: '摄像头看到的位置怎样变成机械臂的动作？在实机上连接感知、决策和执行。',
    steps: [
      {name:'搭建本体',text:'完成机械结构与传动装配，检查电气驱动和末端夹爪的工作范围。'},
      {name:'手眼标定',text:'建立相机与机械臂坐标之间的关系，记录标定数据，检验定位误差。'},
      {name:'识别与抓取',text:'训练目标检测模型并部署到设备，结合运动规划完成目标定位与抓取。'},
      {name:'分拣与装配',text:'在模拟工位完成视觉分拣或柔性装配，对比不同物体的抓取成功率。'},
    ],
    deliverables: [
      {name:'具身机械臂系统',text:'可在桌面工位识别目标、抓取物体并完成放置的机械臂。'},
      {name:'工程与测试数据',text:'保留结构与驱动参数、手眼标定数据、模型指标和抓取成功率。'},
      {name:'探究报告',text:'将一次失败抓取追溯到识别、定位或执行环节，用复测结果解释改进。'},
    ],
    disciplines: [{name:'控制与智能',share:60},{name:'结构与机构',share:15},{name:'电气与动力',share:15},{name:'跨学科任务',share:10}],
    entry:'适合想把 AI 模型用在真实机器上的学生。初学者可从结构搭建起步，有基础者可深入标定、模型训练或运动控制。',
    extension:'将实机分拣视频与抓取结果放在一起，说明每一轮修改如何改变模型或机械臂的表现。',
  },
  {
    id: 'rover',
    title: '无人驾驶多源融合感知创新挑战',
    short: '无人驾驶',
    coverLines: ['无人驾驶', '多源融合感知'],
    motto: 'Teach It to Drive.',
    date: february, site: huzhou, priority: false, grade,
    fields: ['计算机科学', '机器人', '自动化'],
    brief: '让相机与激光雷达共同感知道路，把地图和算法装进真实小车，完成室内自主导航。',
    imageAlt: '搭载激光雷达和相机的室内自主导航教学小车概念图',
    challenge: ['教一辆小车', '自己找到终点'],
    challengeLead: '围绕室内导航与模拟配送，在仿真和实车上分别检验感知、建图与规划结果。',
    steps: [
      {name:'标定传感器',text:'认识相机与激光雷达的观测差异，检查多源数据的坐标与时间对齐。'},
      {name:'融合与建图',text:'在 ROS 2 中组织数据，通过 RViz 查看融合感知结果，用 SLAM 建立室内地图。'},
      {name:'规划导航',text:'利用 Nav2 进行路径规划，在仿真场景观察路线和小车的导航行为。'},
      {name:'实车评估',text:'让移动平台完成室内导航或模拟配送，记录偏差、异常与修改后的结果。'},
    ],
    deliverables: [
      {name:'智能移动平台',text:'一套可以自主导航的小车系统，附 SLAM 地图、导航指标与实车测试记录。'},
      {name:'算法工程档案',text:'整理标定参数、融合算法版本、平台调试记录与 Bug 台账。'},
      {name:'导航验证报告',text:'对照仿真与实车轨迹，解释定位误差、路径差异及改进方案。'},
    ],
    disciplines: [{name:'控制与智能',share:60},{name:'电气与动力',share:20},{name:'结构与机构',share:10},{name:'跨学科任务',share:10}],
    entry:'适合对算法、自动化和移动机器人感兴趣的学生。可以从 ROS 2 与平台认知起步，也可重点承担融合感知、SLAM 或决策任务。',
    extension:'将导航录像、地图和轨迹数据作为相互印证的材料，展示自己如何在真实硬件上验证算法。',
  },
]
