import type { IconName } from '../components/Icon'

/** What you will do in each practice run, in one line. */
export const PRACTICE: Record<string, { icon: IconName; title: string; text: string; logo?: string }> = {
  'ps-ordinals-inscribe-text': { icon: 'text', title: 'Write text', text: 'From a short message to a finished item', logo: 'ordinals' },
  'ps-ordinals-inscribe-file': { icon: 'file', title: 'Add a file', text: 'Put a picture on Bitcoin', logo: 'ordinals' },
  'ps-ordinals-batch': { icon: 'batch', title: 'Make many at once', text: 'Several items, one payment', logo: 'ordinals' },
  'ps-ordinals-collection': { icon: 'collection', title: 'Start a collection', text: 'Link new items to a parent', logo: 'ordinals' },
  'ps-brc20-deploy': { icon: 'deploy', title: 'Launch a token', text: 'Choose a name and the supply', logo: 'brc20' },
  'ps-brc20-mint': { icon: 'mint', title: 'Mint a token', text: 'Pick a token and an amount', logo: 'brc20' },
  'ps-runes-etch': { icon: 'etch', title: 'Launch a Rune', text: 'Name, symbol and supply', logo: 'runes' },
  'ps-transfer': { icon: 'transfer', title: 'Send an item', text: 'Pick it and check the address', logo: 'ordinals' },
  'ps-quote-review': { icon: 'cost', title: 'Read a price', text: 'See what each sat pays for' },
  'ps-wallet-review': { icon: 'wallet', title: 'Check your wallet', text: 'Spot a wrong total in time' },
  'ps-order-lifecycle': { icon: 'arrow', title: 'Follow an order', text: 'From payment to finished' },
  'ps-underpayment': { icon: 'recover', title: 'Paid too little', text: 'Add only what is missing' },
  'ps-stuck-payment': { icon: 'recover', title: 'Payment is stuck', text: 'Why waiting beats paying twice' },
  'ps-closed-tab-recovery': { icon: 'recover', title: 'Closed the tab', text: 'Get back to your order' },
  'ps-utxo-warning': { icon: 'shield', title: 'Protect an item', text: 'Do not spend it as a fee' },
  'ps-recoverability': { icon: 'shield', title: 'Can it be undone?', text: 'What can be fixed and what cannot' },
}
