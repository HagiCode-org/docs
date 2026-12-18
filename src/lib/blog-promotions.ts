import { getDocsPromoteFallback } from '@/lib/docs-promote-fallback'

// Blog ads are static. Docs does not read the Index promotion documents at build time:
// the live promotion is rendered in the browser by PromotoBanner (see DocsPageFrame.astro).

export interface PromotionImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface ActivePromotion {
  id: string
  title: string
  description: string
  ctaLabel: string
  link: string
  platform: string | null
  badgeText: string
  image: PromotionImage | null
  source: 'fallback'
  payloadSignature: string
}

export interface BlogAdProps {
  hideAd?: boolean
  locale?: string
  promotions: ActivePromotion[]
}

export interface ResolveBlogAdPropsOptions {
  isBlogPost: boolean
  hideAd?: boolean
  locale?: string
}

export function resolveBlogPostVisibility(data?: { hideAd?: boolean; hideCta?: boolean }): { hideAd: boolean; hideCta: boolean } {
  return {
    hideAd: data?.hideAd ?? false,
    hideCta: data?.hideCta ?? false,
  }
}

function createFallbackPromotion(locale: string | null | undefined): ActivePromotion {
  const fallback = getDocsPromoteFallback(locale)
  const values = [fallback.id, fallback.badgeText, fallback.title, fallback.description, fallback.ctaLabel, fallback.link]
  return {
    id: fallback.id,
    title: fallback.title,
    description: fallback.description,
    ctaLabel: fallback.ctaLabel,
    link: fallback.link,
    platform: null,
    badgeText: fallback.badgeText,
    image: null,
    source: 'fallback',
    payloadSignature: `fallback:${values.map(encodeURIComponent).join('|')}`,
  }
}

export function getRenderableBlogPromotions(promotions: readonly ActivePromotion[] | null | undefined, locale: string | null | undefined): ActivePromotion[] {
  if (promotions && promotions.length > 0) {
    return promotions as ActivePromotion[]
  }

  return [createFallbackPromotion(locale)]
}

export function resolveBlogAdProps(options: ResolveBlogAdPropsOptions): BlogAdProps {
  const { isBlogPost, hideAd = false, locale } = options

  return {
    hideAd,
    locale,
    promotions: !isBlogPost || hideAd ? [] : getRenderableBlogPromotions(null, locale),
  }
}
