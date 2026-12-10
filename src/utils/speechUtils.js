/**
 * Speech synthesis utilities for Vachan (વચન).
 *
 * Fixes common Gujarati Web Speech API issues:
 * 1. Asynchronous `voiceschanged` loading so `getVoices()` does not resolve to `[]`.
 * 2. Smart voice ranking favoring Online/Natural/Neural/Google Gujarati (`gu-IN`) voices.
 * 3. Text normalization that avoids awkward numeric-dot stutter (`"1."`) and symbol glitches.
 * 4. Clause-level chunking (~135 chars) to prevent Chrome's ~15-second utterance cutoff bug.
 * 5. Optional Gujarati -> Devanagari phonetic mapping ONLY when no `gu-IN` voice exists
 *    and a `hi-IN` fallback voice is selected.
 */

const GUJARATI_VOICE_REGEX = /(^gu\b|^gu[-_]|guj|gujarati|ગુજરાતી|dhwani|niranjan)/i;
const HINDI_VOICE_REGEX = /(^hi\b|^hi[-_]|hindi|हिन्दी|swara|madhur)/i;

export function getVoicesSafe() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  return window.speechSynthesis.getVoices() || [];
}

/**
 * Subscribe to browser speech voices updates (`voiceschanged` + short fallback poll).
 */
export function subscribeVoices(onVoices) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onVoices([]);
    return () => {};
  }

  let active = true;
  const emit = () => {
    if (!active) return;
    onVoices(getVoicesSafe());
  };

  emit();

  const synth = window.speechSynthesis;
  const handleChange = () => emit();

  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', handleChange);
  } else {
    synth.onvoiceschanged = handleChange;
  }

  // Some Chromium builds populate getVoices() slightly after mount without firing immediately
  const retry1 = setTimeout(emit, 250);
  const retry2 = setTimeout(emit, 1000);

  return () => {
    active = false;
    clearTimeout(retry1);
    clearTimeout(retry2);
    if (typeof synth.removeEventListener === 'function') {
      synth.removeEventListener('voiceschanged', handleChange);
    } else if (synth.onvoiceschanged === handleChange) {
      synth.onvoiceschanged = null;
    }
  };
}

function scoreGujaratiVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (GUJARATI_VOICE_REGEX.test(lang) || GUJARATI_VOICE_REGEX.test(name)) {
    score += 500;
  } else if (HINDI_VOICE_REGEX.test(lang) || HINDI_VOICE_REGEX.test(name)) {
    score += 100;
  } else {
    return -1;
  }

  if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 120;
  if (name.includes('google')) score += 80;
  if (name.includes('dhwani') || name.includes('niranjan')) score += 50;
  if (lang === 'gu-in' || lang === 'gu_in') score += 40;
  if (voice.localService === false) score += 15;

  return score;
}

function scoreEnglishVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  if (!lang.startsWith('en')) return -1;

  let score = 100;
  if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 120;
  if (name.includes('google')) score += 80;
  if (lang === 'en-us') score += 40;
  else if (lang === 'en-gb') score += 35;
  else if (lang === 'en-in') score += 30;
  if (voice.localService === false) score += 15;
  return score;
}

/**
 * Selects the clearest voice for the requested language (`guj` or `eng`).
 */
export function resolveVoiceSelection(voices, langCode = 'guj', preferredVoiceURI = null) {
  const list = Array.isArray(voices) ? voices : [];

  if (langCode === 'eng') {
    const englishVoices = list
      .map((v) => ({ voice: v, score: scoreEnglishVoice(v) }))
      .filter((x) => x.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.voice);

    const explicit = preferredVoiceURI
      ? list.find((v) => v.voiceURI === preferredVoiceURI)
      : null;

    const best = explicit || englishVoices[0] || list[0] || null;
    return {
      voice: best,
      mode: best ? 'native' : 'unavailable',
      selectableVoices: englishVoices.length > 0 ? englishVoices : list,
      hasNativeVoice: englishVoices.length > 0,
    };
  }

  // Gujarati ranking
  const rankedGuj = list
    .map((v) => ({ voice: v, score: scoreGujaratiVoice(v) }))
    .filter((x) => x.score >= 500)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.voice);

  const rankedHindi = list
    .map((v) => ({ voice: v, score: scoreGujaratiVoice(v) }))
    .filter((x) => x.score >= 100 && x.score < 500)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.voice);

  const explicit = preferredVoiceURI
    ? list.find((v) => v.voiceURI === preferredVoiceURI)
    : null;

  if (explicit) {
    const isNativeGuj = scoreGujaratiVoice(explicit) >= 500;
    const isHindi = !isNativeGuj && scoreGujaratiVoice(explicit) >= 100;
    return {
      voice: explicit,
      mode: isNativeGuj ? 'native' : isHindi ? 'hindi-phonetic' : 'unsupported-voice',
      selectableVoices: [...rankedGuj, ...rankedHindi],
      hasNativeVoice: rankedGuj.length > 0,
    };
  }

  if (rankedGuj.length > 0) {
    return {
      voice: rankedGuj[0],
      mode: 'native',
      selectableVoices: [...rankedGuj, ...rankedHindi],
      hasNativeVoice: true,
    };
  }

  if (rankedHindi.length > 0) {
    return {
      voice: rankedHindi[0],
      mode: 'hindi-phonetic',
      selectableVoices: rankedHindi,
      hasNativeVoice: false,
    };
  }

  return {
    voice: null,
    mode: 'unavailable',
    selectableVoices: [],
    hasNativeVoice: false,
  };
}

