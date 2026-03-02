/**
 * App – சொல் வேட்டை பயன்பாட்டின் முக்கிய கூறு
 *
 * நிலைகள்:
 *   "menu"  – நிலை தேர்வு திரை
 *   "game"  – விளையாட்டு திரை
 */
import React, { useState } from 'react'
import GameBoard from './components/GameBoard.jsx'
import DemoAnimation from './components/DemoAnimation.jsx'
import SolvettaiLogo from './components/Logo.jsx'
import { LEVELS } from './data/tamilWords.js'

// ─── நிலை அட்டை ─────────────────────────────────
function LevelCard({ level, onSelect }) {
  return (
    <button className="level-card" onClick={() => onSelect(level)}>
      <span className="level-emoji">{level.emoji}</span>
      <span className="level-card-title">{level.label}</span>
      <span className="level-card-desc">{level.description}</span>
      <span className="level-card-grid">{level.gridSize}×{level.gridSize} அட்டவணை</span>
      <span className="level-card-points">+{level.points} புள்ளிகள் / சொல்</span>
    </button>
  )
}

// ─── App ─────────────────────────────────────────
export default function App() {
  const [screen, setScreen]           = useState('menu')   // 'menu' | 'game'
  const [selectedLevel, setSelectedLevel] = useState(null)

  const handleLevelSelect = (level) => {
    setSelectedLevel(level)
    setScreen('game')
  }

  const handleBack = () => {
    setScreen('menu')
    setSelectedLevel(null)
  }

  return (
    <div className="app-root">
      {screen === 'menu' && (
        <div className="menu-screen">
          {/* Compact horizontal header */}
          <div className="logo-area">
            <div className="logo-icon"><SolvettaiLogo size={52} /></div>
            <div className="logo-text">
              <h1 className="app-title">சொல் வேட்டை</h1>
              <p className="app-subtitle">தமிழ் சொற்களை கண்டுபிடி!</p>
            </div>
          </div>

          {/* Level cards – 3-column grid, always visible */}
          <div className="levels-grid">
            {Object.values(LEVELS).map(level => (
              <LevelCard key={level.id} level={level} onSelect={handleLevelSelect} />
            ))}
          </div>

          {/* Demo + How-to-play side by side */}
          <div className="info-row">
            <DemoAnimation />
            <div className="how-to-play">
              <h3>எப்படி விளையாடுவது?</h3>
              <ul>
                <li>👆 அடுத்தடுத்த எழுத்து கட்டங்களை தொட்டு தேர்வு செய்யவும்</li>
                <li>✅ கடைசி எழுத்தை மீண்டும் தொட்டால் அல்லது "சரி ✓" அழுத்தினால் சொல் சமர்ப்பிக்கப்படும்</li>
                <li>✕ தவறானால் "✕" அழுத்தி மீண்டும் தொடங்கவும்</li>
                <li>🔊 தொட்ட எழுத்தும் கண்டுபிடித்த சொல்லும் தானாக ஒலிக்கும்</li>
                <li>⭐ ஒவ்வொரு சொல்லுக்கும் புள்ளிகள் பெறுவீர்கள்</li>
              </ul>
            </div>
          </div>

          <p className="footer-text">
            தமிழில் விளையாடுவதை ரசியுங்கள்! 🌺
          </p>
        </div>
      )}

      {screen === 'game' && selectedLevel && (
        <div className="game-screen">
          {/* விளையாட்டு தலைப்பு */}
          <div className="game-header">
            <SolvettaiLogo size={32} />
            <span className="game-header-title">சொல் வேட்டை</span>
            <span className="game-header-level">{selectedLevel.emoji} {selectedLevel.label}</span>
          </div>

          <GameBoard levelConfig={selectedLevel} onBack={handleBack} />
        </div>
      )}
    </div>
  )
}
