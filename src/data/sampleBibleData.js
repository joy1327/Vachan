/**
 * Bible Metadata and Reference Data for Vachan (વચન)
 * 
 * Translation: ઇન્ડિયન રિવાઇઝ્ડ વર્ઝન (IRV) ગુજરાતી — Indian Revised Version (Gujarati)
 * License: Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)
 * Source: Free Bibles India (http://www.freebiblesindia.in)
 * 
 * Complete Canon: 66 Books, 1,189 Chapters, 31,104 Verses.
 */

export const BIBLE_METADATA = {
  translationName: 'ઇન્ડિયન રિવાઇઝ્ડ વર્ઝન (IRV) ગુજરાતી',
  englishName: 'Indian Revised Version (Gujarati) - IRV',
  versionCode: 'GUJ-IRV',
  publisher: 'Free Bibles India',
  sourceUrl: 'http://www.freebiblesindia.in',
  licenseNotice: 'આ શાસ્ત્ર અનુવાદ ક્રિએટિવ કૉમન્સ એટ્રિબ્યુશન-શેરઅલાઈક 4.0 ઇન્ટરનેશનલ લાયસન્સ (CC BY-SA 4.0) હેઠળ ઉપલબ્ધ છે. મૂળ કાર્ય: Free Bibles India.',
  disclaimer: 'સંપૂર્ણ ૬૬ પુસ્તકો, ૧,૧૮૯ અધ્યાયો અને ૩૧,૧૦૪ કલમો અધિકૃત અને ચકાસાયેલ ગુજરાતી અનુવાદમાં ઉપલબ્ધ છે.',
};

