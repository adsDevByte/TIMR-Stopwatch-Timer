import React from 'react'
import './Display.css'

export default function Display({ ms, compact = false }) {
  const h = Math.floor(ms / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  const cs = Math.floor((ms % 1000) / 10)

  return (
    <div className={`display ${compact ? 'compact' : ''}`}>
      {h > 0 && (
        <>
          <span className="display-num">{String(h).padStart(2, '0')}</span>
          <span className="display-sep">:</span>
        </>
      )}
      <span className="display-num">{String(m).padStart(2, '0')}</span>
      <span className="display-sep">:</span>
      <span className="display-num">{String(s).padStart(2, '0')}</span>
      <span className="display-sep display-sep-small">.</span>
      <span className="display-num display-cs">{String(cs).padStart(2, '0')}</span>
    </div>
  )
}
