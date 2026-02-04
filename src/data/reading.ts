// Reading comprehension data from "Find Lakshmi!" chapter

export interface TranslationSentence {
  english: string;
  finnish: string;
  hint?: string; // Optional hint
}

export interface WordInContext {
  sentence: string;
  highlightedWord: string;
  finnishTranslation: string;
  options: string[]; // Multiple choice options
}

// Full sentence translations from the story
export const translationSentences: TranslationSentence[] = [
  // Find Lakshmi! story
  {
    english: "They travelled along beautiful mountain valleys.",
    finnish: "He matkustivat kauniita vuoristolaaksoja pitkin.",
  },
  {
    english: "Yesterday they arrived in Pondicherry.",
    finnish: "Eilen he saapuivat Pondicherryyn.",
  },
  {
    english: "Today, they have to find Lakshmi.",
    finnish: "Tänään heidän täytyy löytää Lakshmi.",
  },
  {
    english: "Can you help us, please?",
    finnish: "Voitteko auttaa meitä?",
  },
  {
    english: "We're looking for someone called Lakshmi.",
    finnish: "Etsimme jotakuta nimeltä Lakshmi.",
  },
  {
    english: "It's a very popular name.",
    finnish: "Se on hyvin suosittu nimi.",
  },
  {
    english: "Diwali is our festival of light.",
    finnish: "Diwali on meidän valojuhlamme.",
  },
  {
    english: "There are lamps and candles everywhere.",
    finnish: "Lamppuja ja kynttilöitä on kaikkialla.",
  },
  {
    english: "This week, we celebrate Diwali.",
    finnish: "Tällä viikolla juhlimme Diwalia.",
  },
  {
    english: "I can't help you, my friends.",
    finnish: "En voi auttaa teitä, ystäväni.",
  },
  {
    english: "They walked past hundreds of people.",
    finnish: "He kävelivät satojen ihmisten ohi.",
  },
  {
    english: "Nobody could help.",
    finnish: "Kukaan ei voinut auttaa.",
  },
  {
    english: "It's difficult to get across.",
    finnish: "On vaikeaa päästä toiselle puolelle.",
  },
  {
    english: "There are so many cars.",
    finnish: "Autoja on niin paljon.",
  },
  {
    english: "Lakshmi is a temple elephant.",
    finnish: "Lakshmi on temppelin norsu.",
  },
  {
    english: "Isn't she beautiful?",
    finnish: "Eikö hän ole kaunis?",
  },
  {
    english: "I think she's homesick.",
    finnish: "Luulen, että hänellä on koti-ikävä.",
  },
  {
    english: "She isn't moving her trunk.",
    finnish: "Hän ei liikuta kärsäänsä.",
  },
  {
    english: "The unhappy elephant pulled her chains.",
    finnish: "Onneton norsu veti ketjujaan.",
  },
  {
    english: "She was free!",
    finnish: "Hän oli vapaa!",
  },
  {
    english: "They ran along the street.",
    finnish: "He juoksivat katua pitkin.",
  },
  {
    english: "Lakshmi lived happily ever after.",
    finnish: "Lakshmi eli onnellisena elämänsä loppuun asti.",
  },
  
  // From "Here's how!" section
  {
    english: "I'm swimming across the river.",
    finnish: "Uin joen yli.",
  },
  {
    english: "I like walking along the river.",
    finnish: "Pidän joen varrella kävelemisestä.",
  },
  {
    english: "I'm climbing up the tree.",
    finnish: "Kiipeän puuhun ylös.",
  },
  {
    english: "I'm climbing down the tree.",
    finnish: "Kiipeän puusta alas.",
  },
  {
    english: "I'm going into the basket.",
    finnish: "Menen koriin sisään.",
  },
  {
    english: "We're running past the temple.",
    finnish: "Juoksemme temppelin ohi.",
  },
  
  // From "Get the message?" section
  {
    english: "We get and send messages every day.",
    finnish: "Saamme ja lähetämme viestejä joka päivä.",
  },
  {
    english: "Traffic lights tell you when it's safe.",
    finnish: "Liikennevalot kertovat milloin on turvallista.",
  },
  {
    english: "He's not using words.",
    finnish: "Hän ei käytä sanoja.",
  },
  {
    english: "Road signs should be clear and easy to read.",
    finnish: "Liikennemerkkien pitäisi olla selkeitä ja helppolukuisia.",
  },
  {
    english: "Phones and computers help us.",
    finnish: "Puhelimet ja tietokoneet auttavat meitä.",
  },
  {
    english: "They're going home.",
    finnish: "He menevät kotiin.",
  },
  
  // From "My Best Friend" texts
  {
    english: "My best friend is my computer.",
    finnish: "Paras ystäväni on tietokoneeni.",
  },
  {
    english: "I like video games.",
    finnish: "Pidän videopeleistä.",
  },
  {
    english: "I'm very sporty and active.",
    finnish: "Olen hyvin urheilullinen ja aktiivinen.",
  },
  {
    english: "Computers help me relax.",
    finnish: "Tietokoneet auttavat minua rentoutumaan.",
  },
  {
    english: "I have many real friends, too.",
    finnish: "Minulla on myös monia oikeita ystäviä.",
  },
  {
    english: "A total stranger tried to steal my popcorn.",
    finnish: "Täysin tuntematon yritti varastaa popcornini.",
  },
  {
    english: "She was brave.",
    finnish: "Hän oli rohkea.",
  },
  {
    english: "My best friend is my dog.",
    finnish: "Paras ystäväni on koirani.",
  },
  {
    english: "My best friend is kind and reliable.",
    finnish: "Paras ystäväni on kiltti ja luotettava.",
  },
  {
    english: "She is helpful and very creative.",
    finnish: "Hän on avulias ja hyvin luova.",
  },
  {
    english: "She never gets angry with me.",
    finnish: "Hän ei koskaan suutu minulle.",
  },
  {
    english: "We didn't have much money.",
    finnish: "Meillä ei ollut paljon rahaa.",
  },
  {
    english: "She took care of us.",
    finnish: "Hän piti meistä huolta.",
  },
  {
    english: "She's like a rock.",
    finnish: "Hän on kuin kallio.",
  },
  
  // Types of friends
  {
    english: "A best friend listens to you.",
    finnish: "Paras ystävä kuuntelee sinua.",
  },
  {
    english: "He or she is not afraid to tell you the truth.",
    finnish: "Hän ei pelkää kertoa sinulle totuutta.",
  },
  {
    english: "An old friend is someone you met a long time ago.",
    finnish: "Vanha ystävä on joku jonka tapasit kauan sitten.",
  },
  {
    english: "Older friends are adults.",
    finnish: "Vanhemmat ystävät ovat aikuisia.",
  },
  {
    english: "They help you through life.",
    finnish: "He auttavat sinua elämän läpi.",
  },
  {
    english: "A crazy friend is funny and creative.",
    finnish: "Hullu ystävä on hauska ja luova.",
  },
  {
    english: "Be very careful with online friends.",
    finnish: "Ole hyvin varovainen nettikaverien kanssa.",
  },
  {
    english: "Do you really know who you are talking to?",
    finnish: "Tiedätkö todella kenelle puhut?",
  },
];

