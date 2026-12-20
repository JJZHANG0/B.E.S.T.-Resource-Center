export function TCHeading({kicker, title, lead}: {kicker: string; title: string; lead?: string}) {
  return <header className="tc-heading"><p className="tc-kicker">{kicker}</p><h1>{title}</h1>{lead && <p className="tc-lead">{lead}</p>}</header>
}

export const tcTitles = [
  'Technovation Challenge', '竞赛背景与全球影响', '为什么值得参加', '2026–2027 赛季时间线',
  '参赛要求与组别', '数字作品与提交清单', '四分钟项目视频：从议题到影响', '英文材料与评审证据', '全球评审与奖项',
  '学生实践与导师指导', '两期开班与科研实践', '十四个教学单元', '项目成果与申请档案', '跨学科创新小组科研课题', '核心师资', '感谢聆听与重点回顾',
]

export const tcHref = (page:number) => '#tc-' + String(Math.max(1, Math.min(tcTitles.length, page))).padStart(2, '0')
