/**
 * Timer – நேரக் கணிப்பு கூறு
 *
 * Props:
 *   seconds    – தொடக்க விநாடிகள்
 *   onExpire   – நேரம் முடிந்தவுடன் அழைக்கப்படும் callback
 *   isRunning  – இயங்குகிறதா?
 */
import React, { useEffect, useRef, useState } from 'react'

export default function Timer({ seconds, onExpire, isRunning }) {
  const [remaining, setRemaining] = useState(seconds)
  const intervalRef = useRef(null)

  // seconds மாறும் போது மீட்டமைக்கிறது (game restart)
  useEffect(() => {
    setRemaining(seconds)
  }, [seconds])

  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          onExpire()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [isRunning, onExpire])

  // நிறத்தை நேரத்திற்கு ஏற்ப மாற்றுகிறது
  const pct = remaining / seconds
  let timerClass = 'timer'
  if (pct <= 0.25)      timerClass += ' timer-danger'
  else if (pct <= 0.5)  timerClass += ' timer-warning'

  return (
    <div className={timerClass}>
      <span className="timer-icon">⏱</span>
      <span className="timer-value">{remaining}</span>
      <span className="timer-label">விநாடிகள்</span>

      {/* Progress bar */}
      <div className="timer-bar-track">
        <div
          className="timer-bar-fill"
          style={{ width: `${(remaining / seconds) * 100}%` }}
        />
      </div>
    </div>
  )
}
