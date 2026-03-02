/**
 * WordValidator – சொல் சரிபார்ப்பு
 *
 * தேர்ந்தெடுக்கப்பட்ட அக்ஷரங்களை இணைத்து
 * தமிழ் சொல் பட்டியலில் சரிபார்க்கிறது.
 */

import { ALL_WORDS_MAP } from '../data/tamilWords.js'

/**
 * அக்ஷரங்களை இணைத்து சொல் உருவாக்குகிறது.
 * Joins an array of aksharas into a single word string.
 * @param {string[]} aksharas
 * @returns {string}
 */
export function joinAksharas(aksharas) {
  return aksharas.join('')
}

/**
 * சொல் சரியானதா என்று சரிபார்க்கிறது.
 * Validates whether the joined aksharas form a known Tamil word.
 * @param {string[]} aksharas  - தேர்ந்தெடுக்கப்பட்ட அக்ஷரங்கள்
 * @returns {{ valid: boolean, wordData: object|null }}
 */
export function validateWord(aksharas) {
  if (!aksharas || aksharas.length === 0) return { valid: false, wordData: null }

  const candidate = joinAksharas(aksharas)
  const wordData = ALL_WORDS_MAP[candidate] || null
  return { valid: !!wordData, wordData }
}

/**
 * ஒரு சொல் ஏற்கெனவே கண்டுபிடிக்கப்பட்டதா என்று சரிபார்க்கிறது.
 * Checks if a word has already been found (to avoid duplicate scoring).
 * @param {string} word
 * @param {string[]} foundWords
 * @returns {boolean}
 */
export function isAlreadyFound(word, foundWords) {
  return foundWords.includes(word)
}
