import { useState, useCallback, useRef, useEffect } from 'react';
import { vocabulary, rewardVideos, shuffleArray } from './data/vocabulary';
import { shuffleSentences } from './data/sentences';
import { shuffleTranslations, shuffleWordInContext, getWrongTranslations } from './data/reading';
import type { VocabWord } from './data/vocabulary';
import type { FillInSentence } from './data/sentences';
import type { TranslationSentence, WordInContext } from './data/reading';

type GameType = 'quiz' | 'writing' | 'fillin' | 'translation' | 'wordcontext';
type GameMode = 'finnish-to-english' | 'english-to-finnish' | 'mixed';
type GameState = 'menu' | 'playing' | 'result' | 'reward';

interface QuizQuestion {
  type: 'quiz';
  word: VocabWord;
  askInFinnish: boolean;
  options: string[];
  correctAnswer: string;
}

interface WritingQuestion {
  type: 'writing';
  word: VocabWord;
  askInFinnish: boolean;
  correctAnswer: string;
}

interface FillInQuestion {
  type: 'fillin';
  sentence: FillInSentence;
  options: string[];
  correctAnswer: string;
}

interface TranslationQuestion {
  type: 'translation';
  sentence: TranslationSentence;
  options: string[];
  correctAnswer: string;
}

interface WordContextQuestion {
  type: 'wordcontext';
  data: WordInContext;
  options: string[];
  correctAnswer: string;
}

type Question = QuizQuestion | WritingQuestion | FillInQuestion | TranslationQuestion | WordContextQuestion;

