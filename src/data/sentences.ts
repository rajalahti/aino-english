export interface FillInSentence {
  sentence: string; // Use ___ for blank
  answer: string;
  options: string[];
  finnishHint: string;
}

export const fillInSentences: FillInSentence[] = [
  // Prepositions
  { 
    sentence: "I walked ___ the bridge to the other side.", 
    answer: "across", 
    options: ["across", "under", "along", "around"],
    finnishHint: "Kävelin sillan yli toiselle puolelle."
  },
  { 
    sentence: "The cat is hiding ___ the bed.", 
    answer: "under", 
    options: ["under", "over", "across", "into"],
    finnishHint: "Kissa piilottelee sängyn alla."
  },
  { 
    sentence: "We drove ___ the house three times.", 
    answer: "around", 
    options: ["around", "into", "under", "from"],
    finnishHint: "Ajoimme talon ympäri kolme kertaa."
  },
  { 
    sentence: "She jumped ___ the fence.", 
    answer: "over", 
    options: ["over", "under", "into", "along"],
    finnishHint: "Hän hyppäsi aidan yli."
  },
  { 
    sentence: "We walked ___ the road for hours.", 
    answer: "along", 
    options: ["along", "across", "over", "into"],
    finnishHint: "Kävelimme tietä pitkin tunteja."
  },
  { 
    sentence: "The plane flew ___ Finland to Sweden.", 
    answer: "from", 
    options: ["from", "to", "into", "around"],
    finnishHint: "Lentokone lensi Suomesta Ruotsiin."
  },
  { 
    sentence: "I'm going ___ the store now.", 
    answer: "to", 
    options: ["to", "from", "into", "under"],
    finnishHint: "Menen nyt kauppaan."
  },
  { 
    sentence: "He ran ___ the building quickly.", 
    answer: "into", 
    options: ["into", "from", "along", "over"],
    finnishHint: "Hän juoksi nopeasti rakennukseen sisään."
  },
  { 
    sentence: "The ball rolled ___ the hill.", 
    answer: "down", 
    options: ["down", "up", "across", "around"],
    finnishHint: "Pallo vieri mäkeä alas."
  },
  { 
    sentence: "Birds flew ___ the clouds.", 
    answer: "over", 
    options: ["over", "under", "into", "from"],
    finnishHint: "Linnut lensivät pilvien yli."
  },
  
  // Time expressions
  { 
    sentence: "I will see you ___.", 
    answer: "tomorrow", 
    options: ["tomorrow", "yesterday", "today", "next year"],
    finnishHint: "Näen sinut huomenna."
  },
  { 
    sentence: "We met ___.", 
    answer: "yesterday", 
    options: ["yesterday", "tomorrow", "next year", "today"],
    finnishHint: "Tapasimme eilen."
  },
  { 
    sentence: "___ is a beautiful day!", 
    answer: "Today", 
    options: ["Today", "Yesterday", "Tomorrow", "Next year"],
    finnishHint: "Tänään on kaunis päivä!"
  },
  { 
    sentence: "My birthday is ___.", 
    answer: "the day after tomorrow", 
    options: ["the day after tomorrow", "yesterday", "today", "the day before yesterday"],
    finnishHint: "Syntymäpäiväni on ylihuomenna."
  },
  { 
    sentence: "We visit grandma ___ a year.", 
    answer: "once", 
    options: ["once", "today", "tomorrow", "yesterday"],
    finnishHint: "Vierailemme mummon luona kerran vuodessa."
  },
  
  // Adjectives in context
  { 
    sentence: "She is always ___ and helps everyone.", 
    answer: "kind", 
    options: ["kind", "loud", "silly", "sporty"],
    finnishHint: "Hän on aina kiltti ja auttaa kaikkia."
  },
  { 
    sentence: "A good friend is ___ and keeps promises.", 
    answer: "reliable", 
    options: ["reliable", "silly", "loud", "relaxed"],
    finnishHint: "Hyvä ystävä on luotettava ja pitää lupauksensa."
  },
  { 
    sentence: "He is very ___ and tells the truth.", 
    answer: "honest", 
    options: ["honest", "cute", "creative", "sporty"],
    finnishHint: "Hän on hyvin rehellinen ja kertoo totuuden."
  },
  { 
    sentence: "The dog is so ___ with its big eyes!", 
    answer: "cute", 
    options: ["cute", "honest", "loyal", "fair"],
    finnishHint: "Koira on niin suloinen isoilla silmillään!"
  },
  { 
    sentence: "My brother is very ___ and plays football every day.", 
    answer: "sporty", 
    options: ["sporty", "relaxed", "silly", "creative"],
    finnishHint: "Veljeni on hyvin urheilullinen ja pelaa jalkapalloa joka päivä."
  },
  { 
    sentence: "The artist is ___ and makes beautiful paintings.", 
    answer: "creative", 
    options: ["creative", "loud", "relaxed", "fair"],
    finnishHint: "Taiteilija on luova ja tekee kauniita maalauksia."
  },
  { 
    sentence: "Don't be so ___! You're too noisy.", 
    answer: "loud", 
    options: ["loud", "quiet", "creative", "kind"],
    finnishHint: "Älä ole niin äänekäs! Olet liian meluisa."
  },
  { 
    sentence: "She's being ___ and making funny faces.", 
    answer: "silly", 
    options: ["silly", "serious", "honest", "loyal"],
    finnishHint: "Hän on hupsu ja tekee hassuja ilmeitä."
  },
  
  // Geography
  { 
    sentence: "___ is the largest continent.", 
    answer: "Asia", 
    options: ["Asia", "Europe", "Africa", "Antarctica"],
    finnishHint: "Aasia on suurin maanosa."
  },
  { 
    sentence: "Penguins live in ___.", 
    answer: "Antarctica", 
    options: ["Antarctica", "Africa", "Asia", "Europe"],
    finnishHint: "Pingviinit elävät Etelämanterella."
  },
  { 
    sentence: "___ and Oceania include Australia.", 
    answer: "Australia", 
    options: ["Australia", "Africa", "Europe", "Asia"],
    finnishHint: "Australia ja Oseania sisältävät Australian."
  },
  { 
    sentence: "The Amazon rainforest is in ___.", 
    answer: "South America", 
    options: ["South America", "North America", "Africa", "Asia"],
    finnishHint: "Amazonin sademetsä on Etelä-Amerikassa."
  },
  { 
    sentence: "Sushi comes from ___.", 
    answer: "Japan", 
    options: ["Japan", "China", "India", "Mexico"],
    finnishHint: "Sushi tulee Japanista."
  },
  { 
    sentence: "Tacos are popular in ___.", 
    answer: "Mexico", 
    options: ["Mexico", "Japan", "India", "China"],
    finnishHint: "Tacot ovat suosittuja Meksikossa."
  },
];

export function shuffleSentences(): FillInSentence[] {
  const shuffled = [...fillInSentences];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
