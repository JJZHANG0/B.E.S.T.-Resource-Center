import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icons';
import { awardRegions, type Award, type AwardRegion } from '../data/awards';
import '../styles/awards.css';

const drawerMedia = '(max-width: 700px), (max-width: 1024px) and (orientation: portrait)';

function AwardIcon({ kind }: { kind: NonNullable<Award['icon']> }) {
  let shape;
  if (kind === 'trophy') {
    shape = <>
      <path d="M9 7H4v2.5a6 6 0 0 0 6 6m13-8.5h5v2.5a6 6 0 0 1-6 6" fill="none"/>
      <path d="M8.5 5.5h15v5.7a7.5 7.5 0 0 1-15 0Z"/>
      <path d="M16 19v5m-3.2.4h6.4l2.8 3.2H10Z"/>
    </>;
  } else if (kind === 'flame') {
    shape = <path d="M17.4 3.8c.8 5.1-3 7.2-2.8 11.1 1.7-.8 3.3-2.7 3.9-5.1 4 3.8 6.2 7.1 6.2 10.2A8.7 8.7 0 0 1 7.3 20c0-3.9 1.9-6.6 4.9-10.1-.4 2.2-.1 3.5.4 4.6 0-5.1 3.4-6.6 4.8-10.7Z"/>;
  } else {
    shape = <>
      <path d="m5.8 3.5 4.2 0 6.7 8.8-4.4 2.5ZM26.2 3.5H22l-6.7 8.8 4.4 2.5Z"/>
      <circle cx="16" cy="19.9" r="8.5"/>
      <path d="m16 15.6 1.25 2.57 2.84.4-2.04 2 .48 2.81L16 22.05l-2.53 1.33.48-2.81-2.04-2 2.84-.4Z" fill="currentColor" stroke="none"/>
    </>;
  }
  return <svg className={'award-icon award-icon-' + kind} aria-hidden="true" viewBox="0 0 32 32"
    stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">{shape}</svg>;
}

function AwardDirectory({ region }: { region: AwardRegion }) {
  const [picked, setPicked] = useState<{ award: Award; group: string } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [overlay, setOverlay] = useState(() => window.matchMedia(drawerMedia).matches);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const sources = [picked?.award.source ?? region.source];
  if (picked?.award.reference) sources.push(picked.award.reference);

  useEffect(() => {
    const media = window.matchMedia(drawerMedia);
    const update = () => setOverlay(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    const pane = dialog.current;
    if (!pane) return;
    if (!expanded) {
      if (pane.open) pane.close();
      return;
    }
    if (pane.open && pane.matches(':modal') !== overlay) pane.close();
    if (!pane.open) {
      if (overlay) pane.showModal();
      else pane.show();
    }
    heading.current?.focus({ preventScroll: true });
  }, [expanded, overlay, picked]);

  function dismiss() {
    dialog.current?.close();
    setExpanded(false);
    opener.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!expanded || overlay) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('dialog:modal')) {
        event.preventDefault();
        dismiss();
      }
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [expanded, overlay]);

  function choose(award: Award, group: string, button: HTMLButtonElement) {
    if (expanded && picked?.award === award) {
      dismiss();
      return;
    }
    opener.current = button;
    setPicked({ award, group });
    setExpanded(true);
  }

  return <div className="award-directory">
    <div className="award-index">
      <div className="award-edition">{region.edition}</div>
      <div className={'award-groups award-groups-' + region.id}>
        {region.groups.map(group => <section className="award-group" key={group.name}>
          <h3>{group.name}</h3>
          <ul>{group.awards.map(award => <li key={award.name}>
            <button type="button" className="award-row" aria-expanded={expanded && picked?.award === award}
              aria-controls="award-drawer" aria-haspopup="dialog"
              onClick={event => choose(award, group.name, event.currentTarget)}>
              <span className="award-row-label">{award.icon && <AwardIcon kind={award.icon}/>}<span>{award.name}</span></span><Icon name="right"/>
            </button>
          </li>)}</ul>
        </section>)}
      </div>
    </div>
    <div className="award-visual">
      <figure className="award-photo">
        <img src="./assets/images/awards-summit.webp" alt="五名学生手持 Equinor 奖杯，与颁奖嘉宾合影。"/>
        <figcaption>2026 全球创新峰会<span>Equinor「探索更优」奖</span></figcaption>
      </figure>
      <dialog className="award-drawer" id="award-drawer" ref={dialog}
        aria-labelledby="award-drawer-title" aria-modal={expanded && overlay ? true : undefined}
        onCancel={event => { event.preventDefault(); dismiss(); }}
        onKeyDown={event => { if (overlay) event.stopPropagation(); }}
        onWheel={event => event.stopPropagation()}
        onTouchStart={event => event.stopPropagation()}
        onTouchEnd={event => event.stopPropagation()}
        onClick={event => {
          if (!overlay || event.target !== dialog.current) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
        }}>
        {picked && <div className="award-sheet">
          <div className="award-sheet-head">
            <span>{region.name}<i aria-hidden="true">/</i>{picked.group}</span>
            <button type="button" className="award-close" aria-label="关闭奖项说明" onClick={dismiss}><Icon name="close"/></button>
          </div>
          <div key={picked.award.name} className="award-copy">
            <h3 id="award-drawer-title" ref={heading} tabIndex={-1}>{picked.award.name}</h3>
            {picked.award.en && <p className="award-en" lang="en">{picked.award.en}</p>}
            <p className="award-description">{picked.award.description}</p>
            {picked.award.detail && <p className="award-detail">{picked.award.detail}</p>}
          </div>
          <nav className="award-sources" aria-label="本项说明的资料来源">
            {sources.map(source => <a key={source.url} className="award-source" href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}<span aria-hidden="true">↗</span>
            </a>)}
          </nav>
        </div>}
      </dialog>
    </div>
  </div>;
}

export function Awards() {
  const [region, setRegion] = useState(awardRegions[0]);
  return <div className="award-page">
    <header className="award-header su-heading">
      <div><div className="su-eyebrow">AWARDS &amp; RECOGNITION</div><h2>康莱德奖项设置</h2></div>
      <div className="award-switch" role="group" aria-label="选择赛区">
        {awardRegions.map(option => <button type="button" key={option.id} aria-pressed={region === option}
          onClick={() => setRegion(option)}>{option.name}</button>)}
      </div>
    </header>
    <AwardDirectory key={region.id} region={region}/>
  </div>;
}
