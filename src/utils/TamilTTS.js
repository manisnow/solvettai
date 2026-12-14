import recordings from '../data/tamil-letter-sounds.json'

const letterAudioUrls = new Map(
  recordings.map(({ letter, file }) => [
    letter,
    `${import.meta.env.BASE_URL}audio/${file.replace(/\.ogg$/, '.mp3')}`,
  ]),
)

let activeLetterAudio = null

/**
 * TamilTTS – தமிழ் உரை-ஒலி மாற்றி (Text-to-Speech)
 *
 * உலாவியின் Web Speech API (SpeechSynthesis) பயன்படுத்தி
 * தமிழ் சொற்களை ஒலிக்கச் செய்கிறது.
 */

/**
 * கிடைக்கும் தமிழ் குரலை கண்டுபிடிக்கிறது.
 * Finds the best available Tamil or Indian voice.
 * @returns {SpeechSynthesisVoice|null}
 */
function findTamilVoice() {
  if (!window.speechSynthesis) return null

  const voices = window.speechSynthesis.getVoices()

  // முதலில் Tamil குரலை தேடுகிறது
  const tamilVoice = voices.find(
    v => v.lang === 'ta-IN' || v.lang === 'ta' || v.lang.startsWith('ta')
  )
  if (tamilVoice) return tamilVoice

  // இல்லையெனில் Indian English குரல் பயன்படுத்துகிறது
  const hindiVoice = voices.find(v => v.lang === 'hi-IN')
  if (hindiVoice) return hindiVoice

  // கடைசியாக இயல்புநிலை குரல்
  return voices[0] || null
}

/**
 * தமிழ் சொல்லை ஒலிக்கச் செய்கிறது.
 * Speaks the given Tamil word aloud using SpeechSynthesis.
 * @param {string} word  - ஒலிக்க வேண்டிய தமிழ் சொல்
 * @param {object} [options]
 * @param {number} [options.rate=0.85]   - வேகம் (Speed)
 * @param {number} [options.pitch=1.1]  - ஒலி உயரம் (Pitch)
 * @param {number} [options.volume=1]   - ஒலி அளவு (Volume)
 */
export function speakWord(word, options = {}) {
  if (!window.speechSynthesis) return

  // முந்தைய ஒலியை நிறுத்துகிறது
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(word)
  utterance.lang    = 'ta-IN'
  utterance.rate    = options.rate   ?? 0.85
  utterance.pitch   = options.pitch  ?? 1.1
  utterance.volume  = options.volume ?? 1

  // குரல் கிடைத்தால் அமைக்கிறது
  const setVoiceAndSpeak = () => {
    const voice = findTamilVoice()
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  }

  // குரல்கள் ஏற்கெனவே ஏற்றப்பட்டுள்ளனவா என்று சரிபார்க்கிறது
  if (window.speechSynthesis.getVoices().length > 0) {
    setVoiceAndSpeak()
  } else {
    // குரல்கள் ஏற்றப்படும் வரை காத்திருக்கிறது
    window.speechSynthesis.onvoiceschanged = () => {
      setVoiceAndSpeak()
      window.speechSynthesis.onvoiceschanged = null
    }
  }
}

/**
 * தமிழ் அக்ஷரத்தை ஒலிக்கச் செய்கிறது (ஒவ்வொரு தட்டுதலிலும்).
 * Speaks a single Tamil akshara when a tile is tapped.
 * Slightly faster & higher pitch than full-word speech.
 * @param {string} akshara
 */
export function speakLetter(akshara) {
  const audioUrl = letterAudioUrls.get(akshara)
  if (!audioUrl || typeof Audio === 'undefined') {
    speakWord(akshara, { rate: 1.0, pitch: 1.3, volume: 0.9 })
    return
  }

  if (activeLetterAudio) {
    activeLetterAudio.pause()
    activeLetterAudio.currentTime = 0
  }

  if (window.speechSynthesis) window.speechSynthesis.cancel()

  const audio = new Audio(audioUrl)
  activeLetterAudio = audio
  audio.play().catch(() => {
    if (activeLetterAudio !== audio) return
    activeLetterAudio = null
    speakWord(akshara, { rate: 1.0, pitch: 1.3, volume: 0.9 })
  })
}

/**
 * TTS ஆதரவு உள்ளதா என்று சரிபார்க்கிறது.
 * Returns true if the browser supports SpeechSynthesis.
 * @returns {boolean}
 */
export function isTTSSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}
