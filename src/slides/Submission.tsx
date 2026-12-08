import { useState, type CSSProperties, type ReactNode } from 'react';
import { briefSections, qualityGates, rubric } from '../data/submission';
import '../styles/submission.css';
import '../styles/mentorship.css';
import { Awards } from './Awards';
import { WebsiteShowcase } from './WebsiteShowcase';

const num = (i: number) => String(i + 1).padStart(2, '0');
function Header({ en, title, lead }: { en: string; title: string; lead?: string }) {
  return <header className="su-heading"><div className="su-eyebrow">{en}</div><h2>{title}</h2>{lead && <p>{lead}</p>}</header>;
}
function Icon({ type }: { type: 'canvas' | 'book' | 'film' | 'site' | 'circuit' | 'chart' | 'team' | 'lock' }) {
  const forms: Record<string, ReactNode> = {
    canvas: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 15h20M9 4v11m6-11v11m-3 0v5"/></>,
    book: <><path d="M6 3h14v18H6zM3 6v14M9 8h8M9 12h8M9 16h5"/></>,
    film: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 4v16m8-16v16M2 9h6m-6 6h6m8-6h6m-6 6h6"/></>,
    site: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M5 6.5h.5m2 0H8M6 13h8m-8 3h5"/></>,
    circuit: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/></>,
    chart: <><path d="M3 3v17h18M7 16v-3m5 3v-6m5 6V7M5 9l5-4 4 2 5-5"/></>,
    team: <><circle cx="12" cy="8" r="3"/><path d="M6 19v-2a6 6 0 0112 0v2zM18 4a3 3 0 010 6m2 3a5 5 0 012 5M6 4a3 3 0 000 6m-2 3a5 5 0 00-2 5"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3m-4 4v3"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{forms[type]}</svg>;
}

const submissionStages = [
  { title: '启动阶段', en: 'Activation Stage', items: [
    ['canvas', 'Lean Canvas', '精益画布'],
  ] },
  { title: '创新阶段', en: 'Innovation Stage', items: [
    ['book', 'Innovation Brief', '创新简报'],
    ['film', 'Innovation Video', '创新演示视频'],
    ['site', 'Official Website', '项目官网'],
  ] },
] as const;

const projectDeliverables = [
  ['品牌识别', 'Brand Identity', '设计项目标志，确定品牌用色和字体。'],
  ['产品原型', 'Product Prototype', '制作可操作的样机，演示产品的核心功能。'],
  ['商业计划', 'Business Plan', '说明谁会购买、如何定价，以及怎样找到首批客户。'],
  ['一分钟宣传片（PV）', 'One-Minute Promotional Video', '用 60 秒向目标用户展示产品解决了什么问题。'],
  ['大学申请十问', 'Application Reflections', '用十问梳理个人贡献，为 Common App 和加州大学申请积累素材。'],
  ['个人与团队过程记录', 'Project Journal', '按日期保存访谈、草图和原型照片，标注每位成员的贡献。'],
  ['项目社交媒体账号', 'Social Media', '建立项目账号，发布开发进展，收集用户反馈。'],
];

function Deliverables() {
  return <>
    <Header en="COMPETITION SUBMISSIONS" title="竞赛提交材料"/>
    <div className="su-packages">
      <article className="su-official">
        <div className="su-cap">CONRAD CHALLENGE · 全球赛区</div>
        <h3>官方赛事提交</h3>
        {submissionStages.map(stage => <section className="su-submission-stage" key={stage.en}>
          <h4>{stage.title}<span lang="en">{stage.en}</span></h4>
          <ul>{stage.items.map(([icon, en, cn]) => <li className="su-doc" key={en}>
            <Icon type={icon}/><b lang="en">{en}</b><span>{cn}</span>
          </li>)}</ul>
        </section>)}
        <p>简报须附引用清单（References），另可提交最多 2 份附件。</p>
      </article>
      <article className="su-internal">
        <div className="su-cap">STEMHUB PROJECT DELIVERABLES</div>
        <h3>内部孵化成果</h3>
        <ol>{projectDeliverables.map(([cn, en, detail], i) => <li key={en}>
          <small aria-hidden="true">{num(i)}</small>
          <div className="su-deliverable-name"><strong>{cn}</strong><span lang="en">{en}</span></div>
          <p>{detail}</p>
        </li>)}</ol>
      </article>
    </div>
  </>;
}

function Brief() {
  const [index, select] = useState(3);
  const item = briefSections[index];
  return <><Header en="THE INNOVATION BRIEF" title="十个问题，写清一个创新项目"/>
    <div className="su-brief"><div className="su-brief-body"><div className="su-limit"><b>3,000</b><span>英文词<br/>全文上限</span></div>
      <article key={index} aria-live="polite" className="su-answer"><div className="su-cap">SECTION {num(index)} · {item.words} WORDS</div><h3>{item.title}</h3><p>{item.question}</p></article>
      <small className="su-hint">选择右侧题目查看写作提示</small></div>
      <div className="su-wordlist"><div className="su-listhead"><span>简报章节</span><span>英文词数上限</span></div>
      {briefSections.map(({name, words}, i) => <button key={name} aria-pressed={i === index} onClick={() => select(i)}>
        <small>{num(i)}</small><b>{name}</b>
        <span className="su-wordtrack"><i style={{width:`${words/750*100}%`}}/></span><strong>{words}</strong>
        {i === index && <span className="su-mobile-explanation"><span className="su-mobile-brief-title">{item.title}</span>{item.question}</span>}
      </button>)}</div></div></>;
}

const videoExamples: { title: string; embedUrl?: string }[] = [
  { title: '案例 01' },
  { title: '案例 02' },
  { title: '案例 03' },
  { title: '案例 04' },
];

function Video() {
  return <div className="su-video-gallery">
    <Header en="PRODUCT VIDEO SHOWCASE" title="优秀产品视频案例"/>
    <ul className="su-video-grid" aria-label="哔哩哔哩视频案例">
      {videoExamples.map(({ title, embedUrl }) => <li key={title} className="su-video-slot">
        {embedUrl ? <iframe title={title} src={embedUrl} loading="lazy" allowFullScreen/> : <>
          <h3>{title}</h3>
          <div className="su-video-status"><Icon type="film"/><span>待添加视频</span></div>
        </>}
      </li>)}
    </ul>
  </div>;
}

function Judging() {
  const [index, select] = useState(0);
  const item = rubric[index];
  const outerRadius = 147;
  const innerRadius = 108;
  const halfGap = Math.PI / 180;
  const point = (radius: number, angle: number) =>
    `${(180 + radius * Math.cos(angle)).toFixed(3)} ${(180 + radius * Math.sin(angle)).toFixed(3)}`;
  let boundary = -Math.PI / 2;
  const sectors = rubric.map((criterion) => {
    const sweep = criterion.weight / 100 * Math.PI * 2;
    const midpoint = boundary + sweep / 2;
    const start = boundary + halfGap;
    boundary += sweep;
    const end = boundary - halfGap;
    const longArc = end - start > Math.PI ? 1 : 0;
    const path = [
      `M ${point(outerRadius, start)}`,
      `A ${outerRadius} ${outerRadius} 0 ${longArc} 1 ${point(outerRadius, end)}`,
      `L ${point(innerRadius, end)}`,
      `A ${innerRadius} ${innerRadius} 0 ${longArc} 0 ${point(innerRadius, start)} Z`,
    ].join(' ');
    return {
      criterion, path,
      direction: {
        '--su-sector-x': `${23 * Math.cos(midpoint)}px`,
        '--su-sector-y': `${23 * Math.sin(midpoint)}px`,
      } as CSSProperties,
    };
  });
  return <><Header en="HOW WILL YOUR INNOVATION BE JUDGED?" title="评委如何衡量你的创新？"/>
    <div className="su-judging"><div className="su-gauge">
      <svg viewBox="0 0 360 360" aria-hidden="true">
        <circle cx="180" cy="180" r="175" fill="none" stroke="#afc0c7" strokeWidth="1.5" strokeDasharray="1 6"/>
        {sectors.map(({criterion, path, direction}, i) =>
          <path key={criterion.name} d={path} fill={criterion.color} style={direction}
            className="su-gauge-sector" data-active={i === index}/>
        )}
      </svg>
      <div className="su-gauge-center" aria-live="polite" aria-atomic="true">
        <b>{item.weight}<small>%</small></b><span>{item.cn}</span>
      </div>
    </div>
    <div className="su-rubric">
      <div className="su-rubric-rows">{rubric.map((r,i) =>
        <button key={r.name} type="button" aria-pressed={i === index} aria-controls="rubric-details"
          onClick={() => select(i)} style={{'--su-sw':r.color} as CSSProperties}>
          <i aria-hidden="true"/><span>{r.name}</span><strong>{r.weight}%</strong>
        </button>
      )}</div>
      <article className="su-rubric-detail" id="rubric-details" aria-labelledby="rubric-detail-title">
        <header>
          <h3 id="rubric-detail-title">{item.cn} · 评分要点</h3>
          <a href="https://conrad.spacecenter.org/wp-content/uploads/2026/08/2026-2027-Conrad-Challenge-Student-Guide-Official.pdf#page=13"
            target="_blank" rel="noopener noreferrer">线上创新阶段 · 官方手册第 13 页 ↗</a>
        </header>
        <dl key={item.name}>{item.criteria.map(([label, guidance]) =>
          <div key={label}><dt>{label}</dt><dd>{guidance}</dd></div>
        )}</dl>
      </article>
    </div></div></>;
}

function Mentorship() {
  const weekends = [[5, 6], [12, 13], [19, 20], [26, 27]];
  const camps = [
    ['暑期 A 期', '7 月 19 日至 23 日', '周一至周五'],
    ['暑期 B 期', '8 月 9 日至 13 日', '周一至周五'],
    ['暑期 C 期', '8 月 16 日至 20 日', '周一至周五'],
    ['国庆 D 期', '10 月 2 日至 6 日', '周六至周三'],
  ];
  return <div className="su-training">
    <Header en="TRAINING & MENTORSHIP" title="让工程与商业指导同时进入项目" lead="团队负责决策，导师通过专业训练、一对一辅导和阶段复盘帮助团队验证选择。"/>
    <div className="su-mentors">
      <article><Icon type="circuit"/><small>ENGINEERING MENTORSHIP</small><h3>工程导师</h3><p>梳理技术路线，评估原型与验证方法。</p></article>
      <div className="su-link"/>
      <div className="su-team"><Icon type="team"/><strong>学生团队</strong><small>PROJECT TEAM</small></div>
      <div className="su-link"/>
      <article className="su-biz"><Icon type="chart"/><small>BUSINESS MENTORSHIP</small><h3>商业导师</h3><p>分析客户与市场，校验定价和商业假设。</p></article>
    </div>
    <div className="su-support">{[['Professional Training','专业课程'],['One-on-One Coaching','一对一辅导'],['Weekly Task Tracking','每周任务跟进'],['Online Support','线上答疑'],['Stage Reviews','阶段评审']].map(([en,cn])=><div key={en}><strong>{cn}</strong><span>{en}</span></div>)}</div>
    <section className="su-training-plan" aria-labelledby="su-plan-title">
      <header className="su-training-plan-head">
        <h3 id="su-plan-title">2027–2028 赛季 STEMHUB 指导计划</h3>
        <p>以下日期均为 2027 年</p>
      </header>
      <div className="su-training-calendars">
        <section aria-labelledby="su-plan-online">
          <header><h4 id="su-plan-online">线上讲座</h4><p>连续四个周末，每周涵盖工程与商业。</p></header>
          <table aria-labelledby="su-plan-online">
            <thead><tr><th scope="col">周末</th><th scope="col">周六 · 线上</th><th scope="col">周日 · 线上</th></tr></thead>
            <tbody>{weekends.map(([sat, sun], index) =>
              <tr key={sat}><th scope="row">第 {index + 1} 周</th><td>6 月 {sat} 日</td><td>6 月 {sun} 日</td></tr>
            )}</tbody>
          </table>
        </section>
        <section aria-labelledby="su-plan-camps">
          <header><h4 id="su-plan-camps">线下集训</h4><p>暑期三期，国庆一期。</p></header>
          <table aria-labelledby="su-plan-camps">
            <thead><tr><th scope="col">期别</th><th scope="col">日期</th><th scope="col">星期</th></tr></thead>
            <tbody>{camps.map(([name, date, weekdays]) =>
              <tr key={name}><th scope="row">{name}</th><td>{date}</td><td>{weekdays}</td></tr>
            )}</tbody>
          </table>
        </section>
      </div>
    </section>
  </div>;
}

const reviewKey = 'stemhub-conrad-2027-quality-review';
function readChecks(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(reviewKey) || '[]');
    return Array.isArray(parsed) ? [...new Set(parsed.filter((v): v is string => typeof v === 'string' && /^[0-4]-[0-2]$/.test(v)))] : [];
  } catch { return []; }
}
function Quality() {
  const [index, select] = useState(0);
  const [checked,setChecked] = useState(readChecks);
  const gate = qualityGates[index];
  function toggle(key:string) {
    const next = checked.includes(key) ? checked.filter(k=>k!==key) : [...checked,key];
    setChecked(next);
    try { localStorage.setItem(reviewKey,JSON.stringify(next)); } catch { /* Keep checks available for this presentation. */ }
  }
  return <div className="su-quality">
    <Header en="FIVE STAGES OF PROJECT REVIEW" title="从立项到路演的五轮专业评审"
      lead="在 STEMHUB 的五轮内部评审中，工程与商业导师逐项核验团队证据，从首次用户访谈一直追踪到最终答辩。"/>
    <div className="su-review">
      <div className="su-gates" role="group" aria-label="选择评审轮次">
        {qualityGates.map((entry, i) => {
          const completed = entry.checks.filter((_, j) => checked.includes(`${i}-${j}`)).length;
          return <button key={entry.name} type="button" aria-pressed={i === index}
            aria-controls="quality-checks" onClick={() => select(i)}>
            <small>{num(i)}</small><span><b>{entry.cn}</b><em>{entry.name}</em></span>
            <strong aria-label={`已复核 ${completed} 项，共 3 项`}>{completed}/3</strong>
          </button>;
        })}
      </div>
      <article className="su-gate-content" id="quality-checks" aria-labelledby="quality-question">
        <div className="su-cap">{gate.cn} · 验收清单</div><h3 id="quality-question">{gate.question}</h3>
        <div className="su-checks">{gate.checks.map(([deliverable, evidence], j) => {
          const key = `${index}-${j}`;
          return <label key={key}>
            <input type="checkbox" checked={checked.includes(key)} onChange={() => toggle(key)}/>
            <span><b>{deliverable}</b><span>{evidence}</span></span>
          </label>;
        })}</div>
      </article>
    </div>
    <div className="su-criteria"><b>评审维度</b>
      {['问题与价值','创新性','技术实现','验证证据','商业可行性','路演表达','团队协作'].map(label => <span key={label}>{label}</span>)}
    </div>
  </div>;
}

const pages = [Deliverables, Brief, WebsiteShowcase, Video, Judging, Awards, Mentorship, Quality];
export function Submission({n}: {n:number}) {
  const Page = pages[n-9];
  return Page ? <section className={`su-slide su-p${n}`}><Page/></section> : null;
}
