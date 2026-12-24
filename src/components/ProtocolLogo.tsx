import { initialsFor, logoFor } from '../data/logos'

/** Decorative: the protocol name is always written next to it. */
export default function ProtocolLogo({ id, label, size = 48 }: { id: string; label: string; size?: number }) {
  const src = logoFor(id)
  return src
    ? <img className="ins-logo" src={src} alt="" width={size} height={size} loading="lazy" decoding="async" />
    : <span className="ins-logo ins-logo--text" aria-hidden="true" style={{ width: size, height: size }}>{initialsFor(label)}</span>
}
