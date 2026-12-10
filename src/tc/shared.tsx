export function TCHeading({kicker, title, lead}: {kicker: string; title: string; lead?: string}) {
  return <header className="tc-heading"><p className="tc-kicker">{kicker}</p><h1>{title}</h1>{lead && <p className="tc-lead">{lead}</p>}</header>
}

export const tcTitles = [
  'Technovation Challenge', '竞赛背景与全球影响', '为什么值得参加', '2026–2027 赛季时间线',
  '参赛要求与组别', '数字作品与提交清单', '四分钟项目视频', '英文材料与评审证据', '全球评审与奖项',
  '项目培训特色', '两套授课排期', '十四个教学单元', '项目成果与家庭配合', '精英战队招募', '核心师资', '从社区问题开始',
]

export const tcHref = (page:number) => '#tc-' + String(Math.max(1, Math.min(tcTitles.length, page))).padStart(2, '0')
