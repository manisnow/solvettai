/**
 * தமிழ் சொல் பட்டியல் - Tamil Word List
 * ஒவ்வொரு சொல்லும் அதன் அக்ஷரங்களுடன் (aksharas) வரையறுக்கப்பட்டுள்ளது.
 * Each word is stored with its individual Tamil aksharas (syllable units).
 *
 * அக்ஷர அமைப்பு:
 *   - தனி உயிரெழுத்து: அ, ஆ, இ, ...
 *   - மெய்யெழுத்து + உயிர்: கா, கி, கீ, கு, ...
 *   - ஒற்று (புள்ளி): ல், ர், ன், ம், ட், ண், ...
 */

// ─────────────────────────────────────────────
// எளிய நிலை – 3 முதல் 4 அக்ஷரங்கள் (Easy Level)
// ─────────────────────────────────────────────
export const easyWords = [
  { word: "மரம்",    aksharas: ["ம",  "ர",  "ம்"] ,  meaning: "Tree"    },
  { word: "காடு",    aksharas: ["கா", "டு"]         ,  meaning: "Forest"  },
  { word: "வீடு",    aksharas: ["வீ", "டு"]         ,  meaning: "House"   },
  { word: "பால்",    aksharas: ["பா", "ல்"]         ,  meaning: "Milk"    },
  { word: "கல்",     aksharas: ["க",  "ல்"]         ,  meaning: "Stone"   },
  { word: "வான்",    aksharas: ["வா", "ன்"]         ,  meaning: "Sky"     },
  { word: "ஆறு",     aksharas: ["ஆ",  "று"]         ,  meaning: "River"   },
  { word: "மழை",     aksharas: ["ம",  "ழை"]         ,  meaning: "Rain"    },
  { word: "நாய்",    aksharas: ["நா", "ய்"]         ,  meaning: "Dog"     },
  { word: "தாய்",    aksharas: ["தா", "ய்"]         ,  meaning: "Mother"  },
  { word: "இலை",     aksharas: ["இ",  "லை"]         ,  meaning: "Leaf"    },
  { word: "மலை",     aksharas: ["ம",  "லை"]         ,  meaning: "Mountain"},
  { word: "கடல்",    aksharas: ["க",  "ட",  "ல்"]  ,  meaning: "Sea"     },
  { word: "நிலம்",   aksharas: ["நி", "ல",  "ம்"]  ,  meaning: "Land"    },
  { word: "அரசு",    aksharas: ["அ",  "ர",  "சு"]  ,  meaning: "Kingdom" },
  { word: "குரல்",   aksharas: ["கு", "ர",  "ல்"]  ,  meaning: "Voice"   },
  { word: "நெல்",    aksharas: ["நெ", "ல்"]         ,  meaning: "Paddy"   },
  { word: "பகல்",    aksharas: ["ப",  "க",  "ல்"]  ,  meaning: "Daytime" },
  { word: "இரவு",    aksharas: ["இ",  "ர",  "வு"]  ,  meaning: "Night"   },
  { word: "காலை",    aksharas: ["கா", "லை"]         ,  meaning: "Morning" },
  { word: "மாலை",    aksharas: ["மா", "லை"]         ,  meaning: "Evening" },
  { word: "தண்ணீர்", aksharas: ["த",  "ண்", "ணீ",  "ர்"], meaning: "Water" },
  { word: "பறவை",    aksharas: ["ப",  "ற",  "வை"]  ,  meaning: "Bird"    },
  { word: "மீன்",    aksharas: ["மீ", "ன்"]         ,  meaning: "Fish"    },
  { word: "கோழி",    aksharas: ["கோ", "ழி"]         ,  meaning: "Hen"     },
]

// ─────────────────────────────────────────────
// நடுநிலை – 5 முதல் 6 அக்ஷரங்கள் (Medium Level)
// ─────────────────────────────────────────────
export const mediumWords = [
  { word: "அம்மா",    aksharas: ["அ",  "ம்",  "மா"]         , meaning: "Mother"   },
  { word: "அப்பா",    aksharas: ["அ",  "ப்",  "பா"]         , meaning: "Father"   },
  { word: "வீதி",     aksharas: ["வீ", "தி"]                 , meaning: "Street"   },
  { word: "தமிழ்",    aksharas: ["த",  "மி",  "ழ்"]         , meaning: "Tamil"    },
  { word: "மலர்",     aksharas: ["ம",  "ல",   "ர்"]         , meaning: "Flower"   },
  { word: "நிலவு",    aksharas: ["நி", "ல",   "வு"]         , meaning: "Moon"     },
  { word: "கதவு",     aksharas: ["க",  "த",   "வு"]         , meaning: "Door"     },
  { word: "பாரம்",    aksharas: ["பா", "ர",   "ம்"]         , meaning: "Weight"   },
  { word: "சிங்கம்", aksharas: ["சி", "ங்",  "க",   "ம்"]  , meaning: "Lion"     },
  { word: "யானை",     aksharas: ["யா", "னை"]                 , meaning: "Elephant" },
  { word: "புலி",     aksharas: ["பு", "லி"]                 , meaning: "Tiger"    },
  { word: "குதிரை",   aksharas: ["கு", "தி",  "ரை"]         , meaning: "Horse"    },
  { word: "மயில்",    aksharas: ["ம",  "யி",  "ல்"]         , meaning: "Peacock"  },
  { word: "காகம்",    aksharas: ["கா", "க",   "ம்"]         , meaning: "Crow"     },
  { word: "கிளி",     aksharas: ["கி", "ளி"]                 , meaning: "Parrot"   },
  { word: "ஆகாயம்",   aksharas: ["ஆ",  "கா",  "ய",   "ம்"] , meaning: "Sky"      },
  { word: "மாடி",     aksharas: ["மா", "டி"]                 , meaning: "Floor"    },
  { word: "காய்கறி",  aksharas: ["கா", "ய்",  "க",   "றி"] , meaning: "Vegetable" },
  { word: "பழம்",     aksharas: ["ப",  "ழ",   "ம்"]         , meaning: "Fruit"    },
  { word: "வாழை",     aksharas: ["வா", "ழை"]                 , meaning: "Banana"   },
  { word: "மாம்பழம்", aksharas: ["மா", "ம்",  "ப",   "ழ", "ம்"], meaning: "Mango" },
  { word: "தாமரை",    aksharas: ["தா", "ம",   "ரை"]         , meaning: "Lotus"    },
  { word: "குயில்",   aksharas: ["கு", "யி",  "ல்"]         , meaning: "Cuckoo"   },
  { word: "நண்டு",    aksharas: ["ந",  "ண்",  "டு"]         , meaning: "Crab"     },
  { word: "தவளை",     aksharas: ["த",  "வ",   "ளை"]         , meaning: "Frog"     },
]

