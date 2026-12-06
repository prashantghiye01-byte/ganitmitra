import React, { useState, useEffect } from 'react';
import { Grade, Language, Question } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateSubtractionQuestion } from '../utils/mathGenerators';
import { CheckCircle2, Volume2, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const SubtractionSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type SubMode = 'simple' | 'borrowing' | 'visual';
  const [subMode, setSubMode] = useState<SubMode>('simple');

  const [question, setQuestion] = useState<Question>(() => generateSubtractionQuestion(grade, false, false));
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    if (subMode === 'borrowing') {
      setQuestion(generateSubtractionQuestion(grade, true, false));
    } else if (subMode === 'visual') {
      setQuestion(generateSubtractionQuestion(grade, false, true));
    } else {
      setQuestion(generateSubtractionQuestion(grade, false, false));
    }
    setSelectedOpt(null);
    setIsCorrect(null);
  }, [subMode, grade]);

  const handleSelectOption = (opt: string | number) => {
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

  const handleNext = () => {
    soundFx.playClickSound();
    if (subMode === 'borrowing') {
      setQuestion(generateSubtractionQuestion(grade, true, false));
    } else if (subMode === 'visual') {
      setQuestion(generateSubtractionQuestion(grade, false, true));
    } else {
      setQuestion(generateSubtractionQuestion(grade, false, false));
    }
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const speakQuestion = () => {
    const text = lang === 'mr' ? question.questionMr : question.questionEn;
    soundFx.speak(text, lang);
  };

  // Place Value Breakdown for Borrowing Subtraction
  const tens1 = Math.floor((question.num1 || 0) / 10);
  const units1 = (question.num1 || 0) % 10;
  const tens2 = Math.floor((question.num2 || 0) / 10);
  const units2 = (question.num2 || 0) % 10;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-rose-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-2xl shadow-md shadow-rose-500/20">
            ➖
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.subtraction}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'साधी व उधारीसह/हातच्याची वजाबाकी' : 'Simple & borrowing subtraction practice'}
            </p>
          </div>
        </div>

        {/* Submode Switcher Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setSubMode('simple');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              subMode === 'simple' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.simpleSubtraction}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setSubMode('borrowing');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              subMode === 'borrowing' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            💡 {t.borrowingSubtraction}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setSubMode('visual');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              subMode === 'visual' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🎈 {t.visualMath}
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-rose-100 dark:border-slate-800 shadow-lg space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded-full">
            {subMode === 'borrowing'
              ? 'उधारीसह वजाबाकी (Borrowing)'
              : subMode === 'visual'
              ? 'फुगे मोजा व वजा करा'
              : 'वजाबाकी करा'}
          </span>
          <button
            onClick={speakQuestion}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 text-slate-700 dark:text-slate-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
          >
            <Volume2 className="w-4 h-4 text-rose-600" />
            <span>{t.audioReadout}</span>
          </button>
        </div>

        {/* Visual Balloons with Crossed-out subtracted count */}
        {subMode === 'visual' && (
          <div className="p-4 bg-rose-50/50 dark:bg-slate-800/50 rounded-2xl border border-rose-200/60 dark:border-slate-700 text-center space-y-3">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
              {lang === 'mr'
                ? `एकूण ${formatNum(question.visualCount1 || 0, lang)} फुगे होते, त्यातील ${formatNum(
                    question.visualCount2 || 0,
                    lang
                  )} फुगे फुटले ❌:`
                : `Out of ${question.visualCount1} balloons, ${question.visualCount2} popped ❌:`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-md mx-auto">
              {Array.from({ length: question.visualCount1 || 0 }).map((_, i) => {
                const isPopped = i >= (question.visualCount1 || 0) - (question.visualCount2 || 0);
                return (
                  <span
                    key={i}
                    className={`text-3xl transition-all ${
                      isPopped ? 'opacity-30 line-through grayscale scale-90' : 'animate-bounce'
                    }`}
                  >
                    🎈
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Borrowing Help Box */}
        {subMode === 'borrowing' && (
          <div className="max-w-xs mx-auto p-4 bg-amber-50/80 dark:bg-slate-800/80 rounded-2xl border border-amber-300 dark:border-amber-800 space-y-2 text-center text-xs">
            <span className="font-extrabold text-amber-900 dark:text-amber-300">
              💡 {lang === 'mr' ? 'उधारीसह टीप (Hint):' : 'Borrowing Hint:'}
            </span>
            <p className="text-slate-700 dark:text-slate-300">
              {lang === 'mr'
                ? `एकक स्थानात ${formatNum(units1, lang)} मधून ${formatNum(
                    units2,
                    lang
                  )} वजा होत नाहीत. म्हणून दशकाकडून १ दशक उधारी घ्या! (${formatNum(
                    tens1,
                    lang
                  )} दशक → ${formatNum(tens1 - 1, lang)} दशक, आणि ${formatNum(
                    units1,
                    lang
                  )} एकक → ${formatNum(units1 + 10, lang)} एकक).`
                : `Units place: ${units1} < ${units2}. Borrow 1 ten from tens place!`}
            </p>
          </div>
        )}

        {/* Expression Display */}
        <div className="text-center py-2">
          <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
            {lang === 'mr' ? question.questionMr : question.questionEn}
          </span>
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
          {question.options.map((opt, idx) => {
            const isSel = selectedOpt === opt;
            let btnStyle =
              'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-rose-50 hover:border-rose-300';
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
                className="px-8 py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-black text-base rounded-2xl shadow-lg shadow-rose-500/25 transition-all flex items-center gap-2"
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
