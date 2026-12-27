import type { IconName } from '../components/Icon'

/** One tile of the page map. `path` is an address of the app. */
export interface AppPage { path: string; title: string; text: string; icon?: IconName; logo?: string }

/** What people come to do, in their words. The app calls the last ones by the name in `text`. */
export const APP_PAGES: Record<'make' | 'own' | 'fix' | 'look', AppPage[]> = {
  make: [
    { path: '/inscribe?sub=text', title: 'Write text', text: 'A message or a note', icon: 'text' },
    { path: '/inscribe?sub=file', title: 'Add a file', text: 'Picture, sound, video', icon: 'file' },
    { path: '/stamps', title: 'Make a Stamp', text: 'A permanent picture', logo: 'stamps' },
    { path: '/brc20', title: 'Mint a token', text: 'BRC-20 and others below', logo: 'brc20' },
    { path: '/runes', title: 'Mint a Rune', text: 'Or start your own', logo: 'runes' },
    { path: '/studio', title: 'Build a live page', text: 'Ord Studio, for HTML', icon: 'batch' },
  ],
  own: [
    { path: '/portfolio', title: 'See what I own', text: 'Portfolio', icon: 'wallet' },
    { path: '/inscription-transfer', title: 'Send an item', text: 'Send', icon: 'transfer' },
    { path: '/activity', title: 'Follow my order', text: 'Activity', icon: 'arrow' },
    { path: '/watchlist', title: 'Follow an address', text: 'Watchlist', icon: 'check' },
  ],
  fix: [
    { path: '/fix-payment', title: 'Speed up a payment', text: 'Or cancel it', icon: 'recover' },
    { path: '/recover-sats', title: 'Take out extra sats', text: 'Your item stays safe', icon: 'cost' },
    { path: '/utxo-split', title: 'Split a coin', text: 'UTXO Split', icon: 'compare' },
    { path: '/customtx', title: 'Build a transaction', text: 'For experts', icon: 'deploy' },
  ],
  look: [
    { path: '/explore', title: 'Look into an address', text: 'Explore, no wallet needed', icon: 'compare' },
    { path: '/txt-search', title: 'Find a text', text: 'Text search', icon: 'text' },
    { path: '/mempool', title: 'See what is waiting', text: 'Mempool', icon: 'miner' },
    { path: '/tools', title: 'Check and decode', text: 'Bitcoin Tools', icon: 'practice' },
  ],
}
