import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vite-plus/test'

import { getDocsPromoteFallback } from './docs-promote-fallback'
import { getRenderableBlogPromotions, resolveBlogAdProps, resolveBlogPostVisibility, type ActivePromotion } from './blog-promotions'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const readSource = (relativePath: string) => readFileSync(path.resolve(currentDir, relativePath), 'utf8')

describe('blog promotions', () => {
  it('returns locale-aware static fallback blog promotions', () => {
    expect(resolveBlogAdProps({ isBlogPost: true, locale: 'zh-CN' }).promotions).toEqual([
      expect.objectContaining({
        id: 'docs-product-overview-fallback-zh',
        title: '查看 HagiCode 产品概览',
        ctaLabel: '查看文档',
        source: 'fallback',
      }),
    ])

    expect(resolveBlogAdProps({ isBlogPost: true, locale: 'en-US' }).promotions).toEqual([
      expect.objectContaining({
        id: 'docs-product-overview-fallback-en',
        title: 'Explore the HagiCode Product Overview',
        source: 'fallback',
      }),
    ])
  })

  it('maps locales to the fallback copy', () => {
    expect(getDocsPromoteFallback('zh-Hant').id).toBe('docs-product-overview-fallback-zh')
    expect(getDocsPromoteFallback('ja-JP').id).toBe('docs-product-overview-fallback-en')
    expect(getDocsPromoteFallback(undefined).id).toBe('docs-product-overview-fallback-en')
  })

  it('keeps hideAd behavior and skips ads outside blog posts', () => {
    expect(resolveBlogAdProps({ isBlogPost: true, hideAd: true, locale: 'en' })).toEqual({ hideAd: true, locale: 'en', promotions: [] })
    expect(resolveBlogAdProps({ isBlogPost: false, locale: 'en' }).promotions).toEqual([])
  })

  it('keeps blog visibility flags configurable', () => {
    expect(resolveBlogPostVisibility()).toEqual({ hideAd: false, hideCta: false })
    expect(resolveBlogPostVisibility({ hideAd: true, hideCta: true })).toEqual({ hideAd: true, hideCta: true })
  })

  it('shares one resolved promotion list across blog regions', () => {
    const resolved: ActivePromotion[] = [
      {
        id: 'shared',
        title: 'Shared',
        description: 'Shared',
        ctaLabel: 'Open',
        link: '/shared/',
        platform: null,
        badgeText: 'Docs',
        image: null,
        source: 'fallback',
        payloadSignature: 'fallback:shared',
      },
    ]

    expect(getRenderableBlogPromotions(resolved, 'en')).toBe(resolved)
  })

  it('wires blog ads from static data and never reaches the Index at build time', () => {
    const markdownContentSource = readSource('../components/MarkdownContent.astro')
    const blogHeaderSource = readSource('../components/BlogHeaderAd.astro')
    const blogFooterSource = readSource('../components/BlogFooterAd.astro')

    expect(markdownContentSource).toContain('const blogAdProps = resolveBlogAdProps({')
    expect(markdownContentSource).toContain('<BlogHeaderAd {...blogAdProps} />')
    expect(markdownContentSource).toContain('<BlogFooterAd {...blogAdProps} />')
    expect(blogHeaderSource).toContain('promo.image ? (')
    expect(blogFooterSource).toContain('promo.image ? (')
    expect(blogFooterSource).not.toContain('dockerComposeUrl')

    for (const file of ['blog-promotions.ts', 'steam-products.ts', 'docs-promote-fallback.ts']) {
      const source = readSource(file)
      expect(source).not.toMatch(/fetch\(|index\.hagicode\.com|promote\.json|index-catalog/)
    }
  })
})
