import React from 'react'
import './Controls.css'

export default function Controls({
  running,
  onStart,
  onPause,
  onReset,
  hasTime,
  disabled,
  onLap,
  showLap
}) {
  return (
    <div className="controls">
      {showLap ? (
        <button
          className="ctrl-btn ctrl-secondary"
          onClick={running ? onLap : onReset}
          disabled={!hasTime}
        >
          {running ? 'Lap' : 'Reset'}
        </button>
      ) : (
        <button
          className="ctrl-btn ctrl-secondary"
          onClick={onReset}
          disabled={!hasTime && !disabled}
        >
          Reset
        </button>
      )}

      {running ? (
        <button className="ctrl-btn ctrl-primary ctrl-pause" onClick={onPause}>
          <span className="ctrl-icon">⏸</span>
          Pause
        </button>
      ) : (
        <button
          className="ctrl-btn ctrl-primary ctrl-start"
          onClick={onStart}
          disabled={disabled}
        >
          <span className="ctrl-icon">▶</span>
          {hasTime ? 'Start' : 'Start'}
        </button>
      )}
    </div>
  )
}
