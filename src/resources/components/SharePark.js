'use client'

import { useState } from 'react'

export function parkUrl(origin, id) {
  const url = new URL('/', origin)
  url.searchParams.set('park', id)
  url.hash = id
  return url.toString()
}

export default function SharePark({ park }) {
  const [status, setStatus] = useState('')
  const [manualText, setManualText] = useState('')
  const title = `${park.name} — Norwich Parking`
  async function copy(message = false) {
    const url = parkUrl(window.location.origin, park.id)
    const text = message ? `${park.name}\n${park.address}\nParking details, prices and directions: ${url}` : url
    setStatus('')
    setManualText('')
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(text)
      setStatus(message ? 'Message copied.' : 'Link copied.')
    } catch {
      setManualText(text)
      setStatus('Select and copy the text below.')
    }
  }
  async function share() {
    setStatus('')
    const data = { title, text: `${park.name}\n${park.address}\nParking details, prices and directions.`, url: parkUrl(window.location.origin, park.id) }
    if (!navigator.share || (navigator.canShare && !navigator.canShare(data))) {
      await copy(true)
      return
    }
    try { await navigator.share(data) }
    catch (error) { if (error.name !== 'AbortError') await copy(true) }
  }
  return <div className="park-share"><div className="park-share-actions"><button type="button" onClick={() => copy()} aria-label={`Copy link to ${park.name}`}>Copy link</button><button type="button" onClick={() => copy(true)} aria-label={`Copy message about ${park.name}`}>Copy message</button><button type="button" onClick={share} aria-label={`Share ${park.name}`}>Share <span aria-hidden="true">↗</span></button></div><p role="status">{status}</p>{manualText && <label className="manual-share">Text to copy<textarea readOnly value={manualText} rows={4} onFocus={event => event.target.select()}/></label>}</div>
}