// Levenshtein distance for typo tolerance
function levenshtein(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function isCloseEnough(input: string, correct: string): boolean {
  const a = input.toLowerCase().trim();
  const b = correct.toLowerCase().trim();
  if (a === b) return true;
  
  // More tolerance for longer sentences
  // Words: 1 typo for 4+ chars, 2 typos for 8+ chars
  // Sentences (20+ chars): allow ~10% error rate
  let maxDistance: number;
  if (b.length >= 20) {
    // For sentences, allow about 10% mistakes (min 3)
    maxDistance = Math.max(3, Math.floor(b.length * 0.1));
  } else if (b.length >= 8) {
    maxDistance = 2;
  } else if (b.length >= 4) {
    maxDistance = 1;
  } else {
    maxDistance = 0;
  }
  return levenshtein(a, b) <= maxDistance;
}

function App() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [gameType, setGameType] = useState<GameType>('quiz');
  const [gameMode, setGameMode] = useState<GameMode>('mixed');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [playedVideos, setPlayedVideos] = useState<string[]>([]);
  const [currentVideo, setCurrentVideo] = useState<typeof rewardVideos[0] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const QUESTIONS_PER_ROUND = 10;
  const REWARD_THRESHOLD = 7;

  // Focus input when playing writing mode
  useEffect(() => {
    if (gameState === 'playing' && gameType === 'writing' && !showResult && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameState, gameType, showResult, currentQuestionIndex]);

  const generateQuizQuestions = useCallback((mode: GameMode): QuizQuestion[] => {
    const shuffledVocab = shuffleArray(vocabulary);
    const selectedWords = shuffledVocab.slice(0, QUESTIONS_PER_ROUND);
    
    return selectedWords.map(word => {
      const askInFinnish = 
        mode === 'finnish-to-english' ? true :
        mode === 'english-to-finnish' ? false :
        Math.random() > 0.5;

      const correctAnswer = askInFinnish ? word.english : word.finnish;
      
      const sameCategory = vocabulary.filter(w => 
        w.category === word.category && 
        (askInFinnish ? w.english : w.finnish) !== correctAnswer
      );
      const otherWords = vocabulary.filter(w => 
        (askInFinnish ? w.english : w.finnish) !== correctAnswer
      );
      
      const wrongOptionsPool = sameCategory.length >= 3 ? sameCategory : otherWords;
      const wrongOptions = shuffleArray(wrongOptionsPool)
        .slice(0, 3)
        .map(w => askInFinnish ? w.english : w.finnish);

      const options = shuffleArray([correctAnswer, ...wrongOptions]);

      return {
        type: 'quiz' as const,
        word,
        askInFinnish,
        options,
        correctAnswer,
      };
    });
  }, []);

  const generateWritingQuestions = useCallback((mode: GameMode): WritingQuestion[] => {
    const shuffledVocab = shuffleArray(vocabulary);
    const selectedWords = shuffledVocab.slice(0, QUESTIONS_PER_ROUND);
    
    return selectedWords.map(word => {
      const askInFinnish = 
        mode === 'finnish-to-english' ? true :
        mode === 'english-to-finnish' ? false :
        Math.random() > 0.5;

      const correctAnswer = askInFinnish ? word.english : word.finnish;

      return {
        type: 'writing' as const,
        word,
        askInFinnish,
        correctAnswer,
      };
    });
  }, []);

  const generateFillInQuestions = useCallback((): FillInQuestion[] => {
    const shuffled = shuffleSentences();
    const selected = shuffled.slice(0, QUESTIONS_PER_ROUND);
    
    return selected.map(sentence => ({
      type: 'fillin' as const,
      sentence,
      options: shuffleArray([...sentence.options]),
      correctAnswer: sentence.answer,
    }));
  }, []);

  const generateTranslationQuestions = useCallback((): TranslationQuestion[] => {
    const shuffled = shuffleTranslations();
    const selected = shuffled.slice(0, QUESTIONS_PER_ROUND);
    
    return selected.map(sentence => {
      const wrongOptions = getWrongTranslations(sentence, 3);
      const allOptions = shuffleArray([sentence.finnish, ...wrongOptions]);
      return {
        type: 'translation' as const,
        sentence,
        options: allOptions,
        correctAnswer: sentence.finnish,
      };
    });
  }, []);

  const generateWordContextQuestions = useCallback((): WordContextQuestion[] => {
    const shuffled = shuffleWordInContext();
    const selected = shuffled.slice(0, QUESTIONS_PER_ROUND);
    
    return selected.map(data => ({
      type: 'wordcontext' as const,
      data,
      options: shuffleArray([...data.options]),
      correctAnswer: data.finnishTranslation,
    }));
  }, []);

  const startGame = (type: GameType, mode: GameMode = 'mixed') => {
    setGameType(type);
    setGameMode(mode);
    
    let newQuestions: Question[];
    if (type === 'quiz') {
      newQuestions = generateQuizQuestions(mode);
    } else if (type === 'writing') {
      newQuestions = generateWritingQuestions(mode);
    } else if (type === 'fillin') {
      newQuestions = generateFillInQuestions();
    } else if (type === 'translation') {
      newQuestions = generateTranslationQuestions();
    } else {
      newQuestions = generateWordContextQuestions();
    }
    
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setTotalCorrect(0);
    setSelectedAnswer(null);
    setTypedAnswer('');
    setShowResult(false);
    setGameState('playing');
  };

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);

    const currentQ = questions[currentQuestionIndex];
    const isCorrect = answer === currentQ.correctAnswer;
    
    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
      setScore(prev => prev + 10 + (newStreak * 2));
      setTotalCorrect(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleTypingSubmit = () => {
    if (showResult || !typedAnswer.trim()) return;
    
    const currentQ = questions[currentQuestionIndex];
    const isCorrect = isCloseEnough(typedAnswer, currentQ.correctAnswer);
    
    setSelectedAnswer(typedAnswer);
    setShowResult(true);
    
    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
      setScore(prev => prev + 15 + (newStreak * 3)); // More points for writing
      setTotalCorrect(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS_PER_ROUND - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setTypedAnswer('');
      setShowResult(false);
    } else {
      if (totalCorrect >= REWARD_THRESHOLD) {
        selectRewardVideo();
      } else {
        setGameState('result');
      }
    }
  };

  const selectRewardVideo = () => {
    const availableVideos = rewardVideos.filter(v => !playedVideos.includes(v.id));
    const videoPool = availableVideos.length > 0 ? availableVideos : rewardVideos;
    const randomVideo = videoPool[Math.floor(Math.random() * videoPool.length)];
    setCurrentVideo(randomVideo);
    setPlayedVideos(prev => [...prev, randomVideo.id]);
    setGameState('reward');
  };

  const continueAfterReward = () => {
    setCurrentVideo(null);
    setGameState('result');
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUESTIONS_PER_ROUND) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {gameState === 'menu' && (
        <div className="card max-w-md w-full text-center animate-bounce-in">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">English Words</h1>
          <p className="text-gray-600 mb-6">Ainon enkun koesanat 🌟</p>
          
          {/* Quiz Mode */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">🎯 Monivalinta</h3>
            <div className="space-y-2">
              <button onClick={() => startGame('quiz', 'finnish-to-english')} className="btn-primary w-full">
                🇫🇮 → 🇬🇧 Suomi → Englanti
              </button>
              <button onClick={() => startGame('quiz', 'english-to-finnish')} className="btn-primary w-full">
                🇬🇧 → 🇫🇮 Englanti → Suomi
              </button>
              <button onClick={() => startGame('quiz', 'mixed')} className="btn-primary w-full">
                🔀 Sekoitus
              </button>
            </div>
          </div>

          {/* Writing Mode */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">✍️ Kirjoitustehtävä</h3>
            <div className="space-y-2">
              <button onClick={() => startGame('writing', 'finnish-to-english')} className="btn-primary w-full" style={{background: 'linear-gradient(to right, #059669, #10b981)'}}>
                🇫🇮 → 🇬🇧 Kirjoita englanniksi
              </button>
              <button onClick={() => startGame('writing', 'english-to-finnish')} className="btn-primary w-full" style={{background: 'linear-gradient(to right, #059669, #10b981)'}}>
                🇬🇧 → 🇫🇮 Kirjoita suomeksi
              </button>
            </div>
          </div>

          {/* Fill in the blank */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">📝 Täydennä lause</h3>
            <button onClick={() => startGame('fillin')} className="btn-primary w-full" style={{background: 'linear-gradient(to right, #dc2626, #f97316)'}}>
              🔤 Täytä puuttuva sana
            </button>
          </div>

          {/* Reading & Translation - NEW! */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">📖 Lue ja suomenna (Find Lakshmi!)</h3>
            <div className="space-y-2">
              <button onClick={() => startGame('translation')} className="btn-primary w-full" style={{background: 'linear-gradient(to right, #7c3aed, #a855f7)'}}>
                📖 Käännä lause suomeksi
              </button>
              <button onClick={() => startGame('wordcontext')} className="btn-primary w-full" style={{background: 'linear-gradient(to right, #0891b2, #06b6d4)'}}>
                🎯 Sana kontekstissa
              </button>
            </div>
          </div>

          <div className="text-sm text-gray-500">
            <p>Vastaa oikein {REWARD_THRESHOLD}/{QUESTIONS_PER_ROUND} kysymykseen</p>
            <p>ja saat palkinnoksi musiikkivideon! 🎬</p>
          </div>

          {bestStreak > 0 && (
            <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
              <p className="text-yellow-800 font-semibold">
                🔥 Paras putki: {bestStreak} oikein peräkkäin!
              </p>
            </div>
          )}
        </div>
      )}

      {gameState === 'playing' && currentQuestion && (
        <div className="card max-w-lg w-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-gray-500">
              Kysymys {currentQuestionIndex + 1}/{QUESTIONS_PER_ROUND}
            </span>
            <div className="flex items-center gap-2">
              {streak > 0 && (
                <span className="text-orange-500 font-bold text-sm animate-pulse">
                  🔥 {streak}
                </span>
              )}
              <span className="text-purple-600 font-bold">
                {score} pistettä
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="progress-bar mb-6">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* Quiz Question */}
          {currentQuestion.type === 'quiz' && (
            <>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">
                  {currentQuestion.askInFinnish ? 'Mikä on englanniksi:' : 'Mikä on suomeksi:'}
                </p>
                <h2 className="text-2xl font-bold text-gray-800">
                  {currentQuestion.askInFinnish ? currentQuestion.word.finnish : currentQuestion.word.english}
                </h2>
                <span className="inline-block mt-2 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                  {currentQuestion.word.category}
                </span>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedAnswer;
                  let className = "btn-answer w-full";
                  if (showResult) {
                    if (isCorrect) className += " correct";
                    else if (isSelected && !isCorrect) className += " wrong";
                  }
                  return (
                    <button key={index} onClick={() => handleAnswer(option)} disabled={showResult} className={className}>
                      <span className="text-lg">{option}</span>
                      {showResult && isCorrect && <span className="float-right">✅</span>}
                      {showResult && isSelected && !isCorrect && <span className="float-right">❌</span>}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Writing Question */}
          {currentQuestion.type === 'writing' && (
            <>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">
                  {currentQuestion.askInFinnish ? 'Kirjoita englanniksi:' : 'Kirjoita suomeksi:'}
                </p>
                <h2 className="text-2xl font-bold text-gray-800">
                  {currentQuestion.askInFinnish ? currentQuestion.word.finnish : currentQuestion.word.english}
                </h2>
                <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {currentQuestion.word.category}
                </span>
              </div>

              <div className="space-y-4">
                <input
                  ref={inputRef}
                  type="text"
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTypingSubmit()}
                  disabled={showResult}
                  placeholder="Kirjoita vastaus..."
                  className={`w-full p-4 text-lg border-2 rounded-xl outline-none transition-all ${
                    showResult 
                      ? isCloseEnough(typedAnswer, currentQuestion.correctAnswer)
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-gray-200 focus:border-purple-500'
                  }`}
                />
                
                {!showResult && (
                  <button onClick={handleTypingSubmit} className="btn-primary w-full" disabled={!typedAnswer.trim()}>
                    Tarkista ✓
                  </button>
                )}

                {showResult && (
                  <div className={`p-4 rounded-xl ${
                    isCloseEnough(typedAnswer, currentQuestion.correctAnswer) 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {isCloseEnough(typedAnswer, currentQuestion.correctAnswer) ? (
                      <p className="font-semibold">✅ Oikein!</p>
                    ) : (
                      <>
                        <p className="font-semibold">❌ Oikea vastaus:</p>
                        <p className="text-xl font-bold">{currentQuestion.correctAnswer}</p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Fill in the blank Question */}
          {currentQuestion.type === 'fillin' && (
            <>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">Täydennä lause:</p>
                <h2 className="text-xl font-bold text-gray-800 leading-relaxed">
                  {currentQuestion.sentence.sentence.split('___').map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className={`inline-block min-w-[100px] mx-1 px-3 py-1 rounded-lg border-2 border-dashed ${
                          showResult 
                            ? selectedAnswer === currentQuestion.correctAnswer
                              ? 'border-green-500 bg-green-100 text-green-800'
                              : 'border-red-500 bg-red-100 text-red-800'
                            : 'border-purple-300 bg-purple-50'
                        }`}>
                          {showResult ? (selectedAnswer || '___') : '___'}
                        </span>
                      )}
                    </span>
                  ))}
                </h2>
                <p className="text-sm text-gray-400 mt-3 italic">
                  💡 {currentQuestion.sentence.finnishHint}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedAnswer;
                  let className = "btn-answer text-center";
                  if (showResult) {
                    if (isCorrect) className += " correct";
                    else if (isSelected && !isCorrect) className += " wrong";
                  }
                  return (
                    <button key={index} onClick={() => handleAnswer(option)} disabled={showResult} className={className}>
                      {option}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Translation Question - Multiple choice Finnish translation */}
          {currentQuestion.type === 'translation' && (
            <>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">📖 Mikä on oikea suomennos?</p>
                <h2 className="text-xl font-bold text-gray-800 leading-relaxed bg-purple-50 p-4 rounded-xl">
                  "{currentQuestion.sentence.english}"
                </h2>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedAnswer;
                  let className = "btn-answer w-full text-left";
                  if (showResult) {
                    if (isCorrect) className += " correct";
                    else if (isSelected && !isCorrect) className += " wrong";
                  }
                  return (
                    <button key={index} onClick={() => handleAnswer(option)} disabled={showResult} className={className}>
                      <span className="text-base">{option}</span>
                      {showResult && isCorrect && <span className="float-right">✅</span>}
                      {showResult && isSelected && !isCorrect && <span className="float-right">❌</span>}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Word in Context Question */}
          {currentQuestion.type === 'wordcontext' && (
            <>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-2">🎯 Mikä on korostetun sanan suomennos?</p>
                <h2 className="text-lg font-medium text-gray-800 leading-relaxed bg-cyan-50 p-4 rounded-xl">
                  {currentQuestion.data.sentence.split(currentQuestion.data.highlightedWord).map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="font-bold text-cyan-700 bg-cyan-200 px-2 py-1 rounded mx-1">
                          {currentQuestion.data.highlightedWord}
                        </span>
                      )}
                    </span>
                  ))}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedAnswer;
                  let className = "btn-answer text-center";
                  if (showResult) {
                    if (isCorrect) className += " correct";
                    else if (isSelected && !isCorrect) className += " wrong";
                  }
                  return (
                    <button key={index} onClick={() => handleAnswer(option)} disabled={showResult} className={className}>
                      {option}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Next button */}
          {showResult && (
            <button onClick={nextQuestion} className="btn-primary w-full mt-6">
              {currentQuestionIndex < QUESTIONS_PER_ROUND - 1 ? 'Seuraava →' : 'Katso tulokset →'}
            </button>
          )}
        </div>
      )}

      {gameState === 'reward' && currentVideo && (
        <div className="card max-w-2xl w-full text-center animate-bounce-in">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Mahtavaa! {totalCorrect}/{QUESTIONS_PER_ROUND} oikein!
          </h2>
          <p className="text-gray-600 mb-4">
            Palkintosi: {currentVideo.artist} - {currentVideo.title}
          </p>
          
          <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`}
              title={`${currentVideo.artist} - ${currentVideo.title}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <button onClick={continueAfterReward} className="btn-secondary">
            Jatka tuloksiin →
          </button>
        </div>
      )}

      {gameState === 'result' && (
        <div className="card max-w-md w-full text-center animate-bounce-in">
          <div className="text-5xl mb-4">
            {totalCorrect >= REWARD_THRESHOLD ? '🏆' : totalCorrect >= 5 ? '👍' : '💪'}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Kierros päättyi!</h2>
          
          <div className="grid grid-cols-2 gap-4 my-6">
            <div className="bg-purple-100 p-4 rounded-xl">
              <p className="text-3xl font-bold text-purple-600">{totalCorrect}</p>
              <p className="text-sm text-purple-700">oikein / {QUESTIONS_PER_ROUND}</p>
            </div>
            <div className="bg-indigo-100 p-4 rounded-xl">
              <p className="text-3xl font-bold text-indigo-600">{score}</p>
              <p className="text-sm text-indigo-700">pistettä</p>
            </div>
          </div>

          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-3xl ${i < Math.ceil(totalCorrect / 2) ? 'star' : 'text-gray-300'}`}>★</span>
            ))}
          </div>

          {totalCorrect < REWARD_THRESHOLD && (
            <p className="text-gray-600 mb-4">
              Saat palkinnoksi videon kun vastaat oikein {REWARD_THRESHOLD} kysymykseen!
              <br />Puuttui vielä {REWARD_THRESHOLD - totalCorrect} oikeaa vastausta.
            </p>
          )}

          <div className="space-y-3">
            <button onClick={() => startGame(gameType, gameMode)} className="btn-primary w-full">
              🔄 Pelaa uudestaan
            </button>
            <button onClick={() => setGameState('menu')} className="btn-secondary w-full">
              ← Takaisin valikkoon
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
