import { useEffect, useState } from 'react'
import { Icon } from './Icons'

const photos = [
  { file: 'summit-apollo12.webp', year: '1969', title: '皮特·康莱德在月面检查探测器', credit: 'NASA', alt: '皮特·康莱德在月面查看勘测者 3 号，远处是阿波罗 12 号登月舱。', position: '50% 53%' },
  { file: 'conrad-atlantis.webp', year: '2016', title: '参赛学生走近亚特兰蒂斯号', credit: 'U.S. Navy / Brandon Martin', alt: '肯尼迪航天中心内，康莱德挑战的参赛学生站在亚特兰蒂斯号航天飞机下方。', position: '48% 50%' },
  { file: 'conrad-nancy.webp', year: '2022', title: '南希·康莱德与赛事校友交流', credit: 'Israbi / Wikimedia Commons · CC BY-SA 4.0', alt: '创办人南希·康莱德坐在蓝色扶手椅上，手持麦克风在创新峰会上发言。', position: '50% 35%' },
  { file: 'summit-stage.webp', year: '2025', title: '创新峰会的航空航天专场', credit: 'Conrad Challenge / Space Center Houston', alt: '观众面向会场舞台，屏幕显示航空航天赛道名称。', position: '50% 48%' },
  { file: 'summit-team.webp', year: '2025', title: '峰会参与者与航天展品合影', credit: 'Conrad Challenge / Space Center Houston', alt: '五位创新峰会参与者站在航天展品前合影。', position: '50% 50%' },
  { file: 'summit-celebration.webp', year: '2025', title: '峰会现场的欢迎队列', credit: 'Conrad Challenge / Space Center Houston', alt: '参与者从同伴举起双臂组成的拱门中走过。', position: '50% 48%' },
]

const slideInterval = 1500
const reducedMotion = '(prefers-reduced-motion: reduce)'

export function ChallengeGallery() {
  const [frame, setFrame] = useState({ active: 0, previous: -1 })
  const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotion).matches)
  const [visible, setVisible] = useState(() => !document.hidden)
  const current = photos[frame.active]

  function advance(step: number) {
    setFrame(({ active }) => ({
      active: (active + step + photos.length) % photos.length,
      previous: active,
    }))
  }

  function stepManually(step: number) {
    setPlaying(false)
    advance(step)
  }

  useEffect(() => {
    const media = window.matchMedia(reducedMotion)
    const onMotionChange = () => { if (media.matches) setPlaying(false) }
    const onVisibilityChange = () => setVisible(!document.hidden)
    media.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      media.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => advance(1), slideInterval)
    return () => window.clearInterval(timer)
  }, [playing, visible])

  return <figure className="ch-gallery" aria-label="康莱德历史与峰会照片轮播">
    <div className="ch-gallery-frame">
      {photos.map((photo, i) => <img key={photo.file}
        src={'./assets/images/' + photo.file} alt={photo.alt}
        style={{ objectPosition: photo.position }}
        data-active={i === frame.active} data-previous={i === frame.previous}
        data-first={frame.previous === -1}
        aria-hidden={i !== frame.active}/>)}
      <div className="ch-gallery-caption" aria-live={playing ? 'off' : 'polite'}>
        <div key={frame.active}><span>{current.year}</span><strong>{current.title}</strong></div>
      </div>
    </div>
    <figcaption className="ch-gallery-footer">
      <div className="ch-gallery-info">
        <span className="ch-gallery-count" aria-label={'第 ' + (frame.active + 1) + ' 张，共 ' + photos.length + ' 张'}>
          {String(frame.active + 1).padStart(2, '0')} <span>/ {String(photos.length).padStart(2, '0')}</span>
        </span>
        <span className="ch-gallery-credit">{current.credit}</span>
      </div>
      <div className="ch-gallery-controls">
        <button type="button" aria-label="上一张照片" title="上一张照片" onClick={() => stepManually(-1)}><Icon name="left"/></button>
        <button type="button" aria-label={playing ? '暂停轮播' : '播放轮播'} title={playing ? '暂停轮播' : '播放轮播'} onClick={() => setPlaying(!playing)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M6.5 5h3.7v14H6.5zm7.3 0h3.7v14h-3.7z"/> : <path d="M7 4.5v15l12-7.5z"/>}
          </svg>
        </button>
        <button type="button" aria-label="下一张照片" title="下一张照片" onClick={() => stepManually(1)}><Icon name="right"/></button>
      </div>
    </figcaption>
  </figure>
}
