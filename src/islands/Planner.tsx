import { useEffect, useMemo, useRef, useState } from 'react'
import { buildInscribeLink, type Workflow } from '@universe/inscribe-learning'
import Icon, { type IconName } from '../components/Icon'
import ProtocolLogo from '../components/ProtocolLogo'
import { APP, BASE, manifest, protocolLabel, screenshots, taskOf, workflows } from '../data/learn'

const GOALS: ReadonlyArray<{ value: string; label: string; icon: IconName; href?: string }> = [
  { value: 'inscribe_text', label: 'Write text', icon: 'text' },
  { value: 'inscribe_file', label: 'Add a file', icon: 'file' },
  { value: 'batch', label: 'Make many at once', icon: 'batch' },
  { value: 'collection', label: 'Start a collection', icon: 'collection' },
  { value: 'deploy_token', label: 'Launch a token', icon: 'deploy' },
  { value: 'mint_token', label: 'Mint a token', icon: 'mint' },
  { value: 'etch_rune', label: 'Launch a Rune', icon: 'etch' },
  { value: 'transfer_asset', label: 'Send something', icon: 'transfer' },
  { value: 'recover_order', label: 'Fix an order', icon: 'recover', href: `${BASE}/recovery/navigator/` },
  { value: 'learn_free', label: 'Practice for free', icon: 'practice', href: `${BASE}/practice/` },
]

const actionable = workflows.filter((w) => w.state.actionable)

function protocolsFor(goal: string): string[] {
  return [...new Set(actionable.filter((w) => w.goal === goal).map((w) => w.protocolId))]
}

function workflowFor(goal: string, protocol: string): Workflow | null {
  return actionable.find((w) => w.goal === goal && w.protocolId === protocol) ?? null
}

function fromAddress(): { goal: string; protocol: string } {
  const params = new URLSearchParams(window.location.search)
  const goal = params.get('goal') ?? ''
  if (!GOALS.some((g) => g.value === goal && !g.href)) return { goal: '', protocol: '' }
  const protocol = params.get('protocol') ?? ''
  return { goal, protocol: protocolsFor(goal).includes(protocol) ? protocol : '' }
}

export default function Planner() {
  const [goal, setGoal] = useState('')
  const [protocol, setProtocol] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const read = () => {
      const next = fromAddress()
      setGoal(next.goal)
      setProtocol(next.protocol)
    }
    read()
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [])

  const options = useMemo(() => (goal ? protocolsFor(goal) : []), [goal])
  const picked = protocol || (options.length === 1 ? options[0] : '')
  const workflow = useMemo(() => (goal && picked ? workflowFor(goal, picked) : null), [goal, picked])

  const go = (nextGoal: string, nextProtocol: string) => {
    setGoal(nextGoal)
    setProtocol(nextProtocol)
    const params = new URLSearchParams()
    if (nextGoal) params.set('goal', nextGoal)
    if (nextProtocol) params.set('protocol', nextProtocol)
    const query = params.toString()
    window.history.pushState(null, '', query ? `${window.location.pathname}?${query}` : window.location.pathname)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  return (
    <div data-testid="planner">
      {workflow ? (
        <Plan workflow={workflow} heading={heading} onBack={() => (options.length > 1 ? go(goal, '') : go('', ''))} onRestart={() => go('', '')} />
      ) : goal ? (
        <section>
          <div className="ins-plan__top">
            <h2 ref={heading} tabIndex={-1}>Pick a protocol</h2>
            <button type="button" className="ins-btn" onClick={() => go('', '')}>Back</button>
          </div>
          <ul className="ins-tiles">
            {options.map((id) => (
              <li key={id}>
                <button type="button" className="ins-tile" onClick={() => go(goal, id)}>
                  <ProtocolLogo id={id} label={protocolLabel(id)} size={56} />
                  <span>{id === 'op_return' && goal.startsWith('inscribe') ? 'OP_RETURN' : protocolLabel(id)}</span>
                </button>
              </li>
            ))}
          </ul>
          <p><a href={`${BASE}/labs/protocols/`}>Not sure? Compare them.</a></p>
        </section>
      ) : (
        <section>
          <h2 ref={heading} tabIndex={-1}>What do you want to make?</h2>
          <ul className="ins-tiles">
            {GOALS.map((g) => (
              <li key={g.value}>
                {g.href ? (
                  <a className="ins-tile" href={g.href}><span className="ins-tile__icon"><Icon name={g.icon} size={32} /></span><span>{g.label}</span></a>
                ) : (
                  <button type="button" className="ins-tile" onClick={() => go(g.value, '')}>
                    <span className="ins-tile__icon"><Icon name={g.icon} size={32} /></span><span>{g.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function Plan({ workflow, heading, onBack, onRestart }: {
  workflow: Workflow
  heading: React.RefObject<HTMLHeadingElement | null>
  onBack: () => void
  onRestart: () => void
}) {
  const task = taskOf(workflow)
  const pictures = screenshots(workflow.walkthroughId)
  const link = buildInscribeLink({
    appOrigin: manifest.appOrigin,
    intent: { workspace: workflow.workspace, sub: workflow.subview, ...workflow.intent, network: 'mainnet' },
    docsReturnOrigins: manifest.docsReturnOrigins,
  }) ?? `${APP}/${workflow.workspace}`
  return (
    <article className="ins-plan" data-testid="planner-result">
      <div className="ins-plan__text">
        <div className="ins-plan__title">
          <ProtocolLogo id={workflow.protocolId} label={protocolLabel(workflow.protocolId)} size={64} />
          <h2 ref={heading} tabIndex={-1}>{task.title}</h2>
        </div>
        <ol className="ins-path">
          <li><span className="ins-path__icon"><Icon name={task.icon} /></span><span><strong>Fill in the form</strong>{task.form}</span></li>
          <li><span className="ins-path__icon"><Icon name="cost" /></span><span><strong>Check the total</strong>See every fee before your wallet opens.</span></li>
          <li><span className="ins-path__icon"><Icon name="wallet" /></span><span><strong>Sign in your wallet</strong>Match the address and the total. A confirmed payment is final.</span></li>
        </ol>
        <p className="ins-plan__actions">
          <a className="ins-cta ins-cta--primary" href={link} target="_blank" rel="noopener noreferrer">Open in Inscribe</a>
          {workflow.practiceScenarioId
            ? <a className="ins-cta" href={`${BASE}/practice/sim/?scenario=${workflow.practiceScenarioId}`}>Practice first</a>
            : null}
        </p>
        <p className="ins-plan__more">
          <button type="button" className="ins-link" onClick={onBack}>Back</button>
          <button type="button" className="ins-link" onClick={onRestart}>Start over</button>
          <a href={`${BASE}/create/what-it-costs/`}>What it costs</a>
        </p>
      </div>
      {pictures ? <img className="ins-phone" src={pictures.form} width={780} height={1560} alt={`The ${protocolLabel(workflow.protocolId)} form in Inscribe on a phone`} /> : null}
    </article>
  )
}