// ─────────────────────────────────────────────
// மேம்பட்ட நிலை – 7 அல்லது அதிக அக்ஷரங்கள் (Advanced Level)
// ─────────────────────────────────────────────
export const advancedWords = [
  { word: "தமிழ்நாடு",   aksharas: ["த",   "மி",   "ழ்",  "நா",  "டு"]        , meaning: "Tamil Nadu"    },
  { word: "பாரதம்",      aksharas: ["பா",  "ர",    "த",   "ம்"]                , meaning: "India"         },
  { word: "இயற்கை",      aksharas: ["இ",   "ய",    "ற்",  "கை"]               , meaning: "Nature"        },
  { word: "கல்வி",       aksharas: ["க",   "ல்",   "வி"]                        , meaning: "Education"     },
  { word: "சமையல்",      aksharas: ["ச",   "மை",   "ய",   "ல்"]               , meaning: "Cooking"       },
  { word: "பட்டணம்",     aksharas: ["ப",   "ட்",   "ட",   "ண",   "ம்"]        , meaning: "Town"          },
  { word: "விளையாட்டு",  aksharas: ["வி",  "ளை",   "யா",  "ட்",  "டு"]        , meaning: "Game/Sport"    },
  { word: "கடலோரம்",     aksharas: ["க",   "ட",    "லோ",  "ர",   "ம்"]        , meaning: "Seashore"      },
  { word: "பள்ளிக்கூடம்",aksharas: ["ப",   "ள்",   "ளி",  "க்",  "கூ",  "ட", "ம்"], meaning: "School"  },
  { word: "வெயில்",      aksharas: ["வெ",  "யி",   "ல்"]                        , meaning: "Sunshine"      },
  { word: "மழைக்காலம்",  aksharas: ["ம",   "ழை",   "க்",  "கா",  "ல",   "ம்"], meaning: "Rainy Season"  },
  { word: "நட்பு",       aksharas: ["ந",   "ட்",   "பு"]                        , meaning: "Friendship"    },
  { word: "அன்பு",       aksharas: ["அ",   "ன்",   "பு"]                        , meaning: "Love/Affection"},
  { word: "வீரம்",       aksharas: ["வீ",  "ர",    "ம்"]                        , meaning: "Bravery"       },
  { word: "ஞானம்",       aksharas: ["ஞா",  "ன",    "ம்"]                        , meaning: "Wisdom"        },
  { word: "கலைஞர்",      aksharas: ["க",   "லை",   "ஞ",   "ர்"]               , meaning: "Artist"        },
  { word: "பேரழகு",      aksharas: ["பே",  "ர",    "ழ",   "கு"]               , meaning: "Great Beauty"  },
  { word: "சுதந்திரம்",  aksharas: ["சு",  "த",    "ன்",  "தி",  "ர",   "ம்"], meaning: "Freedom"       },
  { word: "உழைப்பு",     aksharas: ["உ",   "ழை",   "ப்",  "பு"]               , meaning: "Hard Work"     },
  { word: "தொண்டு",      aksharas: ["தொ",  "ண்",   "டு"]                        , meaning: "Service"       },
]

// ─────────────────────────────────────────────
// நிலை அமைப்பு (Level Configuration)
// ─────────────────────────────────────────────
export const LEVELS = {
  easy: {
    id: "easy",
    label: "எளிய நிலை",
    emoji: "🌱",
    gridSize: 4,
    timeLimit: null,       // நேரக் கணிப்பு இல்லை
    points: 5,
    words: easyWords,
    description: "நேரமில்லா விளையாட்டு • 3–4 எழுத்து சொற்கள்",
  },
  medium: {
    id: "medium",
    label: "நடுநிலை",
    emoji: "🌿",
    gridSize: 5,
    timeLimit: 90,         // 90 விநாடிகள்
    points: 10,
    words: mediumWords,
    description: "90 விநாடி • 5–6 எழுத்து சொற்கள்",
  },
  advanced: {
    id: "advanced",
    label: "மேம்பட்ட நிலை",
    emoji: "🔥",
    gridSize: 6,
    timeLimit: 60,         // 60 விநாடிகள்
    points: 20,
    words: advancedWords,
    description: "60 விநாடி • 7+ எழுத்து சொற்கள்",
  },
}

// அனைத்து சொல்லையும் ஒரே பட்டியலில் (All words combined for lookup)
export const ALL_WORDS_MAP = {}
;[...easyWords, ...mediumWords, ...advancedWords].forEach(w => {
  ALL_WORDS_MAP[w.word] = w
})
