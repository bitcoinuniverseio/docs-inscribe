import { useMemo, useState } from 'react'
import { estimateWorkflow } from '@universe/inscribe-learning/estimate'
import CostBar, { type CostPart } from '../components/CostBar'
import Icon, { type IconName } from '../components/Icon'
import { BASE, taskOf, workflows } from '../data/learn'

const SERVICE_FEE = 1500
// Only where this estimate matches the total the live app shows, checked at
// 1 sat/vB on 24 December 2026. The rest get their price in the app.
const MATCHES = ['wf-ordinals-inscribe', 'wf-ordinals-inscribe-file', 'wf-brc20-deploy', 'wf-brc20-mint', 'wf-src20-mint', 'wf-runes-mint', 'wf-tap-deploy', 'wf-tap-mint', 'wf-block20-mint', 'wf-dust20-deploy', 'wf-dust20-mint', 'wf-alkanes-mint']
const OPTIONS = MATCHES.flatMap((id) => workflows.filter((w) => w.id === id))
  .map((w) => ({ id: w.id, title: taskOf(w).title, feeModel: w.feeModel, sized: w.goal.startsWith('inscribe') }))

const RATES = [1, 5, 20, 50]

/** Made-up amounts that add up, so each picture can be checked by hand. */
const PICTURES = [
  { id: 'normal', label: 'A normal payment', from: 12000, parts: [
    { label: 'To your order', who: 'Pays the fees and your new item', sats: 6906, kind: 'service' },
    { label: 'Back to you', who: 'Your change', sats: 4794, kind: 'yours' },
    { label: 'Network fee', who: 'Paid to miners', sats: 300, kind: 'network' },
  ] },
  { id: 'nochange', label: 'No change comes back', from: 12000, parts: [
    { label: 'To your order', who: 'Pays the fees and your new item', sats: 6906, kind: 'service' },
    { label: 'Network fee', who: 'Everything left over goes to miners', sats: 5094, kind: 'network' },
  ] },
] as const

const CHECKS: ReadonlyArray<{ icon: IconName; title: string; text: string }> = [
  { icon: 'shield', title: 'Network', text: 'Mainnet in the app and in the wallet.' },
  { icon: 'transfer', title: 'Address', text: 'Compare all of it, not just the ends.' },
  { icon: 'cost', title: 'Total', text: 'The same number as in Inscribe.' },
  { icon: 'wallet', title: 'Change', text: 'It returns to your own address.' },
]

const EXERCISES = [
  { id: 'wrong-receiver', prompt: 'Two characters of the address do not match.', options: [
    { text: 'Sign anyway', correct: false, why: 'A wrong address can still be a real one. The money would be gone.' },
    { text: 'Reject and copy it again', correct: true, why: 'Copy it from the order page and compare all of it.' },
  ] },
  { id: 'wrong-network', prompt: 'The wallet shows a testnet address.', options: [
    { text: 'Sign, test coins are free', correct: false, why: 'The app and the wallet disagree. Something is wrong.' },
    { text: 'Reject and check the network', correct: true, why: 'Both must show the same network before you sign.' },
  ] },
  { id: 'missing-change', prompt: 'You pay from 12,000 sats. The order costs 6,906. No change is shown.', options: [
    { text: 'Sign, it will come back', correct: false, why: 'Nothing comes back. The leftover 5,094 sats go to miners.' },
    { text: 'Reject, the fee is too high', correct: true, why: 'Without change, everything left over becomes the network fee.' },
  ] },
  { id: 'stuck', prompt: 'Your payment is slow to confirm.', options: [
    { text: 'Send it again', correct: false, why: 'That pays twice.' },
    { text: 'Wait and watch the order', correct: true, why: 'The order continues once the first payment confirms.' },
  ] },
] as const

