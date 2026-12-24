import { useMemo, useState } from 'react'
import { comparisonRows, readinessOf } from '@universe/inscribe-learning'
import ProtocolLogo from '../components/ProtocolLogo'
import { BASE, manifest } from '../data/learn'

const OPERATIONS = [
  { value: '', label: 'All' },
  { value: 'inscribe', label: 'Write text or files' },
  { value: 'deploy', label: 'Launch a token' },
  { value: 'mint', label: 'Mint' },
  { value: 'etch', label: 'Launch a Rune' },
  { value: 'transfer', label: 'Send' },
]
const VERB: Record<string, string> = { inscribe: 'Write', deploy: 'Launch', mint: 'Mint', etch: 'Launch', transfer: 'Send' }
const STATE: Record<string, { label: string; tone: string }> = {
  ready: { label: 'Available', tone: 'released' },
  gated: { label: 'May be off', tone: 'gated' },
  read_only: { label: 'View only', tone: 'readonly' },
  incomplete: { label: 'Not finished', tone: 'incomplete' },
}
type Protocol = (typeof manifest.protocols)[number]
const STORED: ReadonlyArray<[RegExp, string]> = [
  [/^(Ordinals )?inscription|Ordinals/i, 'An Ordinals item'],
  [/Atomicals/i, 'An Atomicals item'],
  [/OP_DROP/, 'Transaction data'],
  [/OP_RETURN/, 'An OP_RETURN note'],
  [/Stamps|multisig/i, 'Bitcoin outputs'],
  [/^Witness/, 'Transaction data'],
]
const KEPT: ReadonlyArray<[RegExp, string]> = [
  [/546 sats/, '546 sats'],
  [/as fees|no postage/i, 'None, they pay the fees'],
  [/at least dust/i, 'A few hundred sats'],
  [/output value itself/i, 'The token is the sats'],
]
const first = (rules: ReadonlyArray<[RegExp, string]>, text: string | null | undefined) =>
  rules.find(([rule]) => rule.test(text ?? ''))?.[1] ?? 'Not known'

/** Rows that help someone choose, in plain words. The facts come from the learning data. */
const ROWS: ReadonlyArray<{ label: string; value: (protocol: Protocol, cell: (dimension: string) => string | null) => string }> = [
  { label: 'You can', value: (p) => verbs(p.operations) },
  { label: 'Stored as', value: (_, cell) => first(STORED, cell('Carrier')) },
  { label: 'Sats you keep', value: (_, cell) => first(KEPT, cell('Output value')) },
  { label: 'Many at once', value: (_, cell) => (cell('Batch behavior') === 'Batch supported' ? 'Yes' : 'One at a time') },
  { label: 'Collections', value: (_, cell) => (cell('Collections and parents') === 'Supported' ? 'Yes' : 'No') },
]

const verbs = (operations: readonly string[]) => [...new Set(operations.map((op) => VERB[op] ?? op))].join(', ') || 'View'

export default function ProtocolLab() {
  const [operation, setOperation] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const shown = useMemo(
    () => manifest.protocols
      .filter((p) => p.operations.length > 0 && (!operation || p.operations.includes(operation as never))),
    [operation],
  )
  const rows = useMemo(() => (selected.length >= 2 ? comparisonRows(manifest, selected) : []), [selected])
  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(-4)))

  return (
    <div data-testid="protocol-lab">
      <div className="ins-pills" role="group" aria-label="Show protocols that can" data-testid="filter-operation">
        {OPERATIONS.map((op) => (
          <button key={op.value} type="button" aria-pressed={operation === op.value} onClick={() => setOperation(op.value)}>{op.label}</button>
        ))}
      </div>

      <h2 className="ins-lab-title">Pick two to four to compare</h2>
      <ul className="ins-tiles" data-testid="protocol-matches">
        {shown.map((protocol) => {
          const state = STATE[readinessOf(protocol.state)] ?? { label: 'Not known', tone: 'unknown' }
          return (
            <li key={protocol.id}>
              <label className="ins-tile ins-tile--check">
                <input type="checkbox" checked={selected.includes(protocol.id)} onChange={() => toggle(protocol.id)} aria-label={`Compare ${protocol.label}`} />
                <ProtocolLogo id={protocol.id} label={protocol.label} size={56} />
                <span>{protocol.label}</span>
                <span className="ins-tile__note">{verbs(protocol.operations)}</span>
                {protocol.operations.length > 0 && state.tone !== 'released' ? <span className={`ins-badge ins-badge--${state.tone}`}>{state.label}</span> : null}
              </label>
            </li>
          )
        })}
      </ul>

      {selected.length > 0 ? (
        <div className="ins-compare-bar" role="status">
          {selected.length === 1
            ? <span>Pick one more</span>
            : <a className="ins-cta ins-cta--primary" href="#comparison">See {selected.length} side by side</a>}
          <button type="button" className="ins-link" onClick={() => setSelected([])}>Clear</button>
        </div>
      ) : null}

      <div id="comparison">
        {rows.length >= 2 ? (
          <div className="ins-compare" data-testid="protocol-comparison" tabIndex={0} role="region" aria-label="Comparison">
            <table>
              <thead>
                <tr>
                  <td />
                  {rows.map(({ protocol }) => (
                    <th scope="col" key={protocol.id}>
                      <ProtocolLogo id={protocol.id} label={protocol.label} size={48} />
                      <span>{protocol.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(({ label, value }) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {rows.map(({ protocol, cells }) => (
                      <td key={protocol.id}>{value(protocol, (dimension) => cells.find((c) => c.dimension === dimension)?.value ?? null)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
      <h2 className="ins-lab-title">View only</h2>
      <ul className="ins-logos">
        {manifest.protocols.filter((p) => p.operations.length === 0).map((p) => (
          <li key={p.id}><span className="ins-logos__item"><ProtocolLogo id={p.id} label={p.label} size={48} />{p.label}</span></li>
        ))}
      </ul>
      <p><a className="ins-cta ins-cta--primary" href={`${BASE}/guided/`}>Plan my creation</a></p>
    </div>
  )
}