export const BIBLE_BOOKS = [
  // Old Testament (જૂનો કરાર) - 39 Books
  { id: 'GEN', name: 'ઉત્પત્તિ', englishName: 'Genesis', testament: 'OT', chapters: 50, category: 'કાયદો (Pentateuch)' },
  { id: 'EXO', name: 'નિર્ગમન', englishName: 'Exodus', testament: 'OT', chapters: 40, category: 'કાયદો (Pentateuch)' },
  { id: 'LEV', name: 'લેવીય', englishName: 'Leviticus', testament: 'OT', chapters: 27, category: 'કાયદો (Pentateuch)' },
  { id: 'NUM', name: 'ગણના', englishName: 'Numbers', testament: 'OT', chapters: 36, category: 'કાયદો (Pentateuch)' },
  { id: 'DEU', name: 'પુનર્નિયમ', englishName: 'Deuteronomy', testament: 'OT', chapters: 34, category: 'કાયદો (Pentateuch)' },
  { id: 'JOS', name: 'યહોશુઆ', englishName: 'Joshua', testament: 'OT', chapters: 24, category: 'ઇતિહાસ (History)' },
  { id: 'JDG', name: 'ન્યાયાધીશો', englishName: 'Judges', testament: 'OT', chapters: 21, category: 'ઇતિહાસ (History)' },
  { id: 'RUT', name: 'રૂથ', englishName: 'Ruth', testament: 'OT', chapters: 4, category: 'ઇતિહાસ (History)' },
  { id: '1SA', name: '૧ શમૂએલ', englishName: '1 Samuel', testament: 'OT', chapters: 31, category: 'ઇતિહાસ (History)' },
  { id: '2SA', name: '૨ શમૂએલ', englishName: '2 Samuel', testament: 'OT', chapters: 24, category: 'ઇતિહાસ (History)' },
  { id: '1KI', name: '૧ રાજાઓ', englishName: '1 Kings', testament: 'OT', chapters: 22, category: 'ઇતિહાસ (History)' },
  { id: '2KI', name: '૨ રાજાઓ', englishName: '2 Kings', testament: 'OT', chapters: 25, category: 'ઇતિહાસ (History)' },
  { id: '1CH', name: '૧ કાળવૃત્તાંત', englishName: '1 Chronicles', testament: 'OT', chapters: 29, category: 'ઇતિહાસ (History)' },
  { id: '2CH', name: '૨ કાળવૃત્તાંત', englishName: '2 Chronicles', testament: 'OT', chapters: 36, category: 'ઇતિહાસ (History)' },
  { id: 'EZR', name: 'એઝરા', englishName: 'Ezra', testament: 'OT', chapters: 10, category: 'ઇતિહાસ (History)' },
  { id: 'NEH', name: 'નહેમ્યા', englishName: 'Nehemiah', testament: 'OT', chapters: 13, category: 'ઇતિહાસ (History)' },
  { id: 'EST', name: 'એસ્તેર', englishName: 'Esther', testament: 'OT', chapters: 10, category: 'ઇતિહાસ (History)' },
  { id: 'JOB', name: 'અયૂબ', englishName: 'Job', testament: 'OT', chapters: 42, category: 'કાવ્ય તથા શાણપણ (Poetry & Wisdom)' },
  { id: 'PSA', name: 'ગીતશાસ્ત્ર', englishName: 'Psalms', testament: 'OT', chapters: 150, category: 'કાવ્ય તથા શાણપણ (Poetry & Wisdom)' },
  { id: 'PRO', name: 'નીતિવચનો', englishName: 'Proverbs', testament: 'OT', chapters: 31, category: 'કાવ્ય તથા શાણપણ (Poetry & Wisdom)' },
  { id: 'ECC', name: 'સભાશિક્ષક', englishName: 'Ecclesiastes', testament: 'OT', chapters: 12, category: 'કાવ્ય તથા શાણપણ (Poetry & Wisdom)' },
  { id: 'SNG', name: 'શ્રેષ્ઠગીત', englishName: 'Song of Solomon', testament: 'OT', chapters: 8, category: 'કાવ્ય તથા શાણપણ (Poetry & Wisdom)' },
  { id: 'ISA', name: 'યશાયા', englishName: 'Isaiah', testament: 'OT', chapters: 66, category: 'મોટા પ્રબોધકો (Major Prophets)' },
  { id: 'JER', name: 'યર્મિયા', englishName: 'Jeremiah', testament: 'OT', chapters: 52, category: 'મોટા પ્રબોધકો (Major Prophets)' },
  { id: 'LAM', name: 'વિલાપગીતો', englishName: 'Lamentations', testament: 'OT', chapters: 5, category: 'મોટા પ્રબોધકો (Major Prophets)' },
  { id: 'EZK', name: 'હઝકિયેલ', englishName: 'Ezekiel', testament: 'OT', chapters: 48, category: 'મોટા પ્રબોધકો (Major Prophets)' },
  { id: 'DAN', name: 'દાનિયેલ', englishName: 'Daniel', testament: 'OT', chapters: 12, category: 'મોટા પ્રબોધકો (Major Prophets)' },
  { id: 'HOS', name: 'હોશિયા', englishName: 'Hosea', testament: 'OT', chapters: 14, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'JOL', name: 'યોએલ', englishName: 'Joel', testament: 'OT', chapters: 3, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'AMO', name: 'આમોસ', englishName: 'Amos', testament: 'OT', chapters: 9, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'OBA', name: 'ઓબદ્યા', englishName: 'Obadiah', testament: 'OT', chapters: 1, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'JON', name: 'યૂના', englishName: 'Jonah', testament: 'OT', chapters: 4, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'MIC', name: 'મીખાહ', englishName: 'Micah', testament: 'OT', chapters: 7, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'NAM', name: 'નાહૂમ', englishName: 'Nahum', testament: 'OT', chapters: 3, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'HAB', name: 'હબક્કૂક', englishName: 'Habakkuk', testament: 'OT', chapters: 3, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'ZEP', name: 'સફાન્યા', englishName: 'Zephaniah', testament: 'OT', chapters: 3, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'HAG', name: 'હાગ્ગાય', englishName: 'Haggai', testament: 'OT', chapters: 2, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'ZEC', name: 'ઝખાર્યા', englishName: 'Zechariah', testament: 'OT', chapters: 14, category: 'નાના પ્રબોધકો (Minor Prophets)' },
  { id: 'MAL', name: 'માલાખી', englishName: 'Malachi', testament: 'OT', chapters: 4, category: 'નાના પ્રબોધકો (Minor Prophets)' },

  // New Testament (નવો કરાર) - 27 Books
  { id: 'MAT', name: 'માથ્થીની સુવાર્તા', englishName: 'Matthew', testament: 'NT', chapters: 28, category: 'સુવાર્તાઓ (Gospels)' },
  { id: 'MRK', name: 'માર્કની સુવાર્તા', englishName: 'Mark', testament: 'NT', chapters: 16, category: 'સુવાર્તાઓ (Gospels)' },
  { id: 'LUK', name: 'લૂકની સુવાર્તા', englishName: 'Luke', testament: 'NT', chapters: 24, category: 'સુવાર્તાઓ (Gospels)' },
  { id: 'JHN', name: 'યોહાનની સુવાર્તા', englishName: 'John', testament: 'NT', chapters: 21, category: 'સુવાર્તાઓ (Gospels)' },
  { id: 'ACT', name: 'પ્રેરિતોનાં કૃત્યો', englishName: 'Acts', testament: 'NT', chapters: 28, category: 'ઇતિહાસ (History)' },
  { id: 'ROM', name: 'રોમનોને પત્ર', englishName: 'Romans', testament: 'NT', chapters: 16, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '1CO', name: '૧ કરિંથીઓને પત્ર', englishName: '1 Corinthians', testament: 'NT', chapters: 16, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '2CO', name: '૨ કરિંથીઓને પત્ર', englishName: '2 Corinthians', testament: 'NT', chapters: 13, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'GAL', name: 'ગલાતીઓને પત્ર', englishName: 'Galatians', testament: 'NT', chapters: 6, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'EPH', name: 'એફેસીઓને પત્ર', englishName: 'Ephesians', testament: 'NT', chapters: 6, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'PHP', name: 'ફિલિપ્પીઓને પત્ર', englishName: 'Philippians', testament: 'NT', chapters: 4, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'COL', name: 'કલોસીઓને પત્ર', englishName: 'Colossians', testament: 'NT', chapters: 4, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '1TH', name: '૧ થેસ્સલોનિકીઓને પત્ર', englishName: '1 Thessalonians', testament: 'NT', chapters: 5, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '2TH', name: '૨ થેસ્સલોનિકીઓને પત્ર', englishName: '2 Thessalonians', testament: 'NT', chapters: 3, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '1TI', name: '૧ તિમોથીને પત્ર', englishName: '1 Timothy', testament: 'NT', chapters: 6, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: '2TI', name: '૨ તિમોથીને પત્ર', englishName: '2 Timothy', testament: 'NT', chapters: 4, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'TIT', name: 'તિતસને પત્ર', englishName: 'Titus', testament: 'NT', chapters: 3, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'PHM', name: 'ફિલેમોનને પત્ર', englishName: 'Philemon', testament: 'NT', chapters: 1, category: 'પૌલના પત્રો (Pauline Epistles)' },
  { id: 'HEB', name: 'હિબ્રૂઓને પત્ર', englishName: 'Hebrews', testament: 'NT', chapters: 13, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: 'JAS', name: 'યાકૂબનો પત્ર', englishName: 'James', testament: 'NT', chapters: 5, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: '1PE', name: '૧ પિતરનો પત્ર', englishName: '1 Peter', testament: 'NT', chapters: 5, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: '2PE', name: '૨ પિતરનો પત્ર', englishName: '2 Peter', testament: 'NT', chapters: 3, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: '1JN', name: '૧ યોહાનનો પત્ર', englishName: '1 John', testament: 'NT', chapters: 5, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: '2JN', name: '૨ યોહાનનો પત્ર', englishName: '2 John', testament: 'NT', chapters: 1, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: '3JN', name: '૩ યોહાનનો પત્ર', englishName: '3 John', testament: 'NT', chapters: 1, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: 'JUD', name: 'યહૂદાનો પત્ર', englishName: 'Jude', testament: 'NT', chapters: 1, category: 'સામાન્ય પત્રો (General Epistles)' },
  { id: 'REV', name: 'પ્રકટીકરણ', englishName: 'Revelation', testament: 'NT', chapters: 22, category: 'પ્રબોધ (Prophecy)' },
];

