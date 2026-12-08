type AwardSource = { label: string; url: string };

export type Award = {
  name: string;
  icon?: 'trophy' | 'gold' | 'silver' | 'bronze' | 'flame';
  en?: string;
  description: string;
  detail?: string;
  source?: AwardSource;
  reference?: AwardSource;
};

export type AwardRegion = {
  id: string;
  name: string;
  edition: string;
  source: AwardSource;
  groups: { name: string; awards: Award[] }[];
};

const chinaGuide = 'https://www.conradchallengechina.cn/img/2026-2027%20Conrad%20Challenge%20China%20Student%20Guide.pdf';
const chinaCertificates = {
  label: '中国站官网 · 奖项与证书',
  url: 'https://www.conradchallengechina.cn/#:~:text=参与者收获',
};
const chinaRanking = { label: '本季手册 · 评奖规则', url: chinaGuide + '#page=20' };
const chinaFinal = { label: '本季手册 · 决选现场', url: chinaGuide + '#page=18' };
const china2025Guide = { label: 'TestDaily · 2024–2025 决选指南', url: 'https://www.testdaily.cn/103605/' };
const summitAwards = {
  label: '全球站官网 · 奖项说明',
  url: 'https://conrad.spacecenter.org/the-challenge/challenge-prizes/',
};
const summitResults = {
  label: '查看 2026 年获奖名单',
  url: 'https://conrad.spacecenter.org/2026-awards/',
};

