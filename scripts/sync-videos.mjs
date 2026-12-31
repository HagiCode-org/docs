// Writes src/data/videos/series.json, the committed snapshot of the videos the Docs pages play.
// Sources (both read-only, only needed to run this script, never at build time):
//   ../gallery/src/data/series.json                      brand film and 《HagiCode 实战录》 episodes
//   ../site at fd61f05, src/data/product-videos.ts       the overview short that used to be on the home page
// Usage: node scripts/sync-videos.mjs [--check]
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.join(root, 'src/data/videos/series.json')

const files = ({ av1, h264, poster }) => ({ av1, h264, poster })
const text = ({ title, description, duration, landscape, portrait }) => ({
  title,
  description,
  duration,
  landscape: files(landscape),
  ...(portrait ? { portrait: files(portrait) } : {}),
})

function readOverview() {
  const source = execFileSync('git', ['-C', path.join(root, '../site'), 'show', 'fd61f05:src/data/product-videos.ts'], { encoding: 'utf8' })
  const base = source.match(/OVERVIEW_BASE = '([^']+)'/u)?.[1]
  const urls = [...source.matchAll(/`\$\{OVERVIEW_BASE\}([^`]+)`/gu)].map((match) => `${base}${match[1]}`)
  const pick = (language, suffix) => {
    const url = urls.find((candidate) => candidate.includes(`.${language}.`) && candidate.endsWith(suffix))
    if (!base || !url) throw new Error(`Overview video URL not found: ${language} ${suffix}`)
    return url
  }
  return Object.fromEntries(
    ['zh', 'en'].map((language) => [
      language,
      { landscape: { av1: pick(language, '.av1.mp4'), h264: pick(language, '.h264.mp4'), poster: pick(language, '.poster.avif') } },
    ]),
  )
}

const series = JSON.parse(await readFile(path.join(root, '../gallery/src/data/series.json'), 'utf8'))
const snapshot = {
  overview: readOverview(),
  series: series
    .map((video) => ({ id: video.id, ...(video.episode === undefined ? {} : { episode: video.episode }), zh: text(video.zh), en: text(video.en) }))
    .sort((left, right) => (left.episode ?? 0) - (right.episode ?? 0)),
}
const output = `${JSON.stringify(snapshot, null, 2)}\n`

if (process.argv.includes('--check')) {
  if ((await readFile(target, 'utf8')) !== output) {
    console.error('src/data/videos/series.json is stale; run pnpm run videos:sync')
    process.exit(1)
  }
} else {
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, output)
}
console.log(`${snapshot.series.length} series videos ${process.argv.includes('--check') ? 'up to date' : 'written'}`)
