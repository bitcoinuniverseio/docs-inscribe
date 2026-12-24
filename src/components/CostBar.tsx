import Icon, { type IconName } from './Icon'

export interface CostPart {
  label: string
  who: string
  sats: number
  kind: 'network' | 'service' | 'yours'
}

const ICON: Record<CostPart['kind'], IconName> = { network: 'miner', service: 'check', yours: 'wallet' }

/** Where every sat goes: one bar, one legend, one total. */
export default function CostBar({ parts, totalLabel = 'Total', title }: { parts: CostPart[]; totalLabel?: string; title?: string }) {
  const shown = parts.filter((part) => part.sats > 0)
  const total = shown.reduce((sum, part) => sum + part.sats, 0)
  return (
    <figure className="ins-cost">
      {title ? <figcaption className="ins-cost__title">{title}</figcaption> : null}
      <div className="ins-cost__bar" aria-hidden="true">
        {shown.map((part) => <span key={part.label} data-kind={part.kind} style={{ flexGrow: Math.max(part.sats, total * 0.06) }} />)}
      </div>
      <dl className="ins-cost__list">
        {shown.map((part) => (
          <div key={part.label} data-kind={part.kind}>
            <dt>
              <span className="ins-cost__icon"><Icon name={ICON[part.kind]} size={22} /></span>
              <span><strong>{part.label}</strong><span>{part.who}</span></span>
            </dt>
            <dd>{part.sats.toLocaleString('en-US')} sats</dd>
          </div>
        ))}
        <div className="ins-cost__total">
          <dt><strong>{totalLabel}</strong></dt>
          <dd>{total.toLocaleString('en-US')} sats</dd>
        </div>
      </dl>
    </figure>
  )
}