export const awardRegions: AwardRegion[] = [
  {
    id: 'china', name: '中国站', edition: '2026–2027 赛季',
    source: { label: '中国站学生手册 · 决选奖项', url: chinaGuide + '#page=18' },
    groups: [
      {
        name: '领域奖项',
        awards: [
          {
            name: '领域冠军', icon: 'trophy',
            description: '五个创新领域各取 1 支冠军队，共 5 队直通休斯顿全球总决选。',
            detail: '团队在中国站决选向 3–5 位评委展示项目并答辩。奖项按评委对项目的评分排名确定。',
            source: { label: '本季手册 · 冠军名额', url: chinaGuide + '#page=19' },
            reference: chinaRanking,
          },
          ...([
            ['领域金奖', 'gold', '每个领域从决选队伍中选出 1 支金奖队。'],
            ['领域银奖', 'silver', '银奖按同一领域决选队伍的前 10% 评选。'],
            ['领域铜奖', 'bronze', '铜奖按同一领域决选队伍的前 20% 评选。'],
          ] as const).map(([name, icon, historicalRule]) => ({
            name, icon,
            description: '2026–2027 赛季按同一领域决选队伍的得分排名评定' + name + '。本季手册未公布固定名额或百分比。',
            detail: '据 TestDaily 的 2024–2025 中国站决选指南，当季' + historicalRule,
            source: chinaRanking, reference: china2025Guide,
          })),
        ],
      },
      {
        name: '专项奖',
        awards: [
          {
            name: '最佳创新奖', icon: 'flame',
            description: '展示重点是原创性。与现有方案相比，团队改进了哪项设计？原型或测试结果能否说明改进的价值？',
            detail: '2024–2025 赛季由评委根据现场路演表现评选。本季手册未列该奖的独立权重或名额。',
            source: chinaCertificates, reference: china2025Guide,
          },
          {
            name: '最佳演说奖', icon: 'flame',
            description: '展示重点是现场表达。团队能否讲清用户问题、产品和验证结果，并在答辩时用证据回应评委？',
            detail: '2024–2025 赛季由评委根据现场路演表现评选。本季手册未列该奖的独立权重或名额。',
            source: chinaCertificates, reference: china2025Guide,
          },
          {
            name: '最佳桌面奖', icon: 'flame', en: 'Best Tabletop',
            description: '备赛时可请首次到访的观众看展台，再用自己的话说出产品给谁用、怎样工作。借此检验原型、图示和展板是否清楚。',
            detail: '2024–2025 赛季通过 Expo 现场投票评选。2026–2027 手册介绍了展台展示形式，未列该奖专门评分表或名额。',
            source: chinaFinal, reference: china2025Guide,
          },
          {
            name: '最具说服力奖', icon: 'flame', en: 'Most Persuasive',
            description: '备赛时可模拟一轮展台问答。访客提出疑问后，队员能否用一次演示或一组数据说明方案为何值得采用？',
            detail: '2024–2025 赛季通过 Expo 现场投票评选。2026–2027 手册未列该奖的投票办法或名额。',
            source: chinaFinal, reference: china2025Guide,
          },
          {
            name: '中国站决选入围奖', icon: 'flame', en: 'China Finalists',
            description: '评委审核初选提交材料，获选团队进入中国站决选。本季手册未列固定入围比例。',
            detail: '初选评分权重为创新性 30%、叙事与专业度 20%、可行性 20%、市场策略 20%、财务 10%。',
            source: { label: '本季手册 · 初选评分表', url: chinaGuide + '#page=16' },
            reference: { label: '本季手册 · 入围通知', url: chinaGuide + '#page=17' },
          },
        ],
      },
    ],
  },
  {
    id: 'global', name: '全球站', edition: '全球创新峰会',
    source: summitAwards,
    groups: [
      {
        name: '赛道与现场展示',
        awards: [
          {
            name: '皮特·康莱德学者奖', en: 'Pete Conrad Scholar',
            description: '每个赛道选出一个最出色的项目。评委关注创新构想、科学探索、创业潜力和实际应用价值。',
            detail: '2026 年五个赛道各 1 队，共 5 队，水领域得主为 Soaring Seeds。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: '最佳路演奖', en: 'Power Pitch',
            description: '评现场推介效果。团队要向评委讲清产品如何工作，并回答有关创新影响和商业模式的追问。',
            detail: '2026 年五个赛道各颁给 1 队，共 5 队，DiveGuard 获互联网科技与安全赛道奖。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: '最佳展台奖', en: 'Glinsky Expo · Best Tabletop',
            description: '评展台的展示效果。观众来到展台时，能否通过展品、图示或模型看懂团队要解决的问题及其方案？',
            detail: '2026 年全场 1 队获奖，为展示 Gia’s Outpost 项目的 StarSeeds。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: '最具说服力展示奖', en: 'Glinsky Expo · Most Persuasive',
            description: '评博览会现场与观众交流的说服力。团队如何介绍发明、回应追问，并让参观者理解它的价值？',
            detail: '2026 年全场 1 队获奖，为 VisionBridge。',
            source: summitResults, reference: summitAwards,
          },
        ],
      },
      {
        name: '创业与服务',
        awards: [
          {
            name: '休斯顿太空中心创业创新奖',
            description: '评团队在博览会中展现的创业愿景和应用潜力，关注创新能为现实中的哪些人解决什么问题。',
            detail: '2026 年全场 1 队获奖，为 AeroLattice。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: 'Donald James 公民奖',
            description: '评参赛者的品格与服务表现，表彰以实际行动服务他人的团队。',
            detail: '2026 年共有 2 队获奖，分别为 Kipos 和 TermoPaint。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: 'Equinor「探索更优」奖', en: 'Searching for Better',
            description: 'Equinor 关注团队如何把创新、社区参与和服务结合起来，给所服务的人群带来改善。',
            detail: '2026 年全场 1 队获奖，为 OctoScope。',
            source: summitResults, reference: summitAwards,
          },
        ],
      },
      {
        name: '校友与教育者',
        awards: [
          {
            name: '校友领导力奖', en: 'Alumni Leadership Council Award',
            description: '评选对象是康莱德校友领袖，关注其在校友社群中的领导表现。',
            detail: '2026 年授予 1 位校友领袖。',
            source: summitResults, reference: summitAwards,
          },
          {
            name: '卓越教育奖', en: 'Excellence in Education',
            description: '评教师与导师如何激发学生的好奇心、支持学生自主创新，并指导他们发展创业项目。',
            detail: '2026 年共有 2 位团队教练获奖。',
            source: summitResults, reference: summitAwards,
          },
        ],
      },
      {
        name: '参赛称号与奖励资源',
        awards: [
          {
            name: '康莱德创新者', en: 'Conrad Innovator',
            description: '创新简报表现突出，并达到或超过创新阶段各项要求的学生，可获此称号。',
            detail: '主办方按提交质量说明授予条件，未公布固定获评比例。',
            source: { label: '全球站官网 · 创新者称号', url: 'https://conrad.spacecenter.org/what-is-a-conrad-innovator/' },
          },
          {
            name: '全球峰会入围', en: 'Finalists',
            description: '创新阶段按赛道评审，从得分领先的团队中选出决赛队，邀请他们前往休斯顿路演。',
            detail: '2025–2026 赛季共有 31 队入围休斯顿峰会，约占当季全球参赛团队的 2%。',
            source: summitResults,
            reference: { label: '中国站官网 · 全球峰会回顾', url: 'https://www.conradchallengechina.cn/#global-teams' },
          },
          {
            name: '往届奖励资源',
            description: '2025–2026 赛季提供的支持包括学业奖学金、律师提供的免费专利支持，以及赞助方全额资助的 STEM 参访。',
            detail: '该赛季奖品说明未列出各项的获选比例或具体评选办法。',
          },
        ],
      },
    ],
  },
];
