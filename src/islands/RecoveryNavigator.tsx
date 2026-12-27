import { useMemo, useState } from 'react'
import { walkRecoveryTable, type RecoveryOutcome } from '@universe/inscribe-learning'
import Icon from '../components/Icon'
import { APP, BASE } from '../data/learn'
import table from '../../data/recovery-decision-table.json'

const outcomes: readonly RecoveryOutcome[] = table.outcomes as unknown as RecoveryOutcome[]
/** Where the button leads, when the next step has a page of its own. */
const OPEN: Record<string, { path: string; label: string }> = {
  'recovery-stuck-payment': { path: '/fix-payment', label: 'Fix a stuck payment' },
  'recovery-padding-recoverable': { path: '/recover-sats', label: 'Recover sats' },
  'recovery-expired-quote': { path: '/inscribe', label: 'New order' },
  'recovery-closed-tab': { path: '/home', label: 'Find my order' },
  'recovery-failed-reveal': { path: '/activity', label: 'Open Activity' },
  'recovery-order-in-progress': { path: '/activity', label: 'Open Activity' },
  'recovery-done-not-visible': { path: '/portfolio', label: 'Open Portfolio' },
}
/** Outcomes that a person has to look at. */
const ASK = new Set(['recovery-underpayment-contact', 'recovery-payment-not-detected', 'recovery-failed-reveal'])
const STATE: Record<string, { label: string; tone: string }> = {
  irreversible: { label: 'Cannot be undone', tone: 'irreversible' },
  recoverable: { label: 'Can be fixed', tone: 'recoverable' },
  wait: { label: 'Wait for now', tone: 'wait' },
  action_required: { label: 'You need to act', tone: 'action' },
}

function firstUnanswered(answers: Record<string, string>): string | null {
  let nodeId = table.entry
  for (let hop = 0; hop < 64; hop += 1) {
    const question = table.questions.find((q) => q.id === nodeId)
    if (!question) return null
    const given = answers[question.id]
    if (given == null) return question.id
    const option = question.options.find((o) => o.value === given)
    if (!option) return question.id
    nodeId = option.next
  }
  return null
}

export default function RecoveryNavigator() {
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const currentQuestionId = useMemo(() => firstUnanswered(answers), [answers])
  const current = table.questions.find((q) => q.id === currentQuestionId) ?? null
  const outcomeId = currentQuestionId == null ? walkRecoveryTable(table, answers).outcomeId : null
  const outcome: RecoveryOutcome | null = outcomeId
    ? outcomes.find((o) => o.id === outcomeId) ?? null
    : null

  const set = (questionId: string, value: string) =>
    setAnswers((prev) => {
      // Changing an earlier answer clears everything after it.
      const next: Record<string, string> = {}
      let nodeId = table.entry
      for (let hop = 0; hop < 64; hop += 1) {
        const question = table.questions.find((q) => q.id === nodeId)
        if (!question) break
        const use = question.id === questionId ? value : prev[question.id]
        if (use == null) break
        next[question.id] = use
        const option = question.options.find((o) => o.value === use)
        if (!option) break
        nodeId = option.next
        if (question.id === questionId) break
      }
      return next
    })

  const answered = Object.keys(answers)
    .map((questionId) => table.questions.find((q) => q.id === questionId))
    .filter((q) => q != null)
  const back = () => {
    const last = answered[answered.length - 1]
    if (!last) return
    setAnswers((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => id !== last.id)))
  }
  const state = outcome ? STATE[outcome.reversibility] ?? { label: 'Not known', tone: 'unknown' } : null

  return (
    <div data-testid="recovery-navigator">
      {current ? (
        <fieldset className="ins-wizard__fieldset" key={current.id}>
          <legend className="ins-wizard__legend">{current.question}</legend>
          {current.options.map((option) => (
            <button key={option.value} type="button" className="ins-answer" onClick={() => set(current.id, option.value)} data-testid={`recovery-${current.id}-${option.value}`}>
              <span>{option.label}</span>
              <Icon name="arrow" />
            </button>
          ))}
        </fieldset>
      ) : outcome && state ? (
        <article className="ins-result" data-testid="recovery-outcome" aria-live="polite">
          <span className={`ins-badge ins-badge--${state.tone}`}>{state.label}</span>
          <h2>{outcome.title}</h2>
          {outcome.doNotPayAgain ? <p className="ins-result__stop"><Icon name="shield" /> <strong>Do not pay again.</strong></p> : null}
          <p>{outcome.diagnosis}</p>
          <p className="ins-result__next"><strong>Do this now</strong>{outcome.nextAction}</p>
          <details>
            <summary>What to avoid and what to save</summary>
            <ul>
              {[...outcome.stopConditions, ...outcome.whatNotToDo].map((text) => <li key={text}>{text}</li>)}
            </ul>
            {outcome.evidence.length > 0 ? (
              <>
                <p><strong>Save this</strong></p>
                <ul>{outcome.evidence.map((text) => <li key={text}>{text}</li>)}</ul>
              </>
            ) : null}
          </details>
          <p className="ins-plan__actions">
            {ASK.has(outcome.id) ? (
              <a className="ins-cta ins-cta--primary" href={`${BASE}/safety/order-recovery/#ask-us`}>Ask us</a>
            ) : (
              <a className="ins-cta ins-cta--primary" href={`${APP}${OPEN[outcome.id]?.path ?? ''}`} target="_blank" rel="noopener noreferrer">{OPEN[outcome.id]?.label ?? 'Open Inscribe'}</a>
            )}
            <a className="ins-cta" href={`${BASE}/safety/order-recovery/`}>Read the full guide</a>
          </p>
        </article>
      ) : null}
      {answered.length > 0 ? (
        <p className="ins-plan__more">
          <button type="button" className="ins-link" onClick={back}>Back</button>
          <button type="button" className="ins-link" onClick={() => setAnswers({})}>Start over</button>
        </p>
      ) : null}
    </div>
  )
}
