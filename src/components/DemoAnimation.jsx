/**
 * DemoAnimation – முகப்புத் திரை விளக்க ஆட்ட நடிப்பு
 *
 * ஒரு சிறிய 4×4 அட்டவணையில் தானாக சொற்களை
 * தேர்ந்தெடுத்து கண்டுபிடிப்பதை நடிக்கிறது.
 */
import React, { useEffect, useRef, useState } from 'react'

// ─── நிலையான 4×4 demo grid ───────────────────────
//   Row 0: ம   ர   ம்  க
//   Row 1: வீ  டு  கா  டு
//   Row 2: பா  ல்  நா  ய்
//   Row 3: இ   லை  நி  ல
const GRID = [
  ['ம',  'ர',  'ம்', 'க' ],
  ['வீ', 'டு', 'கா', 'டு'],
  ['பா', 'ல்', 'நா', 'ய்'],
  ['இ',  'லை', 'நி', 'ல' ],
]

// Sequences: each entry = { word, path: [[r,c],...], meaning }
const SEQUENCES = [
  { word: 'மரம்',  meaning: 'மரம் = Tree',   path: [[0,0],[0,1],[0,2]] },
  { word: 'வீடு',  meaning: 'வீடு = House',  path: [[1,0],[1,1]]       },
  { word: 'காடு',  meaning: 'காடு = Forest', path: [[1,2],[1,3]]       },
  { word: 'நாய்',  meaning: 'நாய் = Dog',    path: [[2,2],[2,3]]       },
  { word: 'பால்',  meaning: 'பால் = Milk',   path: [[2,0],[2,1]]       },
]

// Phase timing (ms)
const PHASE = {
  IDLE:     900,
  PER_CELL: 420,
  FOUND:    1400,
  RESET:    350,
}

function cellKey(r, c) { return `${r}-${c}` }

export default function DemoAnimation() {
  const [seqIdx,      setSeqIdx]      = useState(0)
  const [selCount,    setSelCount]    = useState(0)  // how many cells selected so far
  const [phase,       setPhase]       = useState('idle') // idle | selecting | found | reset
  const [showLabel,   setShowLabel]   = useState(false)
  const [scorePopup,  setScorePopup]  = useState(false)
  const timerRef = useRef(null)

  const seq = SEQUENCES[seqIdx]

  // Main animation driver
  useEffect(() => {
    clearTimeout(timerRef.current)

    if (phase === 'idle') {
      timerRef.current = setTimeout(() => {
        setSelCount(1)
        setPhase('selecting')
      }, PHASE.IDLE)

    } else if (phase === 'selecting') {
      if (selCount < seq.path.length) {
        // Select next cell
        timerRef.current = setTimeout(() => {
          setSelCount(c => c + 1)
        }, PHASE.PER_CELL)
      } else {
        // All cells selected → found!
        timerRef.current = setTimeout(() => {
          setPhase('found')
          setShowLabel(true)
          setScorePopup(true)
        }, PHASE.PER_CELL)
      }

    } else if (phase === 'found') {
      timerRef.current = setTimeout(() => {
        setPhase('reset')
      }, PHASE.FOUND)

    } else if (phase === 'reset') {
      setShowLabel(false)
      setScorePopup(false)
      timerRef.current = setTimeout(() => {
        setSelCount(0)
        setSeqIdx(i => (i + 1) % SEQUENCES.length)
        setPhase('idle')
      }, PHASE.RESET)
    }

    return () => clearTimeout(timerRef.current)
  }, [phase, selCount, seq.path.length])

  // Build sets for quick lookup
  const selectedSet = new Set(
    seq.path.slice(0, selCount).map(([r, c]) => cellKey(r, c))
  )
  const foundSet = phase === 'found' || phase === 'reset'
    ? new Set(seq.path.map(([r, c]) => cellKey(r, c)))
    : new Set()

  return (
    <div className="demo-wrapper">
      <div className="demo-label-top">— விளையாட்டு மாதிரி —</div>

      <div className="demo-stage">
        {/* Mini grid */}
        <div className="demo-grid">
          {GRID.map((row, r) =>
            row.map((akshara, c) => {
              const key = cellKey(r, c)
              const isSelected = selectedSet.has(key)
              const isFound    = foundSet.has(key)

              let cls = 'demo-tile'
              if (isFound)     cls += ' demo-tile-found'
              else if (isSelected) cls += ' demo-tile-selected'

              return (
                <div key={key} className={cls}>
                  <span className="demo-tile-text">{akshara}</span>
                </div>
              )
            })
          )}
        </div>

        {/* Floating score popup */}
        {scorePopup && (
          <div className="demo-score-pop" key={seqIdx}>+5 ⭐</div>
        )}
      </div>

      {/* Word found label */}
      <div className={`demo-found-label ${showLabel ? 'demo-found-visible' : ''}`}>
        <span className="demo-found-check">✅</span>
        <span className="demo-found-word">{seq.word}</span>
        <span className="demo-found-meaning">{seq.meaning.split('=')[1]?.trim()}</span>
      </div>

      {/* Cursor progress dots */}
      <div className="demo-dots">
        {SEQUENCES.map((_, i) => (
          <span
            key={i}
            className={`demo-dot ${i === seqIdx ? 'demo-dot-active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
