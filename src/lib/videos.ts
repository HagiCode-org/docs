import snapshot from '../data/videos/series.json'
import { DOCS_LOCALE_RESOURCES } from '../i18n/generated/docs-locale-resources.mjs'
import { DOCS_ROUTE_TO_SOURCE_LOCALE, type DocsLocale } from './i18n'

export interface VideoFiles {
  av1: string
  h264: string
  poster: string
}

export interface VideoVersion {
  landscape: VideoFiles
  portrait?: VideoFiles
}

export interface SeriesText extends VideoVersion {
  title: string
  description: string
  /** Seconds. */
  duration: number
}

export interface SeriesVideo {
  id: string
  episode?: number
  zh: SeriesText
  en: SeriesText
}

export const SERIES = snapshot.series as SeriesVideo[]
export const OVERVIEW = snapshot.overview as Record<'zh' | 'en', VideoVersion>

// Every film exists in Chinese and English: Chinese pages play the Chinese one, all other languages the English one.
export function videoLanguage(locale: DocsLocale): 'zh' | 'en' {
  return locale === 'root' || locale === 'zh-Hant' ? 'zh' : 'en'
}

export function getVideo(episodeOrId: number | string): SeriesVideo {
  const video = SERIES.find((candidate) => (typeof episodeOrId === 'number' ? candidate.episode === episodeOrId : candidate.id === episodeOrId))
  if (!video) throw new Error(`Unknown video "${episodeOrId}"; run pnpm run videos:sync or fix the page.`)
  return video
}

/** Watch page on gallery.hagicode.com; en-US is the unprefixed locale there. */
export function galleryWatchUrl(locale: DocsLocale, id: string): string {
  const source = DOCS_ROUTE_TO_SOURCE_LOCALE[locale]
  return `https://gallery.hagicode.com${source === 'en-US' ? '' : `/${source}`}/videos/series/${id}/`
}

export function videoStrings(locale: DocsLocale): any {
  return DOCS_LOCALE_RESOURCES[DOCS_ROUTE_TO_SOURCE_LOCALE[locale] as keyof typeof DOCS_LOCALE_RESOURCES].videos
}

export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
