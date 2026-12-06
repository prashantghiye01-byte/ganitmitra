import React, { useState, useEffect } from 'react';
import { Grade, Language, Question } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateDivisionQuestion, getRandomInt } from '../utils/mathGenerators';
import { CheckCircle2, Volume2, HelpCircle, ArrowRight } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const DivisionSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type DivMode = 'simple' | 'visual' | 'blanks';
  const [divMode, setDivMode] = useState<DivMode>('simple');

  const [question, setQuestion] = useState<Question>(() => generateDivisionQuestion(grade));
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Fill in the blank state e.g. 20 ÷ [ ? ] = 5
  interface BlankQ {
    dividend: number;
    divisor: number;
    quotient: number;
    missing: 'divisor' | 'quotient';
    options: number[];
  }
  const [blankQ, setBlankQ] = useState<BlankQ | null>(null);

  const generateBlankQ = (): BlankQ => {
    const divisor = getRandomInt(2, grade === 2 ? 5 : 8);
    const quotient = getRandomInt(2, 8);
    const dividend = divisor * quotient;
    const missing = Math.random() > 0.5 ? 'divisor' : 'quotient';
    const ans = missing === 'divisor' ? divisor : quotient;

    const w1 = ans + getRandomInt(1, 2);
    const w2 = Math.max(1, ans - 1);
    const w3 = ans + 4;
    const opts = Array.from(new Set([ans, w1, w2, w3])).slice(0, 4);
    while (opts.length < 4) {
      opts.push(ans + opts.length + 1);
    }
    return { dividend, divisor, quotient, missing, options: opts };
  };

  useEffect(() => {
    if (divMode === 'blanks') {
      setBlankQ(generateBlankQ());
    } else {
      setQuestion(generateDivisionQuestion(grade));
    }
    setSelectedOpt(null);
    setIsCorrect(null);
  }, [divMode, grade]);

  const handleSelectOption = (opt: string | number) => {
    setSelectedOpt(opt);
    let correct = false;

    if (divMode === 'blanks' && blankQ) {
      const targetAns = blankQ.missing === 'divisor' ? blankQ.divisor : blankQ.quotient;
      correct = Number(opt) === targetAns;
    } else {
      correct = Number(opt) === question.correctAnswer;
    }

    setIsCorrect(correct);

    if (correct) {
      soundFx.playCorrectSound();
      soundFx.playCoinSound();
      onReward(10, 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  const handleNext = () => {
    soundFx.playClickSound();
    if (divMode === 'blanks') {
      setBlankQ(generateBlankQ());
    } else {
      setQuestion(generateDivisionQuestion(grade));
    }
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const speakQuestion = () => {
    const text = lang === 'mr' ? question.questionMr : question.questionEn;
    soundFx.speak(text, lang);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-blue-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center text-2xl shadow-md shadow-blue-500/20">
            ➗
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.division}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'सोपे भागाकार, समान वाटणी व रिकामी जागा भरा' : 'Simple division, group sharing & fill blanks'}
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setDivMode('simple');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              divMode === 'simple' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.simpleDivision}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setDivMode('visual');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              divMode === 'visual' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🎁 {t.visualDivision}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setDivMode('blanks');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              divMode === 'blanks' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            ❓ {t.fillInBlanks}
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-blue-100 dark:border-slate-800 shadow-lg space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 rounded-full">
            {divMode === 'visual'
              ? 'समान वाटणी (Visual Sharing)'
              : divMode === 'blanks'
              ? 'योग्य संख्या शोधा'
              : 'सोपे भागाकार'}
          </span>
          <button
            onClick={speakQuestion}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-slate-700 dark:text-slate-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
          >
            <Volume2 className="w-4 h-4 text-blue-600" />
            <span>{t.audioReadout}</span>
          </button>
        </div>

        {/* Visual Equal Group Sharing */}
        {divMode === 'visual' && (
          <div className="p-4 bg-blue-50/50 dark:bg-slate-800/50 rounded-2xl border border-blue-200/60 dark:border-slate-700 text-center space-y-3">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {lang === 'mr'
                ? `एकूण ${formatNum(question.num1 || 0, lang)} वस्तू ${formatNum(
                    question.num2 || 0,
                    lang
                  )} मित्रांमध्ये समान वाटल्यास प्रत्येकाला किती मिळतील?`
                : `Sharing ${question.num1} items equally among ${question.num2} friends. How many each?`}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 py-2">
              {Array.from({ length: question.num2 || 0 }).map((_, groupId) => (
                <div
                  key={groupId}
                  className="p-3 bg-white dark:bg-slate-800 rounded-2xl border-2 border-dashed border-blue-300 dark:border-slate-600 text-center"
                >
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-1">
                    🧑 {lang === 'mr' ? 'मित्र' : 'Friend'} {formatNum(groupId + 1, lang)}
                  </span>
                  <div className="flex items-center justify-center gap-1">
                    {selectedOpt !== null && (
                      Array.from({ length: Number(question.correctAnswer) || 0 }).map((_, itemIdx) => (
                        <span key={itemIdx} className="text-2xl animate-bounce">
                          🎁
                        </span>
                      ))
                    )}
                    {selectedOpt === null && <span className="text-xl opacity-40">❓</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expression Display */}
        <div className="text-center py-2">
          {divMode === 'blanks' && blankQ ? (
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {formatNum(blankQ.dividend, lang)} ÷{' '}
              <span className="text-blue-600 underline px-2">
                {selectedOpt !== null ? formatNum(selectedOpt, lang) : '?'}
              </span>{' '}
              = {formatNum(blankQ.quotient, lang)}
            </span>
          ) : (
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? question.questionMr : question.questionEn}
            </span>
          )}
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
          {(divMode === 'blanks' && blankQ ? blankQ.options : question.options).map((opt, idx) => {
            const isSel = selectedOpt === opt;
            let btnStyle =
              'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-blue-50 hover:border-blue-300';
            if (isSel) {
              btnStyle = isCorrect
                ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                : 'bg-rose-500 border-rose-600 text-white shadow-lg shadow-rose-500/30';
            }

            return (
              <button
                key={idx}
                disabled={selectedOpt !== null}
                onClick={() => handleSelectOption(opt)}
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
                onClick={handleNext}
                className="px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-black text-base rounded-2xl shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
              >
                <span>{t.nextQuestion}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
