import { loadManifest, type Workflow } from '@universe/inscribe-learning'
import live from './live-screens.json'
import type { IconName } from '../components/Icon'

export const BASE = '/docs-inscribe'
export const APP = 'https://inscribe.bitcoinuniverse.io'
export const manifest = loadManifest()

/** Added below, and Stamps text: the Stamps page takes images only. */
const LEFT_OUT = new Set(['wf-ordinals-inscribe-file', 'wf-stamps-inscribe'])
const text = manifest.workflows.find((w) => w.id === 'wf-ordinals-inscribe')
/** Every workflow, with the Ordinals file one that the learning data names but does not describe. */
export const workflows: Workflow[] = text
  ? [{ ...text, walkthroughId: 'vw-ordinals-inscribe-text' }, {
    ...text,
    id: 'wf-ordinals-inscribe-file',
    goal: 'inscribe_file',
    title: 'Add a file with Ordinals',
    subview: 'file',
    intent: { ...text.intent, sub: 'file' },
    walkthroughId: 'vw-ordinals-inscribe-file',
    practiceScenarioId: 'ps-ordinals-inscribe-file',
  }, ...manifest.workflows.filter((w) => w !== text && !LEFT_OUT.has(w.id))]
  : manifest.workflows

const protocols = new Map(manifest.protocols.map((p) => [p.id, p]))
const screens = live.screens as Record<string, { url: string; steps: number; takenOn: string } | undefined>

export function protocolLabel(id: string): string {
  return protocols.get(id)?.label ?? id
}

/** Phone pictures of the live app for one walkthrough. */
export function screenshots(walkthroughId: string | null | undefined) {
  const entry = walkthroughId ? screens[walkthroughId] : undefined
  if (!entry || !walkthroughId) return null
  return {
    form: `${BASE}/screens/${walkthroughId}-1.webp`,
    fee: entry.steps > 1 ? `${BASE}/screens/${walkthroughId}-2.webp` : null,
    url: APP + entry.url,
    takenOn: entry.takenOn,
  }
}

type Task = { icon: IconName; title: string; form: string }

export function taskOf(workflow: Workflow): Task {
  const label = protocolLabel(workflow.protocolId)
  const carrier = workflow.protocolId === 'op_return' ? 'OP_RETURN' : label
  const token = workflow.protocolId === 'ordinals' ? 'collectible' : label
  switch (workflow.goal) {
    case 'inscribe_text': return { icon: 'text', title: `Write text with ${carrier}`, form: 'Type your text and add the address that will receive it.' }
    case 'inscribe_file': if (workflow.protocolId === 'stamps') return { icon: 'file', title: 'Make a stamp', form: 'Choose a small image and add the address that will receive it.' }
      return { icon: 'file', title: `Add a file with ${carrier}`, form: 'Choose your file and add the address that will receive it.' }
    case 'batch': return { icon: 'batch', title: 'Make many at once', form: 'Add one item per line, or repeat the same one.' }
    case 'collection': return { icon: 'collection', title: 'Start a collection', form: 'Choose the parent, then add the new item.' }
    case 'deploy_token': return { icon: 'deploy', title: `Launch a token with ${label}`, form: 'Choose a name, the supply and how many each mint gives.' }
    case 'mint_token': return { icon: 'mint', title: `Mint ${label}`, form: 'Pick the token, the amount and the address that will receive it.' }
    case 'etch_rune': return { icon: 'etch', title: `Launch a Rune${workflow.protocolId === 'runes' ? '' : ` with ${label}`}`, form: 'Choose a name, a symbol and the supply.' }
    case 'transfer_asset': return { icon: 'transfer', title: `Send ${workflow.protocolId === 'ordinals' ? 'a collectible' : label}`, form: `Pick the ${token} to send and paste the address.` }
    default: return { icon: 'practice', title: workflow.title, form: '' }
  }
}