/**
 * Maps Gujarati Unicode block (U+0A80..U+0AFF) to Devanagari (U+0900..U+097F)
 * ONLY used as a phonetic fallback when a browser has a Hindi voice (`hi-IN`)
 * and zero Gujarati (`gu-IN`) voices installed.
 */
export function gujaratiToDevanagariPhonetic(text = '') {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    // Gujarati digits ૦-૯ (U+0AE6..U+0AEF) -> ASCII digits
    if (code >= 0x0ae6 && code <= 0x0aef) {
      out += String(code - 0x0ae6);
      continue;
    }
    // Gujarati ઍ (0x0A8D) -> ए / ऐ close approximation
    if (code === 0x0a8d) {
      out += 'ए';
      continue;
    }
    // Gujarati ઑ (0x0A91) -> ऑ
    if (code === 0x0a91) {
      out += 'ऑ';
      continue;
    }
    // Gujarati matra ૅ (0x0AC5) -> ॅ / े
    if (code === 0x0ac5) {
      out += 'े';
      continue;
    }
    // Gujarati matra ૉ (0x0AC9) -> ॉ
    if (code === 0x0ac9) {
      out += 'ॉ';
      continue;
    }
    // General Gujarati Unicode block U+0A81..U+0AE3 -> Devanagari (-0x0180)
    if (code >= 0x0a81 && code <= 0x0ae3) {
      out += String.fromCharCode(code - 0x0180);
      continue;
    }
    out += text[i];
  }
  return out;
}

/**
 * Clean verse text for natural, uninterrupted speech narration.
 * Avoids awkward number prefixes ("1.") and punctuation artifacts.
 */
export function normalizeVerseForSpeech(rawText = '', langCode = 'guj', useHindiPhonetic = false) {
  let text = String(rawText || '')
    .replace(/[\[\](){}«»"“”'‘’]/g, ' ')
    .replace(/[—–]/g, ', ')
    .replace(/\s*[:;]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return '';

  if (langCode === 'guj') {
    // Normalize Gujarati sentence endings to clear pauses
    text = text.replace(/\|/g, '।');
    if (useHindiPhonetic) {
      text = gujaratiToDevanagariPhonetic(text);
    }
  }

  return text;
}

function splitPreservingDelimiter(str, delimiterRegex) {
  const parts = [];
  let start = 0;
  let match;
  const re = new RegExp(delimiterRegex.source, 'g');
  while ((match = re.exec(str)) !== null) {
    const end = match.index + match[0].length;
    const slice = str.slice(start, end).trim();
    if (slice) parts.push(slice);
    start = end;
  }
  const tail = str.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

/**
 * Split long verse text into natural phrase chunks <= maxLen characters
 * so Web Speech API never hits Chromium's ~15-second mid-utterance cutoff.
 */
export function splitSpeechIntoChunks(text, maxLen = 140) {
  const cleaned = (text || '').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const chunks = [];
  const sentences = splitPreservingDelimiter(cleaned, /[।.!?]+\s+/);

  for (const sentence of sentences) {
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
      continue;
    }

    const clauses = splitPreservingDelimiter(sentence, /[,;:]+\s+/);

    let buffer = '';
    for (const clause of clauses) {
      if (!buffer) {
        if (clause.length <= maxLen) {
          buffer = clause;
        } else {
          const words = clause.split(/\s+/);
          let wordBuf = '';
          for (const w of words) {
            const candidate = wordBuf ? `${wordBuf} ${w}` : w;
            if (candidate.length <= maxLen) {
              wordBuf = candidate;
            } else {
              if (wordBuf) chunks.push(wordBuf);
              wordBuf = w;
            }
          }
          if (wordBuf) chunks.push(wordBuf);
        }
      } else if (`${buffer} ${clause}`.length <= maxLen) {
        buffer = `${buffer} ${clause}`;
      } else {
        chunks.push(buffer);
        buffer = clause.length <= maxLen ? clause : '';
        if (!buffer) {
          const words = clause.split(/\s+/);
          let wordBuf = '';
          for (const w of words) {
            const candidate = wordBuf ? `${wordBuf} ${w}` : w;
            if (candidate.length <= maxLen) {
              wordBuf = candidate;
            } else {
              if (wordBuf) chunks.push(wordBuf);
              wordBuf = w;
            }
          }
          if (wordBuf) chunks.push(wordBuf);
        }
      }
    }
    if (buffer) chunks.push(buffer);
  }

  return chunks.length > 0 ? chunks : [cleaned];
}