/**
 * Authentic Gujarati Verses (IRV)
 */
export const SAMPLE_VERSES = {
  'JHN_3': [
    { verse: 16, text: 'કેમ કે ઈશ્વરે માનવજગત પર એટલો બધો પ્રેમ કર્યો કે તેમણે પોતાનો એકનો એક દીકરો આપ્યો, એ સારુ કે જે કોઈ તેમના પર વિશ્વાસ કરે તેનો નાશ ન થાય પણ તે અનંતજીવન પામે.' },
    { verse: 17, text: 'કેમ કે ઈશ્વરે પોતાના દીકરાને જગતમાં જગતને દંડ આપવા સારું નહિ પણ તેમના દ્વારા જગતનું તારણ થાય એ સારુ મોકલ્યો.' },
    { verse: 18, text: 'જે કોઈ તેમના પર વિશ્વાસ કરે છે તેને દંડ થતો નથી; પણ જે વિશ્વાસ કરતો નથી, તે તો અગાઉથી દંડિત થયેલો છે.' }
  ],
  'PSA_23': [
    { verse: 1, text: 'યહોવાહ મારા પાળક છે; તેથી મને કશી ખોટ પડશે નહિ.' },
    { verse: 2, text: 'તે મને લીલાં બીડોમાં બેસાડે છે; તે મને શાંત પાણી પાસે દોરી જાય છે.' },
    { verse: 3, text: 'તે મારા આત્માને તાજો કરે છે; તે પોતાના નામની ખાતર મને ન્યાયીપણાના માર્ગોમાં ચલાવે છે.' },
    { verse: 4, text: 'હા, ભલે હું મરણછાયાની ખીણમાં થઈને ચાલું, તોપણ હું કોઈ ભૂંડાઈથી બીશ નહિ; કેમ કે તમે મારી સાથે છો.' },
    { verse: 5, text: 'મારા શત્રુઓની આગળ તમે મારે માટે મેજ પીરસો છો; તમે મારા માથા પર તેલ ચોળ્યું છે; મારો પ્યાલો છલકાઈ જાય છે.' },
    { verse: 6, text: 'નિશ્ચે મારા આયુષ્યના સર્વ દિવસોમાં ઉત્તમતા તથા કૃપા મારી પાછળ આવશે; અને હું સદાકાળ યહોવાહના ઘરમાં વસીશ.' }
  ],
  'GEN_1': [
    { verse: 1, text: 'પ્રારંભમાં ઈશ્વરે આકાશ તથા પૃથ્વી ઉત્પન્ન કર્યાં.' },
    { verse: 2, text: 'પૃથ્વી આકાર વિનાની અને શૂન્ય હતી; ઊંડાણ પર અંધકાર હતો. ઈશ્વરનો આત્મા જળની સપાટી પર ફરતો હતો.' },
    { verse: 3, text: 'ઈશ્વરે કહ્યું, "અજવાળું થાઓ"; અને અજવાળું થયું.' }
  ],
  'PSA_119': [
    { verse: 105, text: 'તમારું વચન મારા પગને માટે દીવો અને મારા માર્ગને માટે અજવાળું છે.' }
  ],
  'PHP_4': [
    { verse: 13, text: 'જે મને સામર્થ્ય આપે છે તે ખ્રિસ્તની સહાયથી હું બધું કરી શકું છું.' }
  ]
};

