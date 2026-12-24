/** Protocol logos, the same files the app uses. A protocol without a published logo gets its initials. */
const LOGOS: Readonly<Record<string, string>> = {
  alkanes: 'alkanes', arc20: 'atomicals', atomicals: 'atomicals', atomicals_nft: 'atomicals', realms: 'atomicals', subrealms: 'atomicals',
  stamps: 'stamps', src20: 'stamps', src101: 'stamps',
  ordinals: 'ordinals', bitmap: 'ordinals', brc20: 'brc20', bitcoin: 'bitcoin', rare_sats: 'bitcoin',
  runes: 'runes', runes_native: 'runes', mezcal: 'mezcal',
  op_drop: 'op-drop', op_return: 'op-return', op_inscriptions: 'op-return', op_names: 'op-return',
  tap: 'tap', tap_doge: 'tap', dmt: 'tap', unat: 'tap',
}
export function logoFor(protocolId: string): string | null {
  const file = LOGOS[protocolId]
  return file ? `/docs-inscribe/logos/${file}.webp` : null
}
export function initialsFor(label: string): string {
  return label.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase()
}
