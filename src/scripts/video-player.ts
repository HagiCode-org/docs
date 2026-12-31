import { sendGaEvent } from '@hagicode/hagilight-core/analytics-events'

// Click-to-load players. Without this script every player stays a plain link to the watch page or file.
// One video plays at a time; with save-data or reduced motion nothing starts until the visitor presses play.

const AV1 = 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"'
const H264 = 'video/mp4; codecs="avc1.640028, mp4a.40.2"'

const prefersStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

/** Third-party iframes cannot be paused from here, so one the visitor used is reloaded. */
const usedFrames = new Set<HTMLIFrameElement>()

function open(player: HTMLElement, trigger: HTMLAnchorElement) {
  const data = JSON.parse(player.dataset.video!)
  const portrait = data.portrait && window.matchMedia('(max-width: 40rem) and (orientation: portrait)').matches
  const files = portrait ? data.portrait : data.landscape
  const video = document.createElement('video')
  video.controls = true
  video.playsInline = true
  video.preload = 'metadata'
  video.poster = files.poster
  video.setAttribute('aria-label', trigger.dataset.title!)
  video.dataset.videoId = data.id
  video.classList.toggle('is-portrait', Boolean(portrait))
  for (const [src, type] of [[files.av1, AV1], [files.h264, H264]]) {
    const source = document.createElement('source')
    source.src = src
    source.type = type
    video.append(source)
  }
  const stage = player.querySelector<HTMLElement>('.hv__stage')!
  stage.prepend(video)
  stage.hidden = false
  player.classList.add('is-open')
  trigger.setAttribute('aria-expanded', 'true')
  video.focus()
  if (!prefersStill()) void video.play().catch(() => {})
}

for (const player of document.querySelectorAll<HTMLElement>('[data-video]')) {
  const trigger = player.querySelector<HTMLAnchorElement>('.hv__trigger')!
  // Upgraded to a button: keeping the href would let link analytics count a play as leaving the page.
  trigger.removeAttribute('href')
  trigger.setAttribute('role', 'button')
  trigger.setAttribute('aria-expanded', 'false')
  trigger.tabIndex = 0
  const activate = () => {
    const video = player.querySelector('video')
    if (!video) open(player, trigger)
    else if (video.paused) void video.play().catch(() => {})
    else video.pause()
  }
  trigger.addEventListener('click', activate)
  trigger.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    activate()
  })
}

const reported = new WeakSet<HTMLVideoElement>()

document.addEventListener(
  'play',
  (event) => {
    const playing = event.target
    if (!(playing instanceof HTMLVideoElement)) return
    for (const video of document.querySelectorAll('video')) if (video !== playing) video.pause()
    for (const frame of usedFrames) frame.src = frame.getAttribute('src')!
    usedFrames.clear()
    const id = playing.dataset.videoId
    if (id && !reported.has(playing)) {
      reported.add(playing)
      sendGaEvent({ category: 'navigation', label: `playVideo:${id}`, location: 'docs_video' })
    }
  },
  true,
)

// A click into an iframe player only shows up as the window losing focus.
window.addEventListener('blur', () => {
  setTimeout(() => {
    const frame = document.activeElement
    if (!(frame instanceof HTMLIFrameElement)) return
    usedFrames.add(frame)
    for (const video of document.querySelectorAll('video')) video.pause()
  })
})