export default function TransactionLab() {
  const [workflowId, setWorkflowId] = useState(OPTIONS[0]?.id ?? '')
  const [bytes, setBytes] = useState(100)
  const [rate, setRate] = useState(5)
  const [picture, setPicture] = useState<(typeof PICTURES)[number]['id']>('normal')
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const option = OPTIONS.find((w) => w.id === workflowId)
  const estimate = useMemo(() => {
    if (!option) return null
    try {
      return estimateWorkflow({
        feeModel: option.feeModel,
        contentSizeBytes: option.sized ? bytes : 100,
        itemCount: 1,
        feeRateSatVb: rate,
        rateKind: 'user_entered',
        ...(option.feeModel === 'keyless_p2a' ? { receiverAddress: 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kygt080' } : {}),
      })
    } catch {
      return null
    }
  }, [option, bytes, rate])
  const parts: CostPart[] = estimate ? [
    { label: 'Network fee', who: 'Paid to miners', sats: estimate.networkFeeSats, kind: 'network' },
    { label: 'Service fee', who: 'Paid to Universe', sats: estimate.serviceFeeSats || SERVICE_FEE, kind: 'service' },
    { label: 'Stays yours', who: 'Sits with your new item', sats: estimate.outputValueSats, kind: 'yours' },
  ] : []
  const shown = PICTURES.find((p) => p.id === picture) ?? PICTURES[0]

  return (
    <div data-testid="transaction-lab">
      <section aria-labelledby="lab-estimate">
        <h2 id="lab-estimate">What will it cost?</h2>
        <div className="ins-lab ins-estimate">
          <div className="ins-lab__filters">
            <label className="ins-estimate__wide">
              <span>I want to</span>
              <select value={workflowId} onChange={(e) => setWorkflowId(e.target.value)} data-testid="estimate-workflow">
                {OPTIONS.map((w) => <option key={w.id} value={w.id}>{w.title}</option>)}
              </select>
            </label>
            {option?.sized ? <label>
              <span>Size in bytes</span>
              <input type="number" inputMode="numeric" min={1} max={4000000} value={bytes} onChange={(e) => setBytes(Math.min(4000000, Math.max(1, Number(e.target.value) || 1)))} />
            </label> : null}
            <label>
              <span>Fee rate, sat/vB</span>
              <input type="number" inputMode="decimal" min={0.1} step={0.1} value={rate} onChange={(e) => setRate(Math.max(0.1, Number(e.target.value) || 0.1))} />
            </label>
          </div>
          <div className="ins-pills" role="group" aria-label="Common fee rates">
            {RATES.map((r) => <button key={r} type="button" aria-pressed={rate === r} onClick={() => setRate(r)}>{r} sat/vB</button>)}
          </div>
          <div data-testid="estimate-result" aria-live="polite">
            {estimate
              ? <CostBar parts={parts} totalLabel="About" />
              : <p>No estimate for these numbers. Inscribe shows the exact price.</p>}
            <p>An estimate. Your wallet's own payment adds a small network fee. Inscribe shows the exact total before you sign.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="lab-anatomy">
        <h2 id="lab-anatomy">Where your sats go</h2>
        <div className="ins-pills" role="group" aria-label="Example payment">
          {PICTURES.map((p) => <button key={p.id} type="button" aria-pressed={picture === p.id} onClick={() => setPicture(p.id)}>{p.label}</button>)}
        </div>
        <div data-testid="tx-anatomy">
          <CostBar title={`Example: you pay from ${shown.from.toLocaleString('en-US')} sats`} parts={shown.parts.map((p) => ({ ...p }))} />
        </div>
      </section>

      <section aria-labelledby="lab-wallet-review">
        <h2 id="lab-wallet-review">Four checks before you sign</h2>
        <ul className="ins-checks">
          {CHECKS.map((c) => (
            <li key={c.title}><span className="ins-path__icon"><Icon name={c.icon} /></span><span><strong>{c.title}</strong>{c.text}</span></li>
          ))}
        </ul>
        <p>Something you do not recognize? Reject it. Nothing is lost.</p>
      </section>

      <section aria-labelledby="lab-exercises">
        <h2 id="lab-exercises">What would you do?</h2>
        <div className="ins-quiz">
          {EXERCISES.map((exercise) => {
            const chosen = answers[exercise.id]
            const result = chosen === undefined ? null : exercise.options[chosen]
            return (
              <fieldset key={exercise.id}>
                <legend>{exercise.prompt}</legend>
                {exercise.options.map((o, i) => (
                  <label key={o.text} className="ins-choice">
                    <input type="radio" name={exercise.id} checked={chosen === i} onChange={() => setAnswers((prev) => ({ ...prev, [exercise.id]: i }))} data-testid={`exercise-${exercise.id}-${i}`} />
                    <span>{o.text}</span>
                  </label>
                ))}
                <p role="status" className="ins-quiz__answer" data-correct={result ? String(result.correct) : undefined}>
                  {result ? <><strong>{result.correct ? 'Right.' : 'Not safe.'}</strong> {result.why}</> : null}
                </p>
              </fieldset>
            )
          })}
        </div>
      </section>
      <p><a className="ins-cta" href={`${BASE}/practice/sim/?scenario=ps-wallet-review`}>Practice a wallet review</a></p>
    </div>
  )
}
