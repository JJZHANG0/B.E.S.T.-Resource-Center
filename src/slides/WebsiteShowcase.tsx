import { useState } from 'react';
import '../styles/website-showcase.css';

const websiteCases = [
  {
    id: 'astercor', team: '天巡者', topic: '模块化太空机器人', url: 'https://astercor.space/',
    description: '从地面原型认识 Cora，再看团队如何用可替换模块，设想它协助航天员查找物资和记录任务的方式。',
  },
  {
    id: 'sitas', team: '加密目镜', topic: '科研图像真实性验证', url: 'https://www.sitas.tech/',
    description: '从一张科研图像的采集过程入手，观察 SITAS 如何解释图像来源，以及使用者为什么需要核验原始记录。',
  },
  {
    id: 'optispray', team: '田瞳', topic: '农用无人机喷雾漂移', url: 'https://optispray.tech/',
    description: '在喷雾模拟中改变风速，观察雾滴偏移与落点。再对照喷嘴台架测试，区分模拟预测与实测结果。',
  },
  {
    id: 'idia', team: '魔术墙', topic: 'AI 输入隐私保护', url: 'https://www.idia.cc/',
    description: '跟随 IDIA 的交互演示，看看文本或文件里的敏感信息如何被标出，以及分享给 AI 之前如何遮蔽这些内容。',
  },
  {
    id: 'gramo', team: '智味勺', topic: '饮食称重与记录', url: 'https://www.gramo.world/',
    description: '观察 Gramo 如何把勺内传感器测得的每口重量，与餐盘照片识别出的食物种类结合，生成饮食记录。',
  },
  {
    id: 'ariel', team: '智跑', topic: '轮式出行陪伴机器人', url: 'https://ariel.center/',
    description: '旋转 ARIEL 的概念模型，结合独立出行和携物场景，观察团队如何解释跟随、载物与手机端的配合。',
  },
];

type WebsiteCase = (typeof websiteCases)[number];

function ArrowOut() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 18 6M8 6h10v10"/></svg>;
}

function SitePreview({ site }: { site: WebsiteCase }) {
  const [live, setLive] = useState(false);
  const [missingPreview, setMissingPreview] = useState(false);
  const image = './assets/showcases/' + site.id;
  return <section className="ws-showcase" aria-label={site.team + '网站预览'}>
    <div className="ws-browser">
      <div className="ws-browser-bar">
        <span className="ws-browser-dots" aria-hidden="true"><i/><i/><i/></span>
        <span className="ws-address">{new URL(site.url).hostname}</span>
        <button type="button" className="ws-preview-toggle" aria-pressed={live} aria-controls="ws-site-preview"
          onClick={() => setLive(!live)}>{live ? '查看截图' : '浏览网站'}</button>
        <a className="ws-open" href={site.url} target="_blank" rel="noopener noreferrer"
          aria-label={`打开${site.team}原站（新标签页）`}>打开原站<ArrowOut/></a>
      </div>
      <div className="ws-viewport" id="ws-site-preview">
        {live ? <iframe title={site.team + ' · 网站预览'} src={site.url}
          referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-presentation"/> :
          missingPreview ? <div className="ws-placeholder">
            <p>首页截图暂时无法显示，可选择「浏览网站」或「打开原站」。</p>
          </div> : <div className="ws-screenshot" tabIndex={0} role="region" aria-label={site.team + '官网截图，可上下滚动'}
            onWheel={event => event.stopPropagation()}
            onKeyDown={event => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(event.key)) event.stopPropagation(); }}>
            <picture>
              <source media="(max-width:700px)" srcSet={image + '-mobile.webp'}/>
              <img src={image + '-desktop.webp'} alt={site.team + '团队官网首页'} onError={() => setMissingPreview(true)}/>
            </picture>
          </div>}
      </div>
    </div>
    <div className="ws-caption"><p>{live ? '若当前网络或浏览器无法显示原站，可选择「查看截图」，也可在新标签页打开原站。' : site.description}</p></div>
  </section>;
}

export function WebsiteShowcase() {
  const [selected, setSelected] = useState(websiteCases[0]);
  return <div className="ws-gallery">
    <header className="su-heading"><div className="su-eyebrow">PRODUCT WEBSITE SHOWCASE</div><h2>优秀产品网站案例</h2></header>
    <div className="ws-columns">
      <aside className="ws-index" aria-labelledby="ws-index-title">
        <h3 className="ws-index-title" id="ws-index-title">案例列表</h3>
        <ol className="ws-index-list">
          {websiteCases.map((site, index) => <li key={site.id}>
            <button type="button" aria-pressed={selected === site} aria-controls="ws-site-preview" onClick={() => setSelected(site)}>
              <span className="ws-index-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="ws-index-text"><strong>TEAM「{site.team}」</strong><small>{site.topic}</small></span>
              <span className="ws-index-arrow" aria-hidden="true">›</span>
            </button>
          </li>)}
        </ol>
      </aside>
      <SitePreview key={selected.id} site={selected}/>
    </div>
  </div>;
}
