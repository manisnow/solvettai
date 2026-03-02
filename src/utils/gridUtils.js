/**
 * gridUtils – எழுத்து அட்டவணை உருவாக்கும் கருவி
 *
 * நிலைக்கு ஏற்ப (4x4, 5x5, 6x6) தமிழ் அக்ஷர அட்டவணையை
 * உருவாக்கி, சொற்களை அதில் மறைத்து வைக்கிறது.
 */

// ─────────────────────────────────────────────
// நிரப்பு அக்ஷரங்கள் (Fill Aksharas)
// வரிசையில் இல்லாத கட்டங்களை நிரப்ப பயன்படும்.
// ─────────────────────────────────────────────
const FILL_AKSHARAS = [
  "க", "கா", "கி", "கீ", "கு", "கூ", "கே", "கை", "கோ",
  "ச", "சா", "சி", "சு", "சே", "சை",
  "ட", "டா", "டி", "டு",
  "த", "தா", "தி", "தீ", "து", "தூ", "தே",
  "ந", "நா", "நி", "நீ", "நு", "நே",
  "ப", "பா", "பி", "பீ", "பு", "பூ", "பே",
  "ம", "மா", "மி", "மீ", "மு", "மூ", "மே", "மை", "மோ",
  "ய", "யா", "யி", "யீ",
  "ர", "ரா", "ரி", "ரீ", "ரு", "ரூ",
  "ல", "லா", "லி", "லீ", "லு", "லூ",
  "வ", "வா", "வி", "வீ", "வு", "வூ",
  "ழ", "ழா", "ழி", "ழீ",
  "ள", "ளா", "ளி",
  "ற", "றா", "றி",
  "ன", "னா", "னி",
  "அ", "ஆ", "இ", "ஈ", "உ", "ஊ", "எ", "ஏ", "ஐ", "ஒ", "ஓ",
  "ம்", "ன்", "ல்", "ர்", "ட்", "ண்", "ய்", "ங்", "ப்",
]

// தோராயமான தேர்வு (Random selection)
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ─────────────────────────────────────────────
// சொல் வைக்கும் திசைகள் (Word placement directions)
// ─────────────────────────────────────────────
const DIRECTIONS = [
  { dr: 0,  dc: 1  },  // வலது (Right)
  { dr: 1,  dc: 0  },  // கீழ் (Down)
  { dr: 1,  dc: 1  },  // கோண வலது-கீழ் (Diagonal Down-Right)
  { dr: 1,  dc: -1 },  // கோண இடது-கீழ் (Diagonal Down-Left)
]

/**
 * ஒரு சொல்லை குறிப்பிட்ட திசையில் வைக்க முடியுமா என்று சரிபார்க்கிறது.
 */
function canPlace(grid, aksharas, row, col, dr, dc) {
  const n = grid.length
  for (let i = 0; i < aksharas.length; i++) {
    const r = row + i * dr
    const c = col + i * dc
    if (r < 0 || r >= n || c < 0 || c >= n) return false
    if (grid[r][c].akshara !== null && grid[r][c].akshara !== aksharas[i]) return false
  }
  return true
}

/**
 * சொல்லை அட்டவணையில் வைக்கிறது.
 * Returns the placed cells: [{row, col, akshara}]
 */
function placeWord(grid, wordData, row, col, dr, dc) {
  const cells = []
  for (let i = 0; i < wordData.aksharas.length; i++) {
    const r = row + i * dr
    const c = col + i * dc
    grid[r][c] = {
      row: r,
      col: c,
      akshara: wordData.aksharas[i],
      partOfWord: wordData.word,
    }
    cells.push({ row: r, col: c })
  }
  return cells
}

/**
 * எழுத்து அட்டவணை + மறைக்கப்பட்ட சொல்கள் உருவாக்குகிறது.
 *
 * @param {number}   gridSize  - 4, 5, அல்லது 6
 * @param {object[]} wordList  - { word, aksharas, meaning }[]
 * @param {number}   wordCount - அட்டவணையில் மறைக்க வேண்டிய சொல்களின் எண்ணிக்கை
 * @returns {{ grid: Cell[][], hiddenWords: object[] }}
 *   Cell = { id, akshara, partOfWord, row, col }
 */
export function generateGrid(gridSize, wordList, wordCount = 4) {
  // வெற்று அட்டவணை தயாரிக்கிறது
  const grid = Array.from({ length: gridSize }, (_, r) =>
    Array.from({ length: gridSize }, (_, c) => ({
      akshara: null,
      partOfWord: null,
      row: r,
      col: c,
    }))
  )

  const shuffled = shuffleArray(wordList)
  const hiddenWords = []

  // அட்டவணையில் சொற்களை மறைக்க முயற்சிக்கிறது
  for (const wordData of shuffled) {
    if (hiddenWords.length >= wordCount) break
    if (wordData.aksharas.length > gridSize) continue

    let placed = false
    const attempts = 40

    for (let attempt = 0; attempt < attempts && !placed; attempt++) {
      const dir = pickRandom(DIRECTIONS)
      const row = Math.floor(Math.random() * gridSize)
      const col = Math.floor(Math.random() * gridSize)

      if (canPlace(grid, wordData.aksharas, row, col, dir.dr, dir.dc)) {
        const cells = placeWord(grid, wordData, row, col, dir.dr, dir.dc)
        hiddenWords.push({ ...wordData, cells })
        placed = true
      }
    }
  }

  // மீதமுள்ள கட்டங்களை நிரப்பு அக்ஷரங்களால் நிரப்புகிறது
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (grid[r][c].akshara === null) {
        grid[r][c].akshara = pickRandom(FILL_AKSHARAS)
      }
    }
  }

  // ஒவ்வொரு கட்டத்திலும் தனித்த ID சேர்க்கிறது
  const finalGrid = grid.map((row, r) =>
    row.map((cell, c) => ({
      ...cell,
      row: r,
      col: c,
      id: `${r}-${c}`,
    }))
  )

  return { grid: finalGrid, hiddenWords }
}

/**
 * தேர்ந்தெடுக்கப்பட்ட கட்டங்கள் அடுத்தடுத்து இருக்கின்றனவா என்று சரிபார்க்கிறது.
 * Checks whether selected cells form a continuous adjacent path.
 * @param {{ row: number, col: number }[]} cells
 * @returns {boolean}
 */
export function isContiguousPath(cells) {
  if (cells.length <= 1) return true
  for (let i = 1; i < cells.length; i++) {
    const dr = Math.abs(cells[i].row - cells[i - 1].row)
    const dc = Math.abs(cells[i].col - cells[i - 1].col)
    // அடுத்தடுத்த (செங்குத்து, கிடை, கோண) இருக்க வேண்டும்
    if (dr > 1 || dc > 1) return false
    if (dr === 0 && dc === 0) return false
  }
  return true
}
