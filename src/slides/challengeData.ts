export const prompts = [
  {tag:'OBSERVE', label:'观察日常', photo:'observe-station.webp', alt:'一名手持白杖的乘客站在车站大厅，身后的行人正走向扶梯', question:'生活中，有什么问题一直没有得到解决？', detail:'回想最近一次遇到它的时刻。当时谁在场？他们花了多少时间，又是怎样应付过去的？'},
  {tag:'IMPROVE', label:'改进技术', photo:'circuit.jpg', alt:'技术人员正在工作台上焊接电路板', question:'现有技术，在哪一步还能做得更好？', detail:'挑一个你用过的工具。指出最费力的一步，再想想怎样比较改进前后的效果。'},
  {tag:'CREATE', label:'设计产品', photo:'create-glasses.webp', alt:'设计者手持智能眼镜原型，旁边展示着眼镜的结构草图', question:'设计一款产品，你会先考虑什么？', detail:'从用户需求、核心功能到技术实现，找到一个真正值得创造的解决方案。'},
]
export const seasonTracks = [
  { id: 'china', en: 'CHINA', title: '中国赛区', events: [
    { year: '2027', date: '12 月 15 日', title: '报名截止', task: '与教练确认队员名单和报名信息，留出时间核对报名状态。' },
    { year: '2027', date: '12 月 25 日', title: '初赛截止', task: '把用户需求、方案和初步验证整理成提交材料，逐一测试演示视频和网页链接。' },
    { year: '2028', date: '2 月 27 日', title: '复赛截止', task: '补齐原型测试与用户反馈，把初赛以来的修改和改进证据写进复赛材料。' },
    { year: '2028', date: '3 月 11–14 日', title: '中国区决赛 · 上海', task: '用最终版原型练习现场演示和评委问答，并为设备或网络故障准备备用演示。' },
  ]},
  { id: 'global', en: 'GLOBAL', title: '全球赛区', events: [
    { year: '2027', date: '8 月底–10 月底', title: '启动阶段', task: '在 Activation Stage 完成组队和注册，用 Lean Canvas 梳理目标用户、待解决的问题和方案。' },
    { year: '2027 → 2028', date: '10 月底–1 月上旬', title: '创新阶段', task: '在 Innovation Stage 准备 Innovation Brief、演示视频和项目网站，说明产品如何工作、谁愿意采用。' },
    { year: '2028', date: '2 月下旬', title: '全球入围名单公布', task: '留意入围通知。获邀后，确认参会安排，为英文路演和现场展位分配任务。' },
    { year: '2028', date: '4 月 21–24 日', title: '全球峰会 · 休斯顿', task: '受邀团队前往休斯顿太空中心，在 Innovation Summit 进行路演，并向公众展示项目。' },
  ]},
]
export const categories = [
  {
    icon: 'water', en: 'The Water Challenge', zh: '水和可持续发展', color: '#76baff',
    description: '这条赛道关注社区如何长期获得安全的水源。团队可以研究谁还难以获得洁净水、水在使用过程中浪费在哪里，以及怎样改善水质，让有限的水资源惠及更多人。',
    examples: ['在社区就地处理用水', '工业用水循环利用', '智能灌溉', '水净化技术'],
    source: 'https://conrad.spacecenter.org/water-challenge/',
  },
  {
    icon: 'health', en: 'Health and Nutrition', zh: '健康与营养', color: '#ff9392',
    description: '从医学、人体机能或日常行为入手，开发能改善身心健康的产品或服务。项目既可以帮助人们理解健康信息，也可以回应特定人群的营养需求，改善他们的生活质量。',
    examples: ['从生物医学文献中提取癌症突变信息的网页与手机应用', '为宇航员补充膳食的营养棒'],
    source: 'https://conrad.spacecenter.org/health-nutrition/',
  },
  {
    icon: 'energy', en: 'Energy and Environment', zh: '能源与环境', color: '#aad680',
    description: '研究人类如何使用自然资源，以及这些活动怎样改变环境。团队可以从储能、可再生资源和回收利用切入，也可以围绕生物多样性、气候变化或土地的可持续利用提出设计。',
    examples: ['面向缺乏净水设施地区的低成本便携过滤系统', '定期监测湖泊和池塘水质的无人船'],
    source: 'https://conrad.spacecenter.org/energy-environment/',
  },
  {
    icon: 'cyber', en: 'Cyber Technology and Security', zh: '互联网科技与安全', color: '#bd94ff',
    description: '保护计算设备、信息、网络和服务，防止未经授权的访问、篡改或破坏。赛道也关注突发事件和自然灾害中的技术保障，例如怎样让人们在条件恶劣时仍能使用关键的计算服务。',
    examples: ['在恶劣环境中提供高性能计算能力的微型“黑盒”设备'],
    source: 'https://conrad.spacecenter.org/cybertech-security/',
  },
  {
    icon: 'aerospace', en: 'Aerospace and Aviation', zh: '航空与航天', color: '#ff9f71',
    description: '从大气层内的飞行到太空探索，团队可以把科学研究、工程设计和商业思维结合起来，解决航空航天活动中的实际问题。选题既可以关注飞行器的运行，也可以关注支持航天任务的设备和物资管理。',
    examples: ['用射频识别（RFID）技术提高国际空间站和仓库的储物效率', '利用磁力实现自主起飞与降落的系统'],
    source: 'https://conrad.spacecenter.org/aerospace-and-aviation/',
  },
]
export const filters = [
  { en: 'REAL PROBLEM', title: '真实问题', question: '一次产检，孕妈妈要花多少时间在路上？', example: '孕妈妈反复往返医院，出门要安排交通，到院还要候诊。想做一条居家记录腰带，得先弄清她最感到折腾的是哪一段。', task: '请她回顾最近一次产检，画出从出门到回家的行程，标出最费时、最费力的环节。' },
  { en: 'REAL VALUE', title: '实际价值', question: '在两次产检之间，哪些记录有用？', example: '团队希望孕妈妈在家就能记录胎心和胎动。腰带的设想是把信号与发生时间对应起来，方便她向产科医生描述情况。常规产检仍按医嘱进行。', task: '画一张记录样稿，请孕妈妈和产科医生分别指出哪些信息看得懂、哪些值得保留。' },
  { en: 'INNOVATION', title: '创新空间', question: '能用柔性腰带被动感知胎心和胎动吗？', example: '设想让柔性传感器贴合腹部，只接收腹壁传来的细微机械振动，无需向人体发射探测波。要研究的是，能否从连续信号中辨认胎心音的节律和一次次胎动。', task: '画出从腹壁振动到时间记录的过程，标出想识别的胎心、胎动，以及可能混入的妈妈心跳。' },
  { en: 'FEASIBILITY', title: '技术可行性', question: '原型能分清心跳、胎动和干扰吗？', example: '先把腰带放在腹部模拟装置上。用规律的轻振模拟心跳，用间隔不定的推动模拟胎动，再加入类似呼吸和翻身的干扰，观察波形怎样变化。', task: '每次只改变一个条件，例如传感器的位置，保留原始波形，找出最容易混淆的信号。' },
  { en: 'VALIDATION', title: '能够验证', question: '怎样判断腰带测得准不准？', example: '把腰带的输出和模拟装置的已知记录逐段对照。对胎心，比较估计心率与设定值每分钟相差几次。对胎动，数一数漏记了几次，又把多少次干扰错记成胎动。', task: '把两类误差分开统计，标出信号太弱、无法判读的片段。真实使用效果还需由医疗团队进一步验证。' },
]
export const roles = [
  { code: 'CEO', title: '首席执行官', fullName: 'Chief Executive Officer', work: '确定项目目标，协调团队取舍，按里程碑推进提交和路演。' },
  { code: 'CTO', title: '首席技术官', fullName: 'Chief Technology Officer', work: '选择技术路线，带队做出原型，用测试数据说明性能和局限。' },
  { code: 'CPO', title: '首席产品官', fullName: 'Chief Product Officer', work: '把用户需求转成功能优先级，根据试用反馈决定下一版改什么。' },
  { code: 'CMO', title: '首席营销官', fullName: 'Chief Marketing Officer', work: '找到首批目标客户，测试推广渠道，讲清产品为什么值得采用。' },
  { code: 'CFO', title: '首席财务官', fullName: 'Chief Financial Officer', work: '编制原型预算，算清单件成本，测算定价和收支平衡点。' },
]
