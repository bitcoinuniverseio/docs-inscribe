import { useEffect, useState } from 'react'
import {
  parseProgressV2,
  exportPassport,
  importPassport,
  mergeProgress,
  type ProgressV2,
  type Passport,
} from '@universe/inscribe-learning'

const KEY = 'inscribe-docs-progress-v2'

function readProgress(): ProgressV2 {
  try {
    return parseProgressV2(JSON.parse(localStorage.getItem(KEY) ?? '{"version":2,"guides":{}}'))
  } catch {
    return { version: 2, guides: {} }
  }
}

export default function LearningPassport() {
  const [progress, setProgress] = useState<ProgressV2 | null>(null)
  const [passportText, setPassportText] = useState('')
  const [preview, setPreview] = useState<Passport | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setProgress(readProgress())
  }, [])

  const doExport = () => {
    const current = readProgress()
    setPassportText(exportPassport(current))
    setMessage('Copy this code and paste it on your other device.')
  }

  const doPreview = () => {
    try {
      setPreview(importPassport(passportText))
      setMessage('This code works.')
    } catch (error) {
      setPreview(null)
      setMessage(error instanceof Error ? error.message : 'Import failed.')
    }
  }

  const doImport = () => {
    if (!preview) return
    const merged = mergeProgress(readProgress(), preview.progress)
    localStorage.setItem(KEY, JSON.stringify(merged))
    setProgress(merged)
    setPreview(null)
    setPassportText('')
    setMessage('Progress added.')
  }

  const doDelete = () => {
    localStorage.removeItem(KEY)
    localStorage.removeItem('inscribe-docs-progress-v1')
    setProgress({ version: 2, guides: {} })
    setMessage('Progress deleted.')
  }

  const stepCount = progress ? Object.values(progress.guides).reduce((sum, g) => sum + g.steps.length, 0) : 0

  return (
    <details className="ins-lab" data-testid="learning-passport">
      <summary>Move your progress to another device</summary>
      <p>{stepCount === 1 ? '1 finished step' : `${stepCount} finished steps`} on this device. No wallet data is included.</p>
      <p className="ins-plan__actions">
        <button type="button" className="ins-btn ins-btn--primary" onClick={doExport} data-testid="passport-export">Export</button>
        <button type="button" className="ins-btn" onClick={doDelete} data-testid="passport-delete">Delete progress</button>
      </p>
      <label htmlFor="passport-text">Progress code</label>
      <textarea id="passport-text" rows={3} value={passportText} onChange={(e) => { setPassportText(e.target.value); setPreview(null) }} />
      <p><button type="button" className="ins-btn" onClick={doPreview} disabled={!passportText.trim()} data-testid="passport-preview">Check code</button></p>
      {message ? <p role="status">{message}</p> : null}
      {preview ? (
        <p data-testid="passport-preview-panel">
          {Object.keys(preview.progress.guides).length} guides from {preview.exportedAt.slice(0, 10)}.{' '}
          <button type="button" className="ins-btn ins-btn--primary" onClick={doImport} data-testid="passport-import">Add to this device</button>
        </p>
      ) : null}
    </details>
  )
}
