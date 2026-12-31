import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

import { VIDEO_TOPICS } from '../src/data/videos/topics.mjs'

const root = new URL('../', import.meta.url)
const snapshot = JSON.parse(readFileSync(new URL('src/data/videos/series.json', root), 'utf8'))

void test('every episode is in exactly one topic', () => {
  const listed = VIDEO_TOPICS.flatMap((topic) => topic.episodes.map(([n]) => n)).sort((a, b) => a - b)
  assert.deepEqual(listed, snapshot.series.flatMap((video) => video.episode ?? []))
})

void test('every episode links to an existing Docs page', () => {
  for (const [n, page] of VIDEO_TOPICS.flatMap((topic) => topic.episodes)) {
    const file = `src/content/docs${page.replace(/\/$/u, '')}`
    assert.ok(['.mdx', '.md', '/index.mdx'].some((ext) => existsSync(new URL(file + ext, root))), `EP ${n}: ${page}`)
  }
})
