/**
 * Gujarati Christian Song Sangrah (ગુજરાતી ખ્રિસ્તી ગીતોનો સંગ્રહ)
 * Categories metadata. Full 441-song Bhajan Sangrah catalog is loaded from
 * /data/songs/bhajansangrah.json (sourced from mybiblesong.com).
 */

export const SONG_CATEGORIES = [
  {
    id: 'praise',
    name: 'સ્તુતિ ગીતો',
    englishName: 'Praise Songs',
    description: 'પ્રભુના નામને ધન્યવાદ અને જયજયકાર કરતાં સ્તુતિ ગીતો',
    accentColor: '#C6A15B',
  },
  {
    id: 'worship',
    name: 'આરાધના ગીતો',
    englishName: 'Worship Songs',
    description: 'ઈશ્વરની પવિત્રતા, પ્રભુભોજન અને આરાધનાનાં ગીતો',
    accentColor: '#243B53',
  },
  {
    id: 'prayer',
    name: 'પ્રાર્થના ગીતો',
    englishName: 'Prayer Songs',
    description: 'દયા, કૃપા, શાંતિ અને માર્ગદર્શન માટેનાં પ્રાર્થના ગીતો',
    accentColor: '#2F6F5E',
  },
  {
    id: 'hymns',
    name: 'પરંપરાગત ખ્રિસ્તી સ્તોત્રો',
    englishName: 'Traditional Hymns',
    description: 'ભજન સંગ્રહનાં પરંપરાગત મંડળી સ્તોત્રો',
    accentColor: '#5B4B8A',
  },
  {
    id: 'christmas',
    name: 'નાતાલ ગીતો',
    englishName: 'Christmas Songs',
    description: 'પ્રભુ ઈસુ ખ્રિસ્તના પવિત્ર જન્મના આનંદનાં નાતાલ ગીતો',
    accentColor: '#9B2C2C',
  },
  {
    id: 'easter',
    name: 'ઈસ્ટર અને પુનરુત્થાન ગીતો',
    englishName: 'Easter & Cross Hymns',
    description: 'વધસ્તંભના બલિદાન અને વિજયી પુનરુત્થાનનાં ગીતો',
    accentColor: '#B7791F',
  },
  {
    id: 'devotional',
    name: 'ખ્રિસ્તી ભક્તિ અને વિદાય ગીતો',
    englishName: 'Christian Devotional',
    description: 'દૈનિક વિશ્વાસ, જીવન અને વિદાય ગાનનાં ભક્તિ ગીતો',
    accentColor: '#2B6CB0',
  },
];

// Built-in catalog is served asynchronously from /data/songs/bhajansangrah.json
export const INITIAL_GUJARATI_SONGS = [];
