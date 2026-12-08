import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const poster = './assets/earth/first-light.webp'
const rotation = './assets/earth/rotation.mp4'
const viewBox = '0 0 850 700'
const orbit = 'translate(455 345) rotate(-27)'

/** Project a small spacecraft on an inclined orbit into the plate's SVG coordinates. */
function placeSatellite(marker: SVGGElement, time: number) {
  const phase = 2.54 - (time / 21) * Math.PI * 2
  const tilt = -27 * Math.PI / 180
  const depth = Math.sin(phase)
  const x = 365 * Math.cos(phase)
  const y = 120 * depth
  const sx = 455 + x * Math.cos(tilt) - y * Math.sin(tilt)
  const sy = 345 + x * Math.sin(tilt) + y * Math.cos(tilt)
  const angle = -19 + 14 * Math.cos(phase)
  const scale = .85 + depth * .23
  marker.setAttribute('transform', `translate(${sx} ${sy}) rotate(${angle}) scale(${scale})`)
  // The far side passes behind the planet. Fade across the spacecraft's own width at the limb.
  const visible = depth > 0 ? 1 : Math.max(0, Math.min(1, (Math.hypot(x, y)-258) / 18))
  marker.setAttribute('opacity', String(visible))
}

export function OrbitalEarth() {
  const [needsGesture, setNeedsGesture] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const satellite = useRef<SVGGElement>(null)

  useEffect(() => {
    const host = wrap.current
    const video = film.current
    const marker = satellite.current
    if (!host || !video || !marker) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let disposed = false
    let lastTime = -1
    const position = () => {
      if (video.currentTime !== lastTime) {
        placeSatellite(marker, video.currentTime)
        lastTime = video.currentTime
      }
      if (!video.paused && !document.hidden) frame = requestAnimationFrame(position)
    }
    const startTracking = () => {
      setNeedsGesture(false)
      video.style.visibility = ''
      cancelAnimationFrame(frame)
      position()
    }
    const syncPlayback = () => {
      if (document.hidden || reduced.matches) {
        video.pause()
        cancelAnimationFrame(frame)
        if (reduced.matches) {
          setNeedsGesture(false)
          video.style.visibility = 'hidden'
          placeSatellite(marker, 0)
        }
        return
      }
      if (!video.hasAttribute('src')) video.src = rotation
      video.style.visibility = ''
      void video.play().catch((error: unknown) => {
        // The first rendered frame stays on screen when the device disallows autoplay.
        if (!disposed && video.paused) {
          video.style.visibility = 'hidden'
          if (error instanceof DOMException && error.name === 'NotAllowedError' && !reduced.matches) setNeedsGesture(true)
        }
      })
    }

    placeSatellite(marker, 0)
    video.addEventListener('playing', startTracking)
    document.addEventListener('visibilitychange', syncPlayback)
    reduced.addEventListener('change', syncPlayback)
    syncPlayback()
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (pointer:fine)', () => {
      const x = gsap.quickTo(host, 'x', { duration: .85, ease: 'power2.out' })
      const y = gsap.quickTo(host, 'y', { duration: .85, ease: 'power2.out' })
      const move = (event: PointerEvent) => {
        x((event.clientX / innerWidth - .5) * 8)
        y((event.clientY / innerHeight - .5) * 5)
      }
      window.addEventListener('pointermove', move)
      return () => window.removeEventListener('pointermove', move)
    })
    return () => {
      disposed = true
      media.revert()
      reduced.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      video.removeEventListener('playing', startTracking)
      video.pause()
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="orbital-plate" ref={wrap}>
    <div className="earth-figure" role="img" aria-label="倾斜自转的三维地球，云层之下的大陆经过晨昏线，卫星在轨道上绕行。">
      <svg className="earth-layer" viewBox={viewBox} aria-hidden="true">
        <defs>
          <linearGradient id="solar-limb" x1="0" y1=".8" x2=".93" y2=".18" gradientUnits="objectBoundingBox">
            <stop stopColor="#326fbe" stopOpacity=".04"/><stop offset=".46" stopColor="#64b7ff" stopOpacity=".29"/><stop offset=".9" stopColor="#94d7ff" stopOpacity=".83"/><stop offset="1" stopColor="#deefff" stopOpacity=".85"/>
          </linearGradient>
          <filter id="orbital-air" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="5.2"/></filter>
        </defs>
        <g fill="none" stroke="#9fb7c8">
          <circle cx="455" cy="345" r="301" strokeOpacity=".12"/>
          <circle cx="455" cy="345" r="307" strokeDasharray="1 10" strokeOpacity=".32"/>
          <ellipse transform={orbit} rx="365" ry="120" strokeOpacity=".38"/>
          <path d="M84 421h43m-22-8v16m626-267h38m-19-8v16" strokeOpacity=".55"/>
        </g>
        <circle cx="455" cy="345" r="267.8" fill="none" stroke="url(#solar-limb)" strokeWidth="7.2" filter="url(#orbital-air)"/>
      </svg>
      <div className="earth-disc" style={{backgroundImage:`url("${poster}")`}}>
        <video ref={film} muted loop playsInline preload="none" poster={poster} disablePictureInPicture aria-hidden="true"/>
      </div>
      <svg className="earth-layer earth-overlay" viewBox={viewBox} aria-hidden="true">
        <circle cx="455" cy="345" r="267.25" stroke="url(#solar-limb)" strokeWidth="1.8" fill="none"/>
        <path transform={orbit} d="M-365 0a365 120 0 0 0 730 0" stroke="#d3e7f7" strokeOpacity=".58" strokeWidth=".9" fill="none"/>
        <g ref={satellite} transform="translate(215 542) rotate(-30)" strokeLinejoin="round">
          <path d="M-14 0h27" fill="none" stroke="#b8c3cd" strokeWidth="1.6"/>
          <g fill="#274f75" stroke="#a0bacc" strokeWidth=".85"><path d="M-19-4h12v8h-12zM7-4h12v8H7z"/></g>
          <path d="M-15-4v8m4-8v8m22-8v8m4-8v8M-19 0h12M7 0h12" fill="none" stroke="#86a8c5" strokeWidth=".55"/>
          <path d="M-4-4 1-6 5-3 5 4 0 6-4 3z" fill="#d7aa6c" stroke="#e4d7b9" strokeWidth=".65"/>
          <path d="m0-2 5-1v7L0 6z" fill="#916c46"/><path d="m-4-4 4 2 5-1" fill="none" stroke="#fff1cd" strokeWidth=".8"/>
        </g>
        <g fill="none" stroke="#bfd4e3"><path d="M262 542l-34 40h-78" opacity=".48"/><circle cx="262" cy="542" r="6" stroke="#ff9c70" opacity=".6"/></g>
        <g fill="#ff965e"><circle cx="262" cy="542" r="2.5"/><circle cx="749" cy="158" r="2.6"/></g>
        <g className="plate-label"><text x="75" y="577">FIG. 01</text><text x="75" y="606">EARTH</text></g>
      </svg>
    </div>
    {needsGesture && <button type="button" className="earth-play" onClick={() => { void film.current?.play().catch(() => {}) }}>▶ 播放地球自转</button>}
    <div className="plate-caption"><span/> EARTH <b>/</b> AXIAL ROTATION</div>
  </div>
}
