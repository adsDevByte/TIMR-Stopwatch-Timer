import React, { useState } from 'react'
import Stopwatch from './components/Stopwatch'
import Timer from './components/Timer'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('stopwatch')

  return (
    <div className="app">
      <div className="grain" />
      <header className="header">
        <div className="logo">
          <span className="logo-icon">⏱</span>
          <span className="logo-text">CHRONOS</span>
        </div>
        <p className="logo-sub">Precision Time Control</p>
      </header>

      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === 'stopwatch' ? 'active' : ''}`}
          onClick={() => setActiveTab('stopwatch')}
        >
          Stopwatch
        </button>
        <button
          className={`tab-btn ${activeTab === 'timer' ? 'active' : ''}`}
          onClick={() => setActiveTab('timer')}
        >
          Timer
        </button>
        <div className={`tab-indicator ${activeTab === 'timer' ? 'right' : 'left'}`} />
      </div>

      <main className="main">
        {activeTab === 'stopwatch' ? <Stopwatch /> : <Timer />}
      </main>

      <footer className="footer">
        <span>CHRONOS — Built with ❤️ by Aadarsh Pandey</span>
      </footer>
    </div>
  )
}
