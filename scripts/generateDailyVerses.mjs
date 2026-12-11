import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const engDir = path.join(root, 'public', 'data', 'bible', 'eng');
const gujDir = path.join(root, 'public', 'data', 'bible', 'guj');
const outPath = path.join(root, 'src', 'data', 'dailyVersesData.json');

const SIGNATURE_VERSES = [
  { bookId: 'JHN', chapter: 3, verse: 16, theme: 'love' },
  { bookId: 'PSA', chapter: 23, verse: 1, theme: 'protection' },
  { bookId: 'PSA', chapter: 119, verse: 105, theme: 'guidance' },
  { bookId: 'PHP', chapter: 4, verse: 13, theme: 'strength' },
];

const CURATED_SEEDS = [
  ['GEN', 1, 1], ['DEU', 31, 6], ['JOS', 1, 9], ['NEH', 8, 10], ['JOB', 19, 25],
  ['PSA', 1, 1], ['PSA', 16, 11], ['PSA', 19, 14], ['PSA', 27, 1], ['PSA', 34, 8],
  ['PSA', 37, 4], ['PSA', 46, 1], ['PSA', 46, 10], ['PSA', 51, 10], ['PSA', 55, 22],
  ['PSA', 56, 3], ['PSA', 62, 1], ['PSA', 84, 11], ['PSA', 90, 12], ['PSA', 91, 1],
  ['PSA', 91, 2], ['PSA', 100, 4], ['PSA', 103, 2], ['PSA', 118, 24], ['PSA', 121, 1],
  ['PSA', 121, 2], ['PSA', 139, 14], ['PSA', 143, 8], ['PSA', 145, 18], ['PSA', 147, 3],
  ['PRO', 3, 5], ['PRO', 3, 6], ['PRO', 4, 23], ['PRO', 16, 3], ['PRO', 16, 9],
  ['PRO', 18, 10], ['PRO', 22, 6], ['ECC', 3, 1], ['ECC', 3, 11],
  ['ISA', 9, 6], ['ISA', 26, 3], ['ISA', 40, 29], ['ISA', 40, 31], ['ISA', 41, 10],
  ['ISA', 43, 2], ['ISA', 53, 5], ['ISA', 55, 8], ['JER', 29, 11], ['JER', 33, 3],
  ['LAM', 3, 22], ['LAM', 3, 23], ['MIC', 6, 8], ['HAB', 3, 19], ['ZEP', 3, 17],
  ['MAT', 5, 14], ['MAT', 5, 16], ['MAT', 6, 33], ['MAT', 7, 7], ['MAT', 11, 28],
  ['MAT', 19, 26], ['MAT', 28, 20], ['MRK', 10, 27], ['MRK', 11, 24],
  ['LUK', 1, 37], ['LUK', 6, 31], ['LUK', 11, 9],
  ['JHN', 1, 5], ['JHN', 8, 12], ['JHN', 10, 10], ['JHN', 11, 25], ['JHN', 13, 34],
  ['JHN', 14, 6], ['JHN', 14, 27], ['JHN', 15, 5], ['JHN', 16, 33],
  ['ACT', 1, 8], ['ACT', 16, 31],
  ['ROM', 5, 8], ['ROM', 8, 1], ['ROM', 8, 28], ['ROM', 8, 31], ['ROM', 8, 38],
  ['ROM', 10, 17], ['ROM', 12, 2], ['ROM', 12, 12], ['ROM', 15, 13],
  ['1CO', 10, 13], ['1CO', 13, 4], ['1CO', 13, 13], ['1CO', 16, 13], ['1CO', 16, 14],
  ['2CO', 4, 16], ['2CO', 5, 7], ['2CO', 5, 17], ['2CO', 9, 8], ['2CO', 12, 9],
  ['GAL', 2, 20], ['GAL', 5, 22], ['GAL', 6, 9],
  ['EPH', 2, 8], ['EPH', 3, 20], ['EPH', 4, 32], ['EPH', 6, 10],
  ['PHP', 1, 6], ['PHP', 4, 4], ['PHP', 4, 6], ['PHP', 4, 7], ['PHP', 4, 8], ['PHP', 4, 19],
  ['COL', 3, 2], ['COL', 3, 15], ['COL', 3, 23],
  ['1TH', 5, 16], ['1TH', 5, 17], ['1TH', 5, 18],
  ['2TI', 1, 7], ['2TI', 3, 16],
  ['HEB', 4, 16], ['HEB', 11, 1], ['HEB', 11, 6], ['HEB', 12, 1], ['HEB', 13, 5], ['HEB', 13, 8],
  ['JAS', 1, 5], ['JAS', 1, 17], ['JAS', 4, 8],
  ['1PE', 5, 7], ['1JN', 1, 9], ['1JN', 3, 1], ['1JN', 4, 8], ['1JN', 4, 19],
  ['REV', 3, 20], ['REV', 21, 4],
];