// Word in context exercises
export const wordInContextData: WordInContext[] = [
  // Story vocabulary
  {
    sentence: "They travelled along beautiful mountain valleys.",
    highlightedWord: "beautiful",
    finnishTranslation: "kauniita",
    options: ["kauniita", "korkeita", "vanhoja", "pieniä"],
  },
  {
    sentence: "The unhappy elephant pulled her chains.",
    highlightedWord: "unhappy",
    finnishTranslation: "onneton",
    options: ["onneton", "iloinen", "väsynyt", "nälkäinen"],
  },
  {
    sentence: "They walked past hundreds of people.",
    highlightedWord: "hundreds",
    finnishTranslation: "satoja",
    options: ["satoja", "kymmeniä", "tuhansia", "muutamia"],
  },
  {
    sentence: "It's a very popular name.",
    highlightedWord: "popular",
    finnishTranslation: "suosittu",
    options: ["suosittu", "harvinainen", "outo", "vanha"],
  },
  {
    sentence: "There are lamps and candles everywhere.",
    highlightedWord: "everywhere",
    finnishTranslation: "kaikkialla",
    options: ["kaikkialla", "missään", "täällä", "siellä"],
  },
  {
    sentence: "It's difficult to get across.",
    highlightedWord: "difficult",
    finnishTranslation: "vaikeaa",
    options: ["vaikeaa", "helppoa", "nopeaa", "hidasta"],
  },
  {
    sentence: "I think she's homesick.",
    highlightedWord: "homesick",
    finnishTranslation: "koti-ikävä",
    options: ["koti-ikävä", "sairas", "väsynyt", "vihainen"],
  },
  {
    sentence: "She isn't moving her trunk.",
    highlightedWord: "trunk",
    finnishTranslation: "kärsä",
    options: ["kärsä", "häntä", "jalka", "korva"],
  },
  {
    sentence: "She was free!",
    highlightedWord: "free",
    finnishTranslation: "vapaa",
    options: ["vapaa", "vangittu", "surullinen", "iloinen"],
  },
  {
    sentence: "They ran along the street.",
    highlightedWord: "along",
    finnishTranslation: "pitkin",
    options: ["pitkin", "yli", "ali", "ympäri"],
  },
  
  // Communication section
  {
    sentence: "Traffic lights tell you when it's safe.",
    highlightedWord: "safe",
    finnishTranslation: "turvallista",
    options: ["turvallista", "vaarallista", "nopeaa", "hidasta"],
  },
  {
    sentence: "Road signs should be clear and easy to read.",
    highlightedWord: "clear",
    finnishTranslation: "selkeitä",
    options: ["selkeitä", "epäselviä", "pieniä", "suuria"],
  },
  {
    sentence: "They're driving quite fast at the moment.",
    highlightedWord: "fast",
    finnishTranslation: "nopeasti",
    options: ["nopeasti", "hitaasti", "varovasti", "hiljaa"],
  },
  {
    sentence: "Yellow signs often mean danger.",
    highlightedWord: "danger",
    finnishTranslation: "vaaraa",
    options: ["vaaraa", "turvallisuutta", "apua", "iloa"],
  },
  {
    sentence: "Blue signs are often helpful.",
    highlightedWord: "helpful",
    finnishTranslation: "hyödyllisiä",
    options: ["hyödyllisiä", "turhia", "vaarallisia", "outoja"],
  },
  {
    sentence: "They sent secret messages at night.",
    highlightedWord: "secret",
    finnishTranslation: "salaisia",
    options: ["salaisia", "julkisia", "pitkiä", "lyhyitä"],
  },
  
  // Best friend vocabulary
  {
    sentence: "My best friend is kind and reliable.",
    highlightedWord: "reliable",
    finnishTranslation: "luotettava",
    options: ["luotettava", "epäluotettava", "äänekäs", "hiljainen"],
  },
  {
    sentence: "She is helpful and very creative.",
    highlightedWord: "creative",
    finnishTranslation: "luova",
    options: ["luova", "tylsä", "laiska", "väsynyt"],
  },
  {
    sentence: "She never gets angry with me.",
    highlightedWord: "angry",
    finnishTranslation: "vihainen",
    options: ["vihainen", "iloinen", "surullinen", "väsynyt"],
  },
  {
    sentence: "A best friend listens to you.",
    highlightedWord: "listens",
    finnishTranslation: "kuuntelee",
    options: ["kuuntelee", "puhuu", "huutaa", "nauraa"],
  },
  {
    sentence: "He is not afraid to tell you the truth.",
    highlightedWord: "afraid",
    finnishTranslation: "pelkää",
    options: ["pelkää", "haluaa", "osaa", "voi"],
  },
  {
    sentence: "An old friend is someone you met a long time ago.",
    highlightedWord: "long",
    finnishTranslation: "kauan",
    options: ["kauan", "vähän", "juuri", "harvoin"],
  },
  {
    sentence: "They help you through life.",
    highlightedWord: "through",
    finnishTranslation: "läpi",
    options: ["läpi", "yli", "ali", "ohi"],
  },
  {
    sentence: "A crazy friend is funny and silly.",
    highlightedWord: "silly",
    finnishTranslation: "hölmö/hupsu",
    options: ["hölmö/hupsu", "vakava", "viisas", "vihainen"],
  },
  {
    sentence: "Be very careful with online friends.",
    highlightedWord: "careful",
    finnishTranslation: "varovainen",
    options: ["varovainen", "huoleton", "iloinen", "surullinen"],
  },
  {
    sentence: "I was brave on that day.",
    highlightedWord: "brave",
    finnishTranslation: "rohkea",
    options: ["rohkea", "pelokas", "laiska", "väsynyt"],
  },
  {
    sentence: "The dog is loyal and smart.",
    highlightedWord: "loyal",
    finnishTranslation: "uskollinen",
    options: ["uskollinen", "petollinen", "laiska", "nopea"],
  },
  {
    sentence: "It was one of the scariest moments.",
    highlightedWord: "scariest",
    finnishTranslation: "pelottavimpia",
    options: ["pelottavimpia", "hauskimpia", "tylsimpiä", "helpoimpia"],
  },
  {
    sentence: "She took care of us.",
    highlightedWord: "care",
    finnishTranslation: "huolta",
    options: ["huolta", "rahaa", "aikaa", "ruokaa"],
  },
  {
    sentence: "She's like a rock.",
    highlightedWord: "rock",
    finnishTranslation: "kallio",
    options: ["kallio", "puu", "vesi", "pilvi"],
  },
];

export function shuffleTranslations(): TranslationSentence[] {
  const shuffled = [...translationSentences];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Get wrong Finnish translations for multiple choice
export function getWrongTranslations(correct: TranslationSentence, count: number = 3): string[] {
  const others = translationSentences.filter(s => s.finnish !== correct.finnish);
  const shuffled = [...others];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count).map(s => s.finnish);
}

export function shuffleWordInContext(): WordInContext[] {
  const shuffled = [...wordInContextData];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
