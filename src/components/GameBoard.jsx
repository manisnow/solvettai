/**
 * GameBoard – Tamil Word Hunt (v6 – tap to select)
 *
 * ─── Interaction model ────────────────────────────────────────
 *
 *  • Tap any tile  → starts a new selection path with that tile
 *  • Tap an adjacent tile → appends to path
 *  • Tap a non-adjacent tile → clears current path, starts fresh
 *  • Auto-submit: as soon as selected letters match a hidden word
 *  • "Clear" button clears the current selection manually
 *
 *  No drag / swipe required at all – works identically on mobile
 *  and desktop with a single click/tap handler per tile.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import LetterTile from './LetterTile.jsx'
import Timer from './Timer.jsx'
import ScoreBoard from './ScoreBoard.jsx'
import { generateGrid } from '../utils/gridUtils.js'
import { speakWord, speakLetter, isTTSSupported } from '../utils/TamilTTS.js'

// ── helpers ──────────────────────────────────────────────────────

function isAdjacent(a, b) {
  const dr = Math.abs(a.row - b.row)
  const dc = Math.abs(a.col - b.col)
  return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0)
}

// ── component ────────────────────────────────────────────────────

export default function GameBoard({ levelConfig, onBack }) {

  // ── render state ──────────────────────────────────────────────
  const [grid,          setGrid]          = useState([])
  const [hiddenWords,   setHiddenWords]   = useState([])
  const [selectedCells, setSelectedCells] = useState([])
  const [foundWords,    setFoundWords]    = useState([])
  const [foundCellIds,  setFoundCellIds]  = useState(new Set())
  const [flashCellIds,  setFlashCellIds]  = useState(new Set())
  const [score,         setScore]         = useState(0)
  const [message,       setMessage]       = useState('')
  const [gameOver,      setGameOver]      = useState(false)
  const [timerKey,      setTimerKey]      = useState(0)

  // ── refs ──────────────────────────────────────────────────────
  const pathRef         = useRef([])
  const hiddenWordsRef  = useRef([])
  const foundWordsRef   = useRef([])
  const gameOverRef     = useRef(false)
  const scoreRef        = useRef(0)
  const msgTimerRef     = useRef(null)

  // keep refs in sync
  useEffect(() => { hiddenWordsRef.current = hiddenWords }, [hiddenWords])
  useEffect(() => { foundWordsRef.current  = foundWords  }, [foundWords])
  useEffect(() => { gameOverRef.current    = gameOver    }, [gameOver])
  useEffect(() => { scoreRef.current       = score       }, [score])

  // ── init ──────────────────────────────────────────────────────
  const initGame = useCallback(() => {
    const wordCount = levelConfig.gridSize === 4 ? 4
                    : levelConfig.gridSize === 5 ? 5 : 6
    const { grid: g, hiddenWords: hw } = generateGrid(
      levelConfig.gridSize, levelConfig.words, wordCount,
    )
    pathRef.current        = []
    hiddenWordsRef.current = hw
    foundWordsRef.current  = []
    gameOverRef.current    = false
    scoreRef.current       = 0
    clearTimeout(msgTimerRef.current)

    setGrid(g);             setHiddenWords(hw)
    setSelectedCells([]);   setFoundWords([])
    setFoundCellIds(new Set()); setFlashCellIds(new Set())
    setScore(0);            setMessage('')
    setGameOver(false);     setTimerKey(k => k + 1)
  }, [levelConfig])

  useEffect(() => { initGame() }, [initGame])

  // ── message ───────────────────────────────────────────────────
  const showMsg = useCallback((msg) => {
    clearTimeout(msgTimerRef.current)
    setMessage(msg)
    msgTimerRef.current = setTimeout(() => setMessage(''), 2200)
  }, [])

  // ── commit current path as a found word ───────────────────────
  const commitPath = useCallback((path) => {
    if (path.length < 2) return false
    const candidate = path.map(c => c.akshara).join('')
    const wordData  = hiddenWordsRef.current.find(w => w.word === candidate)
    if (!wordData) return false

    if (foundWordsRef.current.includes(wordData.word)) {
      showMsg(`"${wordData.word}" ஏற்கெனவே கண்டுபிடிக்கப்பட்டது!`)
      return true   // still a valid word attempt
    }

    const cellIds = new Set(path.map(c => c.id))
    setFoundCellIds(prev => new Set([...prev, ...cellIds]))
    setFlashCellIds(cellIds)
    setTimeout(() => setFlashCellIds(new Set()), 1400)

    const newFound = [...foundWordsRef.current, wordData.word]
    setFoundWords(newFound);  foundWordsRef.current = newFound

    const newScore = scoreRef.current + levelConfig.points
    setScore(newScore);  scoreRef.current = newScore

    showMsg(`✅ "${wordData.word}" — ${wordData.meaning}! +${levelConfig.points} புள்ளிகள்`)
    if (isTTSSupported()) speakWord(wordData.word)

    if (newFound.length >= hiddenWordsRef.current.length) {
      setGameOver(true);  gameOverRef.current = true
    }
    return true
  }, [levelConfig.points, showMsg])

  // ── tile tap ──────────────────────────────────────────────────
  const handleTileClick = useCallback((cell) => {
    if (gameOverRef.current) return

    const path = pathRef.current

    // Tapping an already-selected tile: if it's the last one, submit;
    // if it's earlier in the path, trim back to just before it (undo).
    if (path.some(c => c.id === cell.id)) {
      const idx = path.findIndex(c => c.id === cell.id)
      if (idx === 0 && path.length === 1) {
        // deselect the only tile
        pathRef.current = []
        setSelectedCells([])
      } else if (idx === path.length - 1) {
        // tap last tile again → try to submit
        const p = path
        pathRef.current = []
        setSelectedCells([])
        commitPath(p)
      } else {
        // tap earlier tile → trim back
        const trimmed = path.slice(0, idx + 1)
        pathRef.current = trimmed
        setSelectedCells([...trimmed])
      }
      return
    }

    // Tapping a new tile adjacent to last → append
    if (path.length === 0 || isAdjacent(path[path.length - 1], cell)) {
      const newPath = [...path, cell]
      pathRef.current = newPath
      setSelectedCells([...newPath])

      // Speak the letter that was just tapped
      if (isTTSSupported()) speakLetter(cell.akshara)

      // Auto-submit if we've formed a valid hidden word
      const candidate = newPath.map(c => c.akshara).join('')
      const matched   = hiddenWordsRef.current.find(w => w.word === candidate)
      if (matched && newPath.length >= 2) {
        pathRef.current = []
        setSelectedCells([])
        commitPath(newPath)
      }
      return
    }

    // Not adjacent and path has tiles → ignore tap, keep current selection
    // (user must press ✕ to clear and start fresh)
  }, [commitPath])

  // ── clear selection ───────────────────────────────────────────
  const clearSelection = useCallback(() => {
    pathRef.current = []
    setSelectedCells([])
    clearTimeout(msgTimerRef.current)
    setMessage('')
  }, [])

  // ── timer expiry ──────────────────────────────────────────────
  const handleTimerExpire = useCallback(() => {
    setGameOver(true);  gameOverRef.current = true
    clearTimeout(msgTimerRef.current)
    setMessage(`⏰ நேரம் முடிந்தது! மொத்த புள்ளிகள்: ${scoreRef.current}`)
  }, [])

  // ── submit current path manually ─────────────────────────────
  const handleSubmit = useCallback(() => {
    const path = pathRef.current
    if (path.length < 2) return
    pathRef.current = []
    setSelectedCells([])
    commitPath(path)
  }, [commitPath])

  // ── render ────────────────────────────────────────────────────
  // Build a map: cellId → index in selectedCells (for sequence badge)
  const selectionIndexMap = new Map(selectedCells.map((c, i) => [c.id, i]))
  const currentWord = selectedCells.map(c => c.akshara).join('')

  return (
    <div className="game-board-wrapper">

      <div className="top-bar">
        <ScoreBoard
          score={score}
          foundWords={foundWords}
          levelPoints={levelConfig.points}
          levelLabel={levelConfig.label}
        />
        {levelConfig.timeLimit && (
          <Timer
            key={timerKey}
            seconds={levelConfig.timeLimit}
            onExpire={handleTimerExpire}
            isRunning={!gameOver}
          />
        )}
      </div>

      <div className={`current-word-bar ${currentWord ? 'has-word' : ''}`}>
        {currentWord ? (
          <div className="current-word-row">
            <span className="current-word-text">{currentWord}</span>
            <button className="btn-submit" onClick={handleSubmit} title="Submit word">சரி ✓</button>
            <button className="btn-clear"  onClick={clearSelection} title="Clear">✕</button>
          </div>
        ) : (
          <span className="current-word-hint">எழுத்துகளை தொட்டு சொல் உருவாக்கவும்</span>
        )}
      </div>

      {message && (
        <div className={`message-banner ${
          message.startsWith('✅') || message.startsWith('🎉') ? 'msg-success'
          : message.startsWith('⏰') ? 'msg-timeout'
          : 'msg-error'
        }`}>
          {message}
        </div>
      )}

      <div
        className="grid-container"
        style={{ '--grid-size': levelConfig.gridSize }}
      >
        {grid.map(row =>
          row.map(cell => (
            <LetterTile
              key={cell.id}
              cell={cell}
              selectionIndex={selectionIndexMap.has(cell.id) ? selectionIndexMap.get(cell.id) : -1}
              isFound={foundCellIds.has(cell.id)}
              isFlash={flashCellIds.has(cell.id)}
              onTileClick={handleTileClick}
            />
          ))
        )}
      </div>

      <div className="words-progress">
        <span>{foundWords.length} / {hiddenWords.length} சொற்கள் கண்டுபிடிக்கப்பட்டன</span>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{
              width: hiddenWords.length
                ? `${(foundWords.length / hiddenWords.length) * 100}%`
                : '0%',
            }}
          />
        </div>
      </div>

      <div className="hint-chips">
        {hiddenWords.map(hw => (
          <span
            key={hw.word}
            className={`hint-chip ${foundWords.includes(hw.word) ? 'hint-chip-done' : ''}`}
          >
            {foundWords.includes(hw.word) ? '✓ ' : ''}{hw.word}
          </span>
        ))}
      </div>

      {gameOver && (
        <div className="game-over-overlay">
          <div className="game-over-card">
            <div className="game-over-emoji">
              {foundWords.length >= hiddenWords.length ? '🏆' : '⏰'}
            </div>
            <h2 className="game-over-title">
              {foundWords.length >= hiddenWords.length
                ? 'அருமை! வெற்றி!' : 'நேரம் முடிந்தது!'}
            </h2>
            <p className="game-over-score">மொத்த புள்ளிகள்: <strong>{score}</strong></p>
            <p className="game-over-words">
              {foundWords.length} / {hiddenWords.length} சொற்கள் கண்டுபிடிக்கப்பட்டன
            </p>
            <div className="game-over-buttons">
              <button className="btn btn-primary"   onClick={initGame}>மீண்டும் விளையாடு</button>
              <button className="btn btn-secondary" onClick={onBack}>நிலை மாற்று</button>
            </div>
          </div>
        </div>
      )}

      <div className="bottom-bar">
        <button className="btn btn-outline"  onClick={onBack}>← நிலை மாற்று</button>
        <button className="btn btn-primary"  onClick={initGame}>புதிய விளையாட்டு 🔄</button>
      </div>
    </div>
  )
}
