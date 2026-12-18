import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'
import { clearPromotionDocumentCache, loadPromotionDocuments, loadPromotions } from './promotions'

const json = (payload: unknown) => new Response(JSON.stringify(payload), { headers: { 'content-type': 'application/json' } })
const challenge = () => new Response(null, { status: 307, headers: { location: '/x', 'set-cookie': 'acw_tc=abc;path=/' } })

function stubFetch(answer: (url: string) => Response) {
  const calls: Array<{ url: string; init?: RequestInit }> = []
  vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
    calls.push({ url, init })
    return answer(url)
  })
  return calls
}

const healthy = (url: string) =>
  url.endsWith('/index-catalog.json')
    ? json({ entries: [{ id: 'promotion-flags', path: '/promote.json' }, { id: 'promotion-content', path: '/promote_content.json' }] })
    : url.endsWith('/promote.json')
      ? json({ promotes: [] })
      : json({ contents: [] })

beforeEach(() => {
  clearPromotionDocumentCache()
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  clearPromotionDocumentCache()
})

describe('promotion documents cache', () => {
  it('reads the three files once for many pages in one window, then again after it', async () => {
    const calls = stubFetch(healthy)
    for (let page = 0; page < 200; page++) await loadPromotionDocuments()
    expect(calls).toHaveLength(3)
    vi.advanceTimersByTime(5 * 60_000 + 1)
    await loadPromotionDocuments()
    expect(calls).toHaveLength(6)
  })

  it('does not follow redirects', async () => {
    const calls = stubFetch(healthy)
    await loadPromotionDocuments()
    expect(calls.every((c) => c.init?.redirect === 'manual')).toBe(true)
  })

  it('asks a challenged Index once per minute, not once per page, and recovers', async () => {
    let up = false
    const calls = stubFetch((url) => (up ? healthy(url) : challenge()))
    for (let page = 0; page < 200; page++) expect(await loadPromotions()).toEqual([])
    // the catalog fails (1 request), the fallback flags and content fail in parallel (2 requests)
    expect(calls).toHaveLength(3)
    vi.advanceTimersByTime(60_001)
    up = true
    await loadPromotions()
    expect(calls.length).toBeGreaterThan(3)
    await loadPromotions()
    const after = calls.length
    await loadPromotions()
    expect(calls).toHaveLength(after)
  })

  it('forceRefresh and a custom fetch bypass the cache', async () => {
    const calls = stubFetch(healthy)
    await loadPromotionDocuments()
    await loadPromotionDocuments({ forceRefresh: true })
    expect(calls).toHaveLength(6)
    const own = vi.fn(async (url: string) => healthy(url))
    await loadPromotionDocuments({ fetchImpl: own as unknown as typeof fetch })
    expect(own).toHaveBeenCalledTimes(3)
  })
})
