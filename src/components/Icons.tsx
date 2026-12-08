export type IconName = 'left' | 'right' | 'grid' | 'full' | 'collapse' | 'note' | 'close' | 'keyboard'
const paths = {
  left: <path d="m14.5 5-7 7 7 7"/>,
  right: <path d="m9.5 5 7 7-7 7"/>,
  grid: <><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><rect x="14" y="14" width="6.5" height="6.5" rx="1"/></>,
  full: <path d="M3.5 9V3.5H9m6 0h5.5V9m0 6v5.5H15m-6 0H3.5V15"/>,
  collapse: <path d="M9 3v6H3m12-6v6h6m0 6h-6v6m-6 0v-6H3"/>,
  note: <><path d="M5 3.5h14v17H5zM8.5 8h7m-7 4h7m-7 4h4"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  keyboard: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m3 0h1m3 0h1m3 0h.1M6 12h1m3 0h1m3 0h1m3 0h.1M8 15h8"/></>
}
export function Icon({name}:{name:IconName}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
export function Brand() {
  return <div className="wordmark" aria-label="STEMHUB">
    <svg viewBox="0 0 40 34" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="19" cy="17" r="10.7"/><ellipse cx="19" cy="17" rx="18.5" ry="5.7" transform="rotate(-33 19 17)"/></g><circle cx="33.6" cy="7.7" r="2.8" fill="#ff8555"/></svg>
    <strong>STEMHUB</strong>
  </div>
}
