import React, { useState, useRef, useEffect } from 'react'
import Display from './Display'
import Controls from './Controls'
import './Stopwatch.css'

export default function Stopwatch() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const intervalRef = useRef(null)
  const startTimeRef = useRef(0)

  useEffect(() => {
    if (running) {
      startTimeRef.current = Date.now() - time
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current)
      }, 10)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const handleStart = () => setRunning(true)
  const handlePause = () => setRunning(false)
  const handleReset = () => {
    setRunning(false)
    setTime(0)
    setLaps([])
  }
  const handleLap = () => {
    if (running) setLaps(prev => [time, ...prev])
  }

  const formatLap = (ms) => {
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    const s = Math.floor((ms % 60000) / 1000)
    const cs = Math.floor((ms % 1000) / 10)
    if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`
  }

  return (
    <div className="stopwatch">
      <div className="card">
        <div className="card-label">STOPWATCH</div>
        <Display ms={time} />
        <Controls
          running={running}
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          hasTime={time > 0}
          onLap={handleLap}
          showLap
        />
      </div>

      {laps.length > 0 && (
        <div className="laps-card">
          <div className="laps-header">
            <span className="laps-title">LAPS</span>
            <span className="laps-count">{laps.length}</span>
          </div>
          <div className="laps-list">
            {laps.map((lap, i) => (
              <div key={i} className={`lap-item ${i === 0 ? 'latest' : ''}`}>
                <span className="lap-num">#{laps.length - i}</span>
                <span className="lap-time">{formatLap(lap)}</span>
                {i > 0 && (
                  <span className={`lap-diff ${laps[i-1] - lap > 0 ? 'faster' : 'slower'}`}>
                    {laps[i-1] - lap > 0 ? '▲' : '▼'} {formatLap(Math.abs(laps[i-1] - lap))}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