const DEVOTIONAL_CHAPTERS = {
  PSA: null, // all chapters
  PRO: [1, 2, 3, 4, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 27, 28, 29, 30, 31],
  ISA: [12, 25, 26, 30, 32, 33, 35, 40, 41, 42, 43, 44, 45, 49, 51, 52, 53, 54, 55, 58, 60, 61, 65],
  JER: [1, 17, 29, 31, 32, 33],
  MAT: [5, 6, 7, 11, 18, 19, 22, 25, 28],
  MRK: [4, 9, 10, 11, 12],
  LUK: [1, 6, 10, 11, 12, 15, 18, 19],
  JHN: [1, 3, 4, 6, 8, 10, 11, 13, 14, 15, 16, 17, 20],
  ROM: [5, 6, 8, 10, 12, 14, 15],
  '1CO': [1, 2, 3, 10, 12, 13, 15, 16],
  '2CO': [1, 3, 4, 5, 9, 12, 13],
  GAL: [2, 5, 6],
  EPH: [1, 2, 3, 4, 5, 6],
  PHP: [1, 2, 3, 4],
  COL: [1, 2, 3, 4],
  '1TH': [1, 3, 4, 5],
  '2TI': [1, 2, 3, 4],
  HEB: [4, 10, 11, 12, 13],
  JAS: [1, 3, 4, 5],
  '1PE': [1, 2, 3, 4, 5],
  '1JN': [1, 2, 3, 4, 5],
};

const DEVOTIONAL_BOOKS = Object.keys(DEVOTIONAL_CHAPTERS);

