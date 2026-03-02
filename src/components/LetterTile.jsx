/**
 * LetterTile – one Tamil akshara cell.
 *
 * Shows a sequence number badge (1, 2, 3…) on each selected tile
 * so the player can see the order they tapped.
 */
import React from 'react'

export default function LetterTile({
  cell,
  selectionIndex,   // 0-based index in current path, or -1 if not selected
  isFound,
  isFlash,
  onTileClick,
}) {
  const isSelected = selectionIndex >= 0

  let cls = 'letter-tile'
  if (isFound)    cls += ' tile-found'
  if (isSelected) cls += ' tile-selected'
  if (isFlash)    cls += ' tile-highlight'

  return (
    <div
      className={cls}
      onPointerDown={(e) => { e.preventDefault(); onTileClick({ id: cell.id, row: cell.row, col: cell.col, akshara: cell.akshara }) }}
    >
      {isSelected && (
        <span className="tile-seq-badge">{selectionIndex + 1}</span>
      )}
      <span className="tile-akshara">
        {cell.akshara}
      </span>
    </div>
  )
}
