import React, { useState, useEffect } from 'react';
import { Grade, Language, Question } from '../types';
import { formatNum, translations, toMarathiDigits } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateComparisonQuestion, generatePlaceValueQuestion, getRandomInt, shuffleArray } from '../utils/mathGenerators';
import { CheckCircle2, Volume2, ArrowRight, RefreshCw, HelpCircle } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const NumbersSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type Mode = 'explorer' | 'comparison' | 'ordering' | 'placevalue';
  const [mode, setMode] = useState<Mode>('explorer');

  // Explorer State
  const [searchNum, setSearchNum] = useState<number>(grade === 2 ? 25 : 150);

  // Comparison State
  const [compQ, setCompQ] = useState<Question>(() => generateComparisonQuestion(grade));
  const [selectedCompOpt, setSelectedCompOpt] = useState<string | null>(null);
  const [isCompCorrect, setIsCompCorrect] = useState<boolean | null>(null);

  // Place Value State
  const [placeQ, setPlaceQ] = useState<Question>(() => generatePlaceValueQuestion(grade));
  const [selectedPlaceOpt, setSelectedPlaceOpt] = useState<string | number | null>(null);
  const [isPlaceCorrect, setIsPlaceCorrect] = useState<boolean | null>(null);

  // Ascending / Descending Order Game State
  interface OrderGame {
    numbers: number[];
    isAscending: boolean; // true = Ascending (चढता क्रम), false = Descending (उतरता क्रम)
    userOrdered: number[];
  }
  const [orderGame, setOrderGame] = useState<OrderGame | null>(null);
  const [isOrderComplete, setIsOrderComplete] = useState<boolean | null>(null);

  const initOrderGame = () => {
    const count = 4;
    const max = grade === 2 ? 100 : 999;
    const nums: number[] = [];
    while (nums.length < count) {
      const n = getRandomInt(10, max);
      if (!nums.includes(n)) nums.push(n);
    }
    const isAscending = Math.random() > 0.5;
    setOrderGame({
      numbers: shuffleArray(nums),
      isAscending,
      userOrdered: [],
    });
    setIsOrderComplete(null);
  };

  useEffect(() => {
    if (mode === 'ordering') {
      initOrderGame();
    } else if (mode === 'comparison') {
      setCompQ(generateComparisonQuestion(grade));
      setSelectedCompOpt(null);
      setIsCompCorrect(null);
    } else if (mode === 'placevalue') {
      setPlaceQ(generatePlaceValueQuestion(grade));
      setSelectedPlaceOpt(null);
      setIsPlaceCorrect(null);
    }
  }, [mode, grade]);

  // Comparison Handler
  const handleCompAnswer = (symbol: string) => {
    setSelectedCompOpt(symbol);
    const correct = symbol === compQ.correctAnswer;
    setIsCompCorrect(correct);
    if (correct) {
      soundFx.playCorrectSound();
      soundFx.playCoinSound();
      onReward(10, 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  const handlePlaceAnswer = (opt: string | number) => {
    setSelectedPlaceOpt(opt);
    const correct = opt === placeQ.correctAnswer;
    setIsPlaceCorrect(correct);
    if (correct) {
      soundFx.playCorrectSound();
      soundFx.playCoinSound();
      onReward(10, 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  // Order Game Handler
  const handlePickOrderNum = (num: number) => {
    if (!orderGame || orderGame.userOrdered.includes(num)) return;
    soundFx.playClickSound();

    const newOrdered = [...orderGame.userOrdered, num];
    setOrderGame({ ...orderGame, userOrdered: newOrdered });

    if (newOrdered.length === orderGame.numbers.length) {
      // Check if correctly sorted
      const expected = [...orderGame.numbers].sort((a, b) => (orderGame.isAscending ? a - b : b - a));
      const correct = JSON.stringify(newOrdered) === JSON.stringify(expected);
      setIsOrderComplete(correct);

      if (correct) {
        soundFx.playCorrectSound();
        soundFx.playApplause();
        onReward(15, 2);
      } else {
        soundFx.playWrongSound();
      }
    }
  };

  const speakNumber = (num: number) => {
    const text = lang === 'mr' ? toMarathiDigits(num) : String(num);
    soundFx.speak(text, lang);
  };

  // Place Value Breakdown
  const placeNumStr = String(searchNum);
  const units = parseInt(placeNumStr[placeNumStr.length - 1], 10) || 0;
  const tens = parseInt(placeNumStr[placeNumStr.length - 2], 10) || 0;
  const hundreds = placeNumStr.length >= 3 ? parseInt(placeNumStr[placeNumStr.length - 3], 10) : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-indigo-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center text-2xl shadow-md shadow-indigo-500/20">
            🔢
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.numbers}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? '१ ते १००० संख्या, मोठी/लहान संख्या व चढता-उतरता क्रम' : 'Numbers 1 to 1000, comparison & ordering'}
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 gap-1">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('explorer');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'explorer' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            १-१०००
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('comparison');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'comparison' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.greaterSmaller}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('ordering');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'ordering' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📶 {t.ascendingDescending}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('placevalue');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'placevalue' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🏛️ {t.placeValue}
          </button>
        </div>
      </div>

      {/* Mode 1: Numbers 1-1000 Explorer & Place Value Card */}
      {mode === 'explorer' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-indigo-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t.numbers1to1000}</h2>
              <p className="text-xs text-slate-500">{lang === 'mr' ? 'कोणतीही संख्या निवडा आणि तिचे अवयव पहा:' : 'Select any number to explore place values:'}</p>
            </div>

            {/* Slider / Number Picker */}
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max={grade === 2 ? 100 : 1000}
                value={searchNum}
                onChange={(e) => setSearchNum(Number(e.target.value))}
                className="w-36 sm:w-48 accent-indigo-500"
              />
              <span className="px-3 py-1 bg-indigo-100 text-indigo-900 font-black rounded-xl text-lg">
                {formatNum(searchNum, lang)}
              </span>
            </div>
          </div>

          {/* Number Big Display Card */}
          <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-800/80 rounded-3xl border border-indigo-200 dark:border-slate-700 text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="text-5xl sm:text-7xl font-black text-indigo-600 dark:text-indigo-400">
                {formatNum(searchNum, lang)}
              </span>
              <button
                onClick={() => speakNumber(searchNum)}
                className="p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl shadow-md transition-all hover:scale-105"
                title="Speak Number"
              >
                <Volume2 className="w-6 h-6" />
              </button>
            </div>

            {/* Place Value Breakdown Boxes */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto pt-4">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-indigo-200 dark:border-slate-700 text-center">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block">
                  शतक (Hundreds)
                </span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                  {formatNum(hundreds, lang)} ({formatNum(hundreds * 100, lang)})
                </span>
              </div>

              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-indigo-200 dark:border-slate-700 text-center">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block">
                  दशक (Tens)
                </span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                  {formatNum(tens, lang)} ({formatNum(tens * 10, lang)})
                </span>
              </div>

              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-indigo-200 dark:border-slate-700 text-center">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block">
                  एकक (Units)
                </span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                  {formatNum(units, lang)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Comparison (> < =) */}
      {mode === 'comparison' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="text-center py-2">
            <span className="text-2xl sm:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? compQ.questionMr : compQ.questionEn}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            {['>', '<', '='].map((sym) => {
              const isSel = selectedCompOpt === sym;
              let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-800 hover:bg-indigo-50';
              if (isSel) {
                btnStyle = isCompCorrect
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg'
                  : 'bg-rose-500 border-rose-600 text-white shadow-lg';
              }

              return (
                <button
                  key={sym}
                  disabled={selectedCompOpt !== null}
                  onClick={() => handleCompAnswer(sym)}
                  className={`py-6 px-4 text-4xl font-black rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 ${btnStyle}`}
                >
                  {sym}
                </button>
              );
            })}
          </div>

          {isCompCorrect !== null && (
            <div className="space-y-4 pt-2">
              <div
                className={`p-4 rounded-2xl text-center text-base font-bold flex items-center justify-center gap-2 ${
                  isCompCorrect
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {isCompCorrect ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <span>{t.correct} (+10 🪙 +1 ⭐)</span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-6 h-6 text-rose-600" />
                    <span>{t.incorrect} ({lang === 'mr' ? compQ.explanationMr : compQ.explanationEn})</span>
                  </>
                )}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => {
                    soundFx.playClickSound();
                    setCompQ(generateComparisonQuestion(grade));
                    setSelectedCompOpt(null);
                    setIsCompCorrect(null);
                  }}
                  className="px-8 py-3.5 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-base rounded-2xl shadow-lg transition-all flex items-center gap-2"
                >
                  <span>{t.nextQuestion}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 3: Ascending & Descending Order */}
      {mode === 'ordering' && orderGame && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
                {orderGame.isAscending ? (
                  <span className="text-emerald-600">📈 चढता क्रम (Ascending Order)</span>
                ) : (
                  <span className="text-rose-600">📉 उतरता क्रम (Descending Order)</span>
                )}
              </h2>
              <p className="text-xs text-slate-500">
                {orderGame.isAscending
                  ? lang === 'mr'
                    ? 'लहान संख्येकडून मोठ्या संख्येकडे क्रमाने दाबा:'
                    : 'Select numbers from smallest to largest:'
                  : lang === 'mr'
                  ? 'मोठ्या संख्येकडून लहान संख्येकडे क्रमाने दाबा:'
                  : 'Select numbers from largest to smallest:'}
              </p>
            </div>

            <button
              onClick={initOrderGame}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{lang === 'mr' ? 'नवीन संख्या' : 'New List'}</span>
            </button>
          </div>

          {/* User Picked Order Box */}
          <div className="p-4 bg-indigo-50/60 dark:bg-slate-800/60 rounded-2xl border border-indigo-200 dark:border-slate-700 min-h-[70px] flex items-center justify-center gap-3">
            {orderGame.userOrdered.length === 0 ? (
              <span className="text-sm font-bold text-slate-400">
                {lang === 'mr' ? 'येथे निवडून क्रम लावा...' : 'Click numbers below in order...'}
              </span>
            ) : (
              orderGame.userOrdered.map((n, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-indigo-500 text-white font-extrabold text-xl rounded-xl shadow-md animate-bounce"
                >
                  {formatNum(n, lang)}
                </span>
              ))
            )}
          </div>

          {/* Available Numbers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {orderGame.numbers.map((n, idx) => {
              const isUsed = orderGame.userOrdered.includes(n);
              return (
                <button
                  key={idx}
                  disabled={isUsed}
                  onClick={() => handlePickOrderNum(n)}
                  className={`py-4 px-4 text-2xl font-black rounded-2xl border-2 transition-all ${
                    isUsed
                      ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 text-slate-300 opacity-40'
                      : 'bg-white dark:bg-slate-800 border-indigo-300 text-indigo-900 dark:text-indigo-200 hover:bg-indigo-100 hover:scale-105'
                  }`}
                >
                  {formatNum(n, lang)}
                </button>
              );
            })}
          </div>

          {/* Result Banner */}
          {isOrderComplete !== null && (
            <div
              className={`p-4 rounded-2xl text-center text-base font-bold flex items-center justify-center gap-2 ${
                isOrderComplete
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              {isOrderComplete ? (
                <span>🎉 {lang === 'mr' ? 'शाब्बास! अगदी बरोबर क्रम लावला!' : 'Awesome! Perfect order!'} (+15 🪙)</span>
              ) : (
                <span>❌ {lang === 'mr' ? 'क्रम चुकला, पुन्हा प्रयत्न करा!' : 'Incorrect order! Try again.'}</span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mode 4: Place Value Quiz */}
      {mode === 'placevalue' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="text-center py-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? placeQ.questionMr : placeQ.questionEn}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {placeQ.options.map((opt, idx) => {
              const isSel = selectedPlaceOpt === opt;
              let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-800 hover:bg-indigo-50';
              if (isSel) {
                btnStyle = isPlaceCorrect
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg'
                  : 'bg-rose-500 border-rose-600 text-white shadow-lg';
              }

              return (
                <button
                  key={idx}
                  disabled={selectedPlaceOpt !== null}
                  onClick={() => handlePlaceAnswer(opt)}
                  className={`py-4 px-4 text-2xl font-black rounded-2xl border-2 transition-all hover:scale-105 ${btnStyle}`}
                >
                  {formatNum(opt, lang)}
                </button>
              );
            })}
          </div>

          {isPlaceCorrect !== null && (
            <div className="space-y-4 pt-2">
              <div
                className={`p-4 rounded-2xl text-center text-base font-bold flex items-center justify-center gap-2 ${
                  isPlaceCorrect
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {isPlaceCorrect ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <span>{t.correct} (+10 🪙 +1 ⭐)</span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-6 h-6 text-rose-600" />
                    <span>{t.incorrect} ({lang === 'mr' ? placeQ.explanationMr : placeQ.explanationEn})</span>
                  </>
                )}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => {
                    soundFx.playClickSound();
                    setPlaceQ(generatePlaceValueQuestion(grade));
                    setSelectedPlaceOpt(null);
                    setIsPlaceCorrect(null);
                  }}
                  className="px-8 py-3.5 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-base rounded-2xl shadow-lg transition-all flex items-center gap-2"
                >
                  <span>{t.nextQuestion}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
