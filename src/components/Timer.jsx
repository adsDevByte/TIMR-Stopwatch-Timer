import React, { useState, useRef, useEffect } from 'react'
import Display from './Display'
import Controls from './Controls'
import './Timer.css'

const PRESETS = [
  { label: '1 min', seconds: 60 },
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: '25 min', seconds: 1500 },
]

export default function Timer() {
  const [totalMs, setTotalMs] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [inputH, setInputH] = useState('')
  const [inputM, setInputM] = useState('')
  const [inputS, setInputS] = useState('')
  const intervalRef = useRef(null)
  const endTimeRef = useRef(0)

  useEffect(() => {
    if (running) {
      endTimeRef.current = Date.now() + remaining
      intervalRef.current = setInterval(() => {
        const left = endTimeRef.current - Date.now()
        if (left <= 0) {
          setRemaining(0)
          setRunning(false)
          setFinished(true)
          clearInterval(intervalRef.current)
        } else {
          setRemaining(left)
        }
      }, 50)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const setFromInput = () => {
    const h = parseInt(inputH) || 0
    const m = parseInt(inputM) || 0
    const s = parseInt(inputS) || 0
    const ms = (h * 3600 + m * 60 + s) * 1000
    if (ms > 0) {
      setTotalMs(ms)
      setRemaining(ms)
      setFinished(false)
      setRunning(false)
    }
  }

  const applyPreset = (seconds) => {
    const ms = seconds * 1000
    setTotalMs(ms)
    setRemaining(ms)
    setFinished(false)
    setRunning(false)
    setInputH('')
    setInputM(String(Math.floor(seconds / 60)))
    setInputS(String(seconds % 60))
  }

  const handleStart = () => {
    if (remaining > 0) { setFinished(false); setRunning(true) }
  }
  const handlePause = () => setRunning(false)
  const handleReset = () => {
    setRunning(false)
    setRemaining(totalMs)
    setFinished(false)
  }

  const progress = totalMs > 0 ? (remaining / totalMs) : 0
  const circumference = 2 * Math.PI * 88
  const dashOffset = circumference * (1 - progress)

  return (
    <div className="timer">
      <div className="card">
        <div className="card-label">TIMER</div>

        {/* Ring Progress */}
        <div className="ring-container">
          <svg className="ring-svg" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="88" className="ring-bg" />
            <circle
              cx="100" cy="100" r="88"
              className={`ring-progress ${finished ? 'ring-done' : ''}`}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="ring-inner">
            <Display ms={remaining} compact />
            {finished && <div className="ring-done-label">TIME'S UP!</div>}
          </div>
        </div>

        {/* Input */}
        {!running && (
          <div className="time-inputs">
            <div className="input-group">
              <input
                type="number" min="0" max="99"
                value={inputH} onChange={e => setInputH(e.target.value)}
                onBlur={setFromInput} placeholder="00"
                className="time-input"
              />
              <label className="input-label">HRS</label>
            </div>
            <span className="input-sep">:</span>
            <div className="input-group">
              <input
                type="number" min="0" max="59"
                value={inputM} onChange={e => setInputM(e.target.value)}
                onBlur={setFromInput} placeholder="00"
                className="time-input"
              />
              <label className="input-label">MIN</label>
            </div>
            <span className="input-sep">:</span>
            <div className="input-group">
              <input
                type="number" min="0" max="59"
                value={inputS} onChange={e => setInputS(e.target.value)}
                onBlur={setFromInput} placeholder="00"
                className="time-input"
              />
              <label className="input-label">SEC</label>
            </div>
          </div>
        )}

        {/* Presets */}
        {!running && (
          <div className="presets">
            {PRESETS.map(p => (
              <button key={p.label} className="preset-btn" onClick={() => applyPreset(p.seconds)}>
                {p.label}
              </button>
            ))}
          </div>
        )}

        <Controls
          running={running}
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          hasTime={remaining > 0}
          disabled={remaining === 0 && !finished}
        />
      </div>
    </div>
  )
}