const bookCache = {};
function loadBook(lang, bookId) {
  const key = `${lang}:${bookId}`;
  if (!bookCache[key]) {
    const file = path.join(lang === 'eng' ? engDir : gujDir, `${bookId}.json`);
    bookCache[key] = JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  return bookCache[key];
}

function detectTheme(text) {
  const t = text.toLowerCase();
  if (/\b(love|loved|charity|compassion)\b/.test(t)) return 'love';
  if (/\b(peace|rest|still|comfort|quiet)\b/.test(t)) return 'peace';
  if (/\b(wisdom|wise|understand|knowledge|counsel)\b/.test(t)) return 'wisdom';
  if (/\b(strength|strong|power|mighty|courage|fear not|afraid)\b/.test(t)) return 'strength';
  if (/\b(faith|believe|trust|confident)\b/.test(t)) return 'faith';
  if (/\b(pray|prayer|supplication|ask|seek|call upon)\b/.test(t)) return 'prayer';
  if (/\b(light|lamp|path|way|guide|lead|shepherd|word)\b/.test(t)) return 'guidance';
  if (/\b(hope|wait|promise|inherit|eternal|everlasting)\b/.test(t)) return 'hope';
  if (/\b(joy|rejoice|glad|happy|delight)\b/.test(t)) return 'joy';
  if (/\b(praise|thank|thanksgiving|bless|glory|sing)\b/.test(t)) return 'praise';
  if (/\b(grace|mercy|forgive|salvation|saved|redeem)\b/.test(t)) return 'grace';
  return 'protection';
}

function isCleanDevotionalVerse(engText, gujText) {
  if (!engText || !gujText) return false;
  const e = engText.trim();
  const g = gujText.trim();
  if (e.length < 40 || e.length > 220 || g.length < 15) return false;
  if (!/^[A-Z]/.test(e)) return false;
  if (!/[.!?]$/.test(e)) return false;
  if (/^(And|But|Then|Now|Therefore|Wherefore|So|Yet|Forasmuch|Moreover|Nevertheless|Who|Whom|Which|Whose|Whereby|Wherein|Because|Until|While|Lest|Except|Although|Receiving|Knowing|Having|Being|Seeing|Howbeit|Notwithstanding)\b/.test(e)) return false;
  if (/[()]/.test(e)) return false;
  if (/\b(begat|cubits|shekels|circumcis\w*|uncircumcis\w*|offering|leprosy|burnt sacrifice|slay|smite|destroy|hell|damnation|antichrist|wrath|cursed|curse|woe unto|adultery|fornication|drunkard|vengeance|hypocrite\w*|perish\w*|plague\w*|scourge|stumble|strife|rebellion|iniquity|transgression\w*|wicked\w*|fools?|foolish\w*|ungodly|enemies|adversar\w*|sword|chariots|beasts|serpent|viper\w*|hell fire)\b/i.test(e)) return false;
  if (/saying[,:.]?$/i.test(e)) return false;
  return true;
}

function getVersePair(bookId, chapter, verse) {
  const engBook = loadBook('eng', bookId);
  const gujBook = loadBook('guj', bookId);
  const engArr = engBook[String(chapter)] || [];
  const gujArr = gujBook[String(chapter)] || [];
  const engObj = engArr.find((v) => v.verse === verse);
  const gujObj = gujArr.find((v) => v.verse === verse);
  if (!engObj || !gujObj) return null;
  return {
    engText: engObj.text.trim(),
    text: gujObj.text.trim(),
  };
}

const used = new Set();
const entries = [];

function addEntry(bookId, chapter, verse, forcedTheme) {
  const key = `${bookId}:${chapter}:${verse}`;
  if (used.has(key)) return false;
  const pair = getVersePair(bookId, chapter, verse);
  if (!pair) return false;
  used.add(key);
  entries.push({
    id: `dv-${entries.length + 1}`,
    bookId,
    chapter,
    verse,
    text: pair.text,
    engText: pair.engText,
    theme: forcedTheme || detectTheme(pair.engText),
  });
  return true;
}

for (const sig of SIGNATURE_VERSES) {
  addEntry(sig.bookId, sig.chapter, sig.verse, sig.theme);
}

for (const [b, c, v] of CURATED_SEEDS) {
  addEntry(b, c, v);
}

// Build candidate queues per book for remaining slots up to 366
const bookQueues = {};
for (const bookId of DEVOTIONAL_BOOKS) {
  const engBook = loadBook('eng', bookId);
  const gujBook = loadBook('guj', bookId);
  const queue = [];
  const allowed = DEVOTIONAL_CHAPTERS[bookId];
  const chapters = Object.keys(engBook)
    .map(Number)
    .filter((ch) => !allowed || allowed.includes(ch))
    .sort((a, b) => a - b);
  for (const ch of chapters) {
    const engVerses = engBook[String(ch)] || [];
    const gujMap = new Map((gujBook[String(ch)] || []).map((v) => [v.verse, v.text]));
    for (const v of engVerses) {
      const key = `${bookId}:${ch}:${v.verse}`;
      if (used.has(key)) continue;
      const gText = gujMap.get(v.verse);
      if (isCleanDevotionalVerse(v.text, gText)) {
        queue.push({ bookId, chapter: ch, verse: v.verse });
      }
    }
  }
  bookQueues[bookId] = queue;
}

// Round-robin pick from queues, spreading across chapters by taking spaced indices
const pointers = Object.fromEntries(DEVOTIONAL_BOOKS.map((b) => [b, 0]));
let progress = true;
while (entries.length < 366 && progress) {
  progress = false;
  for (const bookId of DEVOTIONAL_BOOKS) {
    if (entries.length >= 366) break;
    const q = bookQueues[bookId];
    if (pointers[bookId] < q.length) {
      // Step by 3 in larger books so verses span more chapters
      const step = q.length > 60 ? 3 : 1;
      const item = q[pointers[bookId]];
      pointers[bookId] += step;
      if (addEntry(item.bookId, item.chapter, item.verse)) {
        progress = true;
      }
    }
  }
}

// Reorder entries beyond the first 4 so consecutive days alternate books where possible
const first4 = entries.slice(0, 4);
const rest = entries.slice(4);
// Interleave rest evenly by bookId
const byBook = new Map();
for (const e of rest) {
  if (!byBook.has(e.bookId)) byBook.set(e.bookId, []);
  byBook.get(e.bookId).push(e);
}
const interleaved = [];
let hasMore = true;
while (hasMore) {
  hasMore = false;
  for (const [, list] of byBook) {
    if (list.length > 0) {
      interleaved.push(list.shift());
      hasMore = true;
    }
  }
}

const finalEntries = [...first4, ...interleaved].slice(0, 366).map((e, i) => ({
  ...e,
  id: `dv-${i + 1}`,
}));

fs.writeFileSync(outPath, JSON.stringify(finalEntries, null, 2), 'utf8');
console.log(`Generated ${finalEntries.length} daily verses -> ${outPath}`);
