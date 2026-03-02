/**
 * ScoreBoard – புள்ளிகள் பலகை
 *
 * Props:
 *   score       – தற்போதைய புள்ளிகள்
 *   foundWords  – கண்டுபிடித்த சொற்கள் []
 *   levelPoints – இந்த நிலைக்கான புள்ளி (+5/+10/+20)
 *   levelLabel  – நிலை பெயர்
 */
import React from 'react'

export default function ScoreBoard({ score, foundWords, levelPoints, levelLabel }) {
  return (
    <div className="scoreboard">
      {/* புள்ளிகள் */}
      <div className="score-display">
        <span className="score-icon">⭐</span>
        <span className="score-value">{score}</span>
        <span className="score-label">புள்ளிகள்</span>
      </div>

      {/* ஒவ்வொரு சொல்லுக்கும் +புள்ளிகள் */}
      <div className="score-badge">+{levelPoints} / சொல்</div>

      {/* கண்டுபிடித்த சொற்கள் */}
      {foundWords.length > 0 && (
        <div className="found-words">
          <div className="found-title">கண்டுபிடித்தவை:</div>
          <div className="found-list">
            {foundWords.map((w, i) => (
              <span key={i} className="found-chip">{w}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