export const DAILY_VERSES = [
  {
    id: 'dv-1',
    date: '2026-10-09',
    bookId: 'JHN',
    bookName: 'યોહાનની સુવાર્તા',
    chapter: 3,
    verse: 16,
    reference: 'યોહાન ૩:૧૬',
    text: 'કેમ કે ઈશ્વરે માનવજગત પર એટલો બધો પ્રેમ કર્યો કે તેમણે પોતાનો એકનો એક દીકરો આપ્યો, એ સારુ કે જે કોઈ તેમના પર વિશ્વાસ કરે તેનો નાશ ન થાય પણ તે અનંતજીવન પામે.',
    devotional: 'ઈશ્વરનો પ્રેમ બિનશરતી અને અમાપ છે. તેમણે આપણા માટે પોતાના એકમાત્ર પુત્રનું બલિદાન આપ્યું જેથી આપણે પાપમાંથી મુક્તિ અને અનંતજીવન પામીએ.',
    lesson: 'ઈશ્વરના પ્રેમ પર ભરોસો રાખીને શંકા અને ભયને દૂર કરો.',
    prayer: 'હે સ્વર્ગીય પિતા, તમારા અસીમ પ્રેમ માટે તમારો આભાર. મને દરરોજ તમારા વચનમાં જીવવાની કૃપા આપો. આમીન.',
    questions: ['આજે તમે ઈશ્વરના પ્રેમને તમારા જીવનમાં કેવી રીતે અનુભવો છો?'],
  },
  {
    id: 'dv-2',
    date: '2026-10-10',
    bookId: 'PSA',
    bookName: 'ગીતશાસ્ત્ર',
    chapter: 23,
    verse: 1,
    reference: 'ગીતશાસ્ત્ર ૨૩:૧',
    text: 'યહોવાહ મારા પાળક છે; તેથી મને કશી ખોટ પડશે નહિ.',
    devotional: 'જેમ એક સારો પાળક પોતાના ઘેટાંનું રક્ષણ કરે છે, તેમ પ્રભુ આપણા જીવનના દરેક ક્ષેત્રમાં સંભાળ રાખે છે.',
    lesson: 'ચિંતા છોડીને સારા પાળકના હાથમાં તમારું જીવન સોંપો.',
    prayer: 'પ્રભુ ઈસુ, તમે મારા સારા પાળક છો. મને તમારા શાંતિના માર્ગમાં દોરો. આમીન.',
    questions: ['તમારા જીવનમાં આજે કઈ બાબતમાં પ્રભુના માર્ગદર્શનની જરૂર છે?'],
  },
  {
    id: 'dv-3',
    date: '2026-10-11',
    bookId: 'PSA',
    bookName: 'ગીતશાસ્ત્ર',
    chapter: 119,
    verse: 105,
    reference: 'ગીતશાસ્ત્ર ૧૧૯:૧૦૫',
    text: 'તમારું વચન મારા પગને માટે દીવો અને મારા માર્ગને માટે અજવાળું છે.',
    devotional: 'અંધકારભરી દુનિયામાં ઈશ્વરનું પવિત્ર વચન આપણને યોગ્ય દિશા બતાવે છે.',
    lesson: 'નિર્ણયો લેતી વખતે ઈશ્વરના વચનમાંથી દોરવણી મેળવો.',
    prayer: 'પ્રભુ, તમારું વચન મારા જીવનનો પથદર્શક બને. આમીન.',
    questions: ['શું આજે તમે કોઈ નિર્ણય માટે બાઇબલની દોરવણી માગી છે?'],
  },
  {
    id: 'dv-4',
    date: '2026-10-12',
    bookId: 'PHP',
    bookName: 'ફિલિપ્પીઓને પત્ર',
    chapter: 4,
    verse: 13,
    reference: 'ફિલિપ્પી ૪:૧૩',
    text: 'જે મને સામર્થ્ય આપે છે તે ખ્રિસ્તની સહાયથી હું બધું કરી શકું છું.',
    devotional: 'ખ્રિસ્ત આપણને અસાધારણ આત્મિક અને માનસિક બળ આપે છે. તેમના સામર્થ્ય પર આધાર રાખો.',
    lesson: 'મુશ્કેલીઓમાં પ્રભુના સામર્થ્ય પર આધાર રાખો.',
    prayer: 'હે પ્રભુ, દરેક કસોટીમાં મને તમારું સામર્થ્ય આપો. આમીન.',
    questions: ['કયો પડકાર આજે તમને મોટો લાગે છે?'],
  },
];

