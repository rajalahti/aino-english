export interface VocabWord {
  english: string;
  finnish: string;
  category: string;
}

export const vocabulary: VocabWord[] = [
  // Prepositions
  { english: "from", finnish: "jostakin", category: "prepositiot" },
  { english: "to", finnish: "jonnekin", category: "prepositiot" },
  { english: "into", finnish: "jonnekin (sisään)", category: "prepositiot" },
  { english: "around", finnish: "ympäri", category: "prepositiot" },
  { english: "under", finnish: "ali / alle", category: "prepositiot" },
  { english: "over", finnish: "yli / ylle", category: "prepositiot" },
  { english: "across", finnish: "yli / poikki", category: "prepositiot" },
  { english: "along", finnish: "pitkin", category: "prepositiot" },
  { english: "down", finnish: "alas", category: "prepositiot" },
  { english: "from Finland", finnish: "Suomesta", category: "prepositiot" },
  { english: "to Sweden", finnish: "Ruotsiin", category: "prepositiot" },
  { english: "into the car", finnish: "autoon", category: "prepositiot" },
  { english: "around the house", finnish: "talon ympäri", category: "prepositiot" },
  { english: "under the bridge", finnish: "sillan alla", category: "prepositiot" },
  { english: "over the hill", finnish: "mäen yli", category: "prepositiot" },
  { english: "across the street", finnish: "kadun yli", category: "prepositiot" },
  { english: "along the road", finnish: "tietä pitkin", category: "prepositiot" },
  { english: "down the hill", finnish: "mäkeä alas", category: "prepositiot" },

  // Time words
  { english: "today", finnish: "tänään", category: "aika" },
  { english: "tomorrow", finnish: "huomenna", category: "aika" },
  { english: "yesterday", finnish: "eilen", category: "aika" },
  { english: "the day after tomorrow", finnish: "ylihuomenna", category: "aika" },
  { english: "the day before yesterday", finnish: "toissapäivänä", category: "aika" },
  { english: "next year", finnish: "ensi vuonna", category: "aika" },
  { english: "once a year", finnish: "kerran vuodessa", category: "aika" },
  { english: "January", finnish: "tammikuu", category: "kuukaudet" },
  { english: "February", finnish: "helmikuu", category: "kuukaudet" },
  { english: "March", finnish: "maaliskuu", category: "kuukaudet" },
  { english: "April", finnish: "huhtikuu", category: "kuukaudet" },
  { english: "May", finnish: "toukokuu", category: "kuukaudet" },
  { english: "June", finnish: "kesäkuu", category: "kuukaudet" },
  { english: "July", finnish: "heinäkuu", category: "kuukaudet" },
  { english: "August", finnish: "elokuu", category: "kuukaudet" },
  { english: "September", finnish: "syyskuu", category: "kuukaudet" },
  { english: "October", finnish: "lokakuu", category: "kuukaudet" },
  { english: "November", finnish: "marraskuu", category: "kuukaudet" },
  { english: "December", finnish: "joulukuu", category: "kuukaudet" },

  // Continents
  { english: "North America", finnish: "Pohjois-Amerikka", category: "maanosat" },
  { english: "South America", finnish: "Etelä-Amerikka", category: "maanosat" },
  { english: "Europe", finnish: "Eurooppa", category: "maanosat" },
  { english: "Africa", finnish: "Afrikka", category: "maanosat" },
  { english: "Asia", finnish: "Aasia", category: "maanosat" },
  { english: "Antarctica", finnish: "Etelämanner", category: "maanosat" },
  { english: "Australia and Oceania", finnish: "Australia ja Oseania", category: "maanosat" },

  // Countries
  { english: "China", finnish: "Kiina", category: "maat" },
  { english: "Japan", finnish: "Japani", category: "maat" },
  { english: "India", finnish: "Intia", category: "maat" },
  { english: "Mexico", finnish: "Meksiko", category: "maat" },

  // Adjectives
  { english: "kind", finnish: "kiltti", category: "adjektiivit" },
  { english: "reliable", finnish: "luotettava", category: "adjektiivit" },
  { english: "honest", finnish: "rehellinen", category: "adjektiivit" },
  { english: "loyal", finnish: "uskollinen", category: "adjektiivit" },
  { english: "fair", finnish: "reilu", category: "adjektiivit" },
  { english: "relaxed", finnish: "rento", category: "adjektiivit" },
  { english: "sporty", finnish: "urheilullinen", category: "adjektiivit" },
  { english: "active", finnish: "toimelias", category: "adjektiivit" },
  { english: "creative", finnish: "luova", category: "adjektiivit" },
  { english: "silly", finnish: "hupsu", category: "adjektiivit" },
  { english: "cute", finnish: "suloinen", category: "adjektiivit" },
  { english: "loud", finnish: "äänekäs", category: "adjektiivit" },
];

export const rewardVideos = [
  // Benjamin Peltonen
  { id: "1KvCeVU3vQ0", artist: "Benjamin", title: "Hoida mut" },
  { id: "KcCBZdV8cHA", artist: "Benjamin", title: "N-Y-T" },
  { id: "RJ3pQ5yZ2gc", artist: "Benjamin", title: "Lokki" },
  { id: "1Wvh1HpLLhM", artist: "Benjamin", title: "Vanha minä vainaa" },
  // Antti Tuisku
  { id: "AsgZZSXcEOk", artist: "Antti Tuisku", title: "Valittu kansa" },
  { id: "pjjz9xOcsz0", artist: "Antti Tuisku", title: "Peto on irti" },
  { id: "3dkbZv9oU4g", artist: "Antti Tuisku", title: "Koti" },
  { id: "MfXoCf3WQp4", artist: "Antti Tuisku", title: "Baila por mi" },
  { id: "jz9Mu56inlE", artist: "Antti Tuisku", title: "Treenaa" },
];

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
