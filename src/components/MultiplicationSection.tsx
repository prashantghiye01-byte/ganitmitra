import React, { useState, useEffect } from 'react';
import { Grade, Language, Question } from '../types';
import { formatNum, translations, toMarathiDigits } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateMultiplicationQuestion, getRandomInt, shuffleArray } from '../utils/mathGenerators';
import { CheckCircle2, Volume2, HelpCircle, ArrowRight, RefreshCw } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const MultiplicationSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type Mode = 'quiz' | 'tables' | 'match';
  const [mode, setMode] = useState<Mode>('quiz');

  // Quiz mode state
  const [question, setQuestion] = useState<Question>(() => generateMultiplicationQuestion(grade));
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Table viewer state
  const [selectedTableNum, setSelectedTableNum] = useState<number>(2);

  // Match the Answer Game state
  interface MatchPair {
    id: string;
    expr: string;
    ans: number;
  }
  const [pairs, setPairs] = useState<MatchPair[]>([]);
  const [selectedExprId, setSelectedExprId] = useState<string | null>(null);
  const [selectedAnsVal, setSelectedAnsVal] = useState<number | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Init Match game
  const initMatchGame = () => {
    const list: MatchPair[] = [];
    const max = grade === 2 ? 10 : 20;
    for (let i = 0; i < 4; i++) {
      const a = getRandomInt(2, max);
      const b = getRandomInt(1, 10);
      list.push({
        id: `p_${i}_${Date.now()}`,
        expr: `${formatNum(a, lang)} × ${formatNum(b, lang)}`,
        ans: a * b,
      });
    }
    setPairs(list);
    setMatchedIds([]);
    setSelectedExprId(null);
    setSelectedAnsVal(null);
  };

  useEffect(() => {
    if (mode === 'match') {
      initMatchGame();
    } else if (mode === 'quiz') {
      setQuestion(generateMultiplicationQuestion(grade));
      setSelectedOpt(null);
      setIsCorrect(null);
    }
  }, [mode, grade]);

  const handleSelectQuizOpt = (opt: string | number) => {
    setSelectedOpt(opt);
    const correct = opt === question.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      soundFx.playCorrectSound();
      soundFx.playCoinSound();
      onReward(10, 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  const handleNextQuiz = () => {
    soundFx.playClickSound();
    setQuestion(generateMultiplicationQuestion(grade));
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  // Match game handlers
  const handleSelectExpr = (pair: MatchPair) => {
    soundFx.playClickSound();
    if (matchedIds.includes(pair.id)) return;
    setSelectedExprId(pair.id);

    if (selectedAnsVal !== null) {
      if (pair.ans === selectedAnsVal) {
        soundFx.playCorrectSound();
        setMatchedIds((prev) => [...prev, pair.id]);
        onReward(5, 1);
        if (matchedIds.length + 1 === pairs.length) {
          soundFx.playApplause();
        }
      } else {
        soundFx.playWrongSound();
      }
      setSelectedExprId(null);
      setSelectedAnsVal(null);
    }
  };

  const handleSelectAns = (ansVal: number) => {
    soundFx.playClickSound();
    setSelectedAnsVal(ansVal);

    if (selectedExprId !== null) {
      const matchPair = pairs.find((p) => p.id === selectedExprId);
      if (matchPair && matchPair.ans === ansVal) {
        soundFx.playCorrectSound();
        setMatchedIds((prev) => [...prev, matchPair.id]);
        onReward(5, 1);
        if (matchedIds.length + 1 === pairs.length) {
          soundFx.playApplause();
        }
      } else {
        soundFx.playWrongSound();
      }
      setSelectedExprId(null);
      setSelectedAnsVal(null);
    }
  };

  const speakTableLine = (table: number, row: number) => {
    const lineText =
      lang === 'mr'
        ? `${toMarathiDigits(table)} गुणिले ${toMarathiDigits(row)} बरोबर ${toMarathiDigits(table * row)}`
        : `${table} times ${row} equals ${table * row}`;
    soundFx.speak(lineText, lang);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-purple-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-500 text-white flex items-center justify-center text-2xl shadow-md shadow-purple-500/20">
            ✖️
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.multiplication}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'पाढे, गुणाकार क्विझ व जोड्या जुळवा' : 'Tables 2 to 20, quiz and match the answer'}
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('quiz');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'quiz' ? 'bg-purple-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.multiplicationQuiz}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('match');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'match' ? 'bg-purple-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🎯 {t.matchAnswer}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('tables');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'tables' ? 'bg-purple-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📚 {t.tables2to20}
          </button>
        </div>
      </div>

      {/* Mode 1: Quiz Mode */}
      {mode === 'quiz' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-purple-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 rounded-full">
              {t.multiplicationQuiz}
            </span>
            <button
              onClick={() => {
                const text = lang === 'mr' ? question.questionMr : question.questionEn;
                soundFx.speak(text, lang);
              }}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 text-slate-700 dark:text-slate-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4 text-purple-600" />
              <span>{t.audioReadout}</span>
            </button>
          </div>

          <div className="text-center py-4">
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? question.questionMr : question.questionEn}
            </span>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {question.options.map((opt, idx) => {
              const isSel = selectedOpt === opt;
              let btnStyle =
                'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-purple-50 hover:border-purple-300';
              if (isSel) {
                btnStyle = isCorrect
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                  : 'bg-rose-500 border-rose-600 text-white shadow-lg shadow-rose-500/30';
              }

              return (
                <button
                  key={idx}
                  disabled={selectedOpt !== null}
                  onClick={() => handleSelectQuizOpt(opt)}
                  className={`py-4 px-4 text-2xl sm:text-3xl font-black rounded-2xl border-2 transition-all transform hover:scale-105 active:scale-95 ${btnStyle}`}
                >
                  {formatNum(opt, lang)}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next */}
          {isCorrect !== null && (
            <div className="space-y-4 pt-2">
              <div
                className={`p-4 rounded-2xl text-center text-base font-bold flex items-center justify-center gap-2 ${
                  isCorrect
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <span>{t.correct} (+10 🪙 +1 ⭐)</span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-6 h-6 text-rose-600" />
                    <span>{t.incorrect} ({lang === 'mr' ? question.explanationMr : question.explanationEn})</span>
                  </>
                )}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleNextQuiz}
                  className="px-8 py-3.5 bg-purple-500 hover:bg-purple-600 text-white font-black text-base rounded-2xl shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2"
                >
                  <span>{t.nextQuestion}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Match the Answer Game */}
      {mode === 'match' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-purple-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t.matchAnswer}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'mr' ? 'डावीकडील प्रश्न निवडून उजवीकडील बरोबर उत्तराला क्लिक करा:' : 'Select expression on left, then select correct answer on right:'}
              </p>
            </div>
            <button
              onClick={initMatchGame}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 text-purple-700 dark:text-purple-300 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{lang === 'mr' ? 'नवीन खेळ' : 'New Pairs'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            {/* Left Column: Expressions */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block text-center">
                {lang === 'mr' ? 'प्रश्न (Question)' : 'Expressions'}
              </span>
              {pairs.map((p) => {
                const isMatched = matchedIds.includes(p.id);
                const isSel = selectedExprId === p.id;
                return (
                  <button
                    key={p.id}
                    disabled={isMatched}
                    onClick={() => handleSelectExpr(p)}
                    className={`w-full py-3.5 px-4 rounded-2xl font-black text-lg border-2 transition-all ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-800 line-through opacity-60'
                        : isSel
                        ? 'bg-purple-500 border-purple-600 text-white shadow-md'
                        : 'bg-purple-50 dark:bg-slate-800 border-purple-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-purple-400'
                    }`}
                  >
                    {p.expr}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Answers (Shuffled) */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block text-center">
                {lang === 'mr' ? 'उत्तराचे पर्याय' : 'Answers'}
              </span>
              {(shuffleArray(pairs.map((p) => p.ans)) as number[]).map((ansVal, i) => {
                const isMatched = pairs.some((p) => p.ans === ansVal && matchedIds.includes(p.id));
                const isSel = selectedAnsVal === ansVal;
                return (
                  <button
                    key={i}
                    disabled={isMatched}
                    onClick={() => handleSelectAns(ansVal)}
                    className={`w-full py-3.5 px-4 rounded-2xl font-black text-lg border-2 transition-all ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-800 line-through opacity-60'
                        : isSel
                        ? 'bg-purple-500 border-purple-600 text-white shadow-md'
                        : 'bg-amber-50 dark:bg-slate-800 border-amber-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-amber-400'
                    }`}
                  >
                    {formatNum(ansVal, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Success Banner */}
          {matchedIds.length === pairs.length && pairs.length > 0 && (
            <div className="p-4 bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 rounded-2xl text-center font-bold">
              🎉 {lang === 'mr' ? 'शाब्बास! सर्व जोड्या बरोबर जुळवल्या!' : 'Awesome! Matched all pairs correctly!'}
            </div>
          )}
        </div>
      )}

      {/* Mode 3: Tables Explorer 2 to 20 */}
      {mode === 'tables' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-purple-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t.tables2to20}</h2>
            <span className="text-xs text-purple-600 font-bold">{t.listenAndLearn}</span>
          </div>

          {/* Number Selector Grid (2 to 20) */}
          <div className="flex flex-wrap gap-2 justify-center">
            {Array.from({ length: 19 }, (_, i) => i + 2).map((num) => (
              <button
                key={num}
                onClick={() => {
                  soundFx.playClickSound();
                  setSelectedTableNum(num);
                }}
                className={`w-10 h-10 rounded-xl font-extrabold text-sm border-2 transition-all ${
                  selectedTableNum === num
                    ? 'bg-purple-500 border-purple-600 text-white shadow-md scale-105'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-purple-100'
                }`}
              >
                {formatNum(num, lang)}
              </button>
            ))}
          </div>

          {/* Table Card Display */}
          <div className="p-6 bg-purple-50/50 dark:bg-slate-800/50 rounded-2xl border border-purple-200 dark:border-slate-700 max-w-md mx-auto space-y-3">
            <div className="text-center pb-2 border-b border-purple-200 dark:border-slate-700">
              <h3 className="text-2xl font-black text-purple-700 dark:text-purple-300">
                {formatNum(selectedTableNum, lang)} {lang === 'mr' ? 'चा पाढा' : 'Table'}
              </h3>
              <p className="text-xs text-slate-500">{lang === 'mr' ? 'ओळीवर क्लिक करून आवाज ऐका:' : 'Click row to listen:'}</p>
            </div>

            <div className="space-y-1.5 font-mono text-center">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((row) => (
                <button
                  key={row}
                  onClick={() => speakTableLine(selectedTableNum, row)}
                  className="w-full py-2 px-3 bg-white dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-slate-700 rounded-xl border border-purple-100 dark:border-slate-700 flex items-center justify-between text-base font-bold text-slate-800 dark:text-slate-100 transition-colors"
                >
                  <span>
                    {formatNum(selectedTableNum, lang)} × {formatNum(row, lang)}
                  </span>
                  <span className="text-purple-600 dark:text-purple-400 font-black">
                    = {formatNum(selectedTableNum * row, lang)}
                  </span>
                  <Volume2 className="w-4 h-4 text-purple-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