export const POPULAR_PASSAGES = [
  {
    id: 'psa-23',
    title: 'ગીતશાસ્ત્ર ૨૩',
    subTitle: 'Psalm 23',
    bookId: 'PSA',
    chapter: 23,
    description: 'યહોવાહ મારા પાળક છે; તેથી મને કશી ખોટ પડશે નહિ. શાંતિ અને આશ્વાસન આપતું અદ્ભુત ગીત.',
    theme: 'શાંતિ અને રક્ષણ',
  },
  {
    id: 'psa-91',
    title: 'ગીતશાસ્ત્ર ૯૧',
    subTitle: 'Psalm 91',
    bookId: 'PSA',
    chapter: 91,
    description: 'પરાત્પરના ગુપ્ત સ્થાનમાં રહેવાનો આશીર્વાદ અને સર્વ ભય સામે ઈશ્વરીય કવચ.',
    theme: 'ઈશ્વરીય રક્ષણ',
  },
  {
    id: 'jhn-3-16',
    title: 'યોહાન ૩:૧૬',
    subTitle: 'John 3:16',
    bookId: 'JHN',
    chapter: 3,
    description: 'કેમ કે ઈશ્વરે માનવજગત પર એટલો બધો પ્રેમ કર્યો કે તેમણે પોતાનો એકનો એક દીકરો આપ્યો.',
    theme: 'તારણ અને પ્રેમ',
  },
  {
    id: 'mat-5',
    title: 'માથ્થી ૫ — પર્વત પરનો ઉપદેશ',
    subTitle: 'Matthew 5 (Beatitudes)',
    bookId: 'MAT',
    chapter: 5,
    description: 'ઈસુ ખ્રિસ્તના અમર ઉપદેશો: ધન્યતાઓ, જગતનું મીઠું અને પૃથ્વીનું અજવાળું.',
    theme: 'આત્મિક આશીર્વાદ',
  },
  {
    id: '1co-13',
    title: '૧ કરિંથીઓ ૧૩ — પ્રેમનો અધ્યાય',
    subTitle: '1 Corinthians 13',
    bookId: '1CO',
    chapter: 13,
    description: 'પ્રેમ સહનશીલ છે, દયાળુ છે. વિશ્વાસ, આશા અને પ્રેમમાં સર્વશ્રેષ્ઠ પ્રેમ છે.',
    theme: 'સાચો ખ્રિસ્તી પ્રેમ',
  },
  {
    id: 'psa-119-105',
    title: 'ગીતશાસ્ત્ર ૧૧૯:૧૦૫',
    subTitle: 'Psalm 119:105',
    bookId: 'PSA',
    chapter: 119,
    description: 'તમારું વચન મારા પગને માટે દીવો અને મારા માર્ગને માટે અજવાળું છે.',
    theme: 'વચનનો પ્રકાશ',
  },
];
