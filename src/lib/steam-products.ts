import type { PromotionImage } from '@/lib/blog-promotions'

export type SteamProductKey = 'hagicode' | 'turbo-engine' | 'sponsor-pack' | 'hagicode-plus'

export interface DocsSteamProduct {
  key: SteamProductKey
  title: string
  description: string
  ctaLabel: string
  href: string
  platform: string
  kind: 'application' | 'dlc' | 'bundle'
  image: PromotionImage | null
}

const fallbackProducts: Record<SteamProductKey, Omit<DocsSteamProduct, 'key'>> = {
  hagicode: {
    title: 'HagiCode',
    description: 'Steam edition entry for HagiCode.',
    ctaLabel: 'View on Steam',
    href: 'https://store.steampowered.com/app/4625540/Hagicode/',
    platform: 'Steam',
    kind: 'application',
    image: null,
  },
  'turbo-engine': {
    title: 'Turbo Engine DLC',
    description: 'Expand proposal concurrency and unlock deeper workspace customization.',
    ctaLabel: 'View DLC',
    href: 'https://store.steampowered.com/app/4635480/Hagicode__Turbo_Engine/',
    platform: 'Steam',
    kind: 'dlc',
    image: null,
  },
  'sponsor-pack': {
    title: 'Sponsor Pack',
    description: 'Supporter DLC for users who want visible long-term project support rewards.',
    ctaLabel: 'View on Steam',
    href: 'https://store.steampowered.com/app/4625540/Hagicode/',
    platform: 'Steam',
    kind: 'dlc',
    image: null,
  },
  'hagicode-plus': {
    title: 'Hagicode Plus',
    description: 'Official bundle combining the Steam main edition with Turbo Engine DLC.',
    ctaLabel: 'View Bundle',
    href: 'https://store.steampowered.com/bundle/73989/Hagicode_Plus/',
    platform: 'Steam',
    kind: 'bundle',
    image: null,
  },
}

// Static product data. Docs does not read the Index promotion documents at build time.
export function getDocsSteamProduct(key: SteamProductKey): DocsSteamProduct {
  return { key, ...fallbackProducts[key] }
}

export function getDocsSteamProducts(): Record<SteamProductKey, DocsSteamProduct> {
  return {
    hagicode: getDocsSteamProduct('hagicode'),
    'turbo-engine': getDocsSteamProduct('turbo-engine'),
    'sponsor-pack': getDocsSteamProduct('sponsor-pack'),
    'hagicode-plus': getDocsSteamProduct('hagicode-plus'),
  }
}
