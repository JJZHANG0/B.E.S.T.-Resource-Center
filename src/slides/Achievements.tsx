import { useState } from 'react'
import '../styles/achievements.css'

type Season = {
  year: string
  headline: string
  finalists: number | null
  qualification: string
  ranking?: string
  awards?: string
  teams: [name: string, record: string][]
}

const seasons: Season[] = [
  {
    year: '2021–2022', headline: 'China–Walle 获最佳演说奖', finalists: 1,
    qualification: '1 支队伍晋级中国站决选', awards: '最佳演说奖 1 项',
    teams: [['China–Walle', '晋级中国站决选，获最佳演说奖（Best Pitch Award）']],
  },
  {
    year: '2022–2023', headline: 'To Future 晋级中国站决选', finalists: 1,
    qualification: '1 支队伍晋级中国站决选',
    teams: [['To Future', '中国站决选入围（Finalist）']],
  },
  {
    year: '2023–2024', headline: '四支队伍入围 Finalist', finalists: 4,
    qualification: '4 支队伍入围 Finalist', awards: '铜奖 1 项、最佳演说奖 1 项',
    teams: [
      ['ROBOCOVER', 'Finalist，获中国站铜奖'], ['ECO–Knight', 'Finalist，获最佳演说奖'],
      ['PETSYNC', 'Finalist'], ['GREENHARVEST', 'Finalist'],
    ],
  },
  {
    year: '2024–2025', headline: '三支队伍晋级全球总决赛', finalists: 3,
    qualification: '3 支队伍晋级全球总决赛', awards: '金奖 2 项、铜奖 2 项、最佳创新奖 1 项',
    teams: [
      ['Orion', '晋级全球总决赛，赛季金奖'], ['BeaconWay', '晋级全球总决赛，赛季金奖'],
      ['EcoWave', '晋级全球总决赛，赛季最佳创新奖'],
    ],
  },
  {
    year: '2025–2026', headline: '三支队伍分获中国初赛赛道第一', finalists: 14,
    qualification: '中国站决选（Finalists）14 支，全球站入围（Conrad Innovators）14 支',
    ranking: '互联网安全赛道第 2、3、5 名，2 支队伍进入全球前十',
    awards: '中国初赛赛道冠军 3 个',
    teams: [
      ['StarLeap', '中国初赛 · 航空航天赛道第一'], ['Nurtivia', '中国初赛 · 营养健康赛道第一'],
      ['Maretech', '中国初赛 · 水资源赛道第一'], ['Parker', '互联网安全赛道第 2 名，全球前 10'],
      ['NovaSight', '互联网安全赛道第 3 名'], ['DiveGuard', '互联网安全赛道第 5 名，全球第 6 名'],
    ],
  },
  {
    year: '2026–2027', headline: '比赛进行中，赛季成绩待公布', finalists: null,
    qualification: '待公布', teams: [],
  },
]

const finalistCount = seasons.reduce((total, season) => total + (season.finalists ?? 0), 0)
const latestCompleted = seasons.map(season => season.finalists !== null).lastIndexOf(true)

export function Achievements() {
  const [selected, setSelected] = useState(latestCompleted)
  const season = seasons[selected]
  const unreported = season.finalists === null ? '待公布' : '未列明'

  return <article className="ah-page" aria-labelledby="ah-title">
    <header className="ah-header">
      <div>
        <p className="ah-kicker">STEMHUB TEAM ACHIEVEMENTS</p>
        <h2 id="ah-title">历年累计成果</h2>
      </div>
      <p className="ah-participation">累计参赛队伍数 <strong>待统计</strong></p>
    </header>

    <div className="ah-totals">
      <dl className="ah-summary" aria-label="五个已公布成绩赛季的累计成果">
        <div><dt>累计入围</dt><dd><small>至少</small>{finalistCount}<small>队次</small></dd></div>
        <div><dt>赛道冠军</dt><dd>3<small>个 · 中国初赛</small></dd></div>
        <div><dt>金奖</dt><dd>2<small>项</small></dd></div>
        <div><dt>银奖</dt><dd><small>约</small>5<small>项</small></dd></div>
        <div><dt>铜奖</dt><dd>3<small>项</small></dd></div>
      </dl>
      <p className="ah-summary-note"><span>入围按赛季累计，同队同季计一次。2025–2026 取中国站决选 14 支。</span><strong>专项奖 · 最佳演说 2 项、最佳创新 1 项</strong></p>
    </div>

    <div className="ah-controls" role="group" aria-label="选择成绩赛季">
      {seasons.map((item, i) => <button key={item.year} type="button" aria-pressed={selected === i}
        aria-controls="ah-season" onClick={() => setSelected(i)}>
        <b>{item.year}</b><span>{item.finalists === null ? '比赛中' : item.finalists + ' 支入围'}</span>
      </button>)}
    </div>

    <div id="ah-season" aria-live="polite" aria-atomic="true">
      <section key={season.year} className="ah-detail" aria-labelledby="ah-headline">
        <header className="ah-detail-head"><span>{season.year} 赛季</span><h3 id="ah-headline">{season.headline}</h3></header>
        <div className="ah-detail-body">
          <div className="ah-overview">
            <h4>赛季概览</h4>
            <dl>
              <div><dt>入围记录</dt><dd>{season.qualification}</dd></div>
              <div><dt>赛道成绩</dt><dd>{season.ranking ?? unreported}</dd></div>
              <div><dt>获奖记录</dt><dd>{season.awards ?? unreported}</dd></div>
            </dl>
          </div>
          <table className="ah-teams" aria-label={season.year + ' 赛季具名队伍成绩'}>
            <thead><tr><th scope="col">团队</th><th scope="col">成绩</th></tr></thead>
            <tbody>{season.teams.length ? season.teams.map(([team, record]) =>
              <tr key={team}><th scope="row">{team}</th><td>{record}</td></tr>
            ) : <tr><td colSpan={2} className="ah-awaiting">本赛季团队成绩待公布</td></tr>}</tbody>
          </table>
        </div>
      </section>
    </div>
  </article>
}
