import React, { useState, useEffect } from 'react';
import { Grade, Language, Question } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateAdditionQuestion } from '../utils/mathGenerators';
import { CheckCircle2, Volume2, Timer, RotateCcw, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const AdditionSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type Mode = 'standard' | 'visual' | 'timed';
  const [mode, setMode] = useState<Mode>('standard');

  // Question state
  const [question, setQuestion] = useState<Question>(() => generateAdditionQuestion(grade, false));
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Timed mode state
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [timedScore, setTimedScore] = useState<number>(0);
  const [isTimedActive, setIsTimedActive] = useState<boolean>(false);

  // Reload question when mode changes
  useEffect(() => {
    if (mode === 'visual') {
      setQuestion(generateAdditionQuestion(grade, true));
    } else {
      setQuestion(generateAdditionQuestion(grade, false));
    }
    setSelectedOpt(null);
    setIsCorrect(null);
  }, [mode, grade]);

  // Timer countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (mode === 'timed' && isTimedActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimedActive) {
      setIsTimedActive(false);
      soundFx.playApplause();
    }
    return () => clearInterval(timer);
  }, [mode, isTimedActive, timeLeft]);

  const handleStartTimed = () => {
    setTimeLeft(60);
    setTimedScore(0);
    setIsTimedActive(true);
    setQuestion(generateAdditionQuestion(grade, false));
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const handleSelectOption = (opt: string | number) => {
    setSelectedOpt(opt);
    const correct = opt === question.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      soundFx.playCorrectSound();
      soundFx.playCoinSound();
      if (mode === 'timed' && isTimedActive) {
        setTimedScore((prev) => prev + 1);
        onReward(5, 1);
        setTimeout(() => {
          setQuestion(generateAdditionQuestion(grade, false));
          setSelectedOpt(null);
          setIsCorrect(null);
        }, 500);
      } else {
        onReward(10, 1);
      }
    } else {
      soundFx.playWrongSound();
    }
  };

  const handleNext = () => {
    soundFx.playClickSound();
    setQuestion(generateAdditionQuestion(grade, mode === 'visual'));
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const speakQuestion = () => {
    const text = lang === 'mr' ? question.questionMr : question.questionEn;
    soundFx.speak(text, lang);
  };

  // Helper for place value (Tens / Units)
  const num1Tens = Math.floor((question.num1 || 0) / 10);
  const num1Units = (question.num1 || 0) % 10;
  const num2Tens = Math.floor((question.num2 || 0) / 10);
  const num2Units = (question.num2 || 0) % 10;
  const showPlaceValue = (question.num1 || 0) >= 10 || (question.num2 || 0) >= 10;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-emerald-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-md shadow-emerald-500/20">
            ➕
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.addition}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? '1 अंकी व 2 अंकी बेरीज शिकणे व सराव' : 'Learn and practice 1 & 2 digit addition'}
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('standard');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'standard' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.oneDigitTwoDigit}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('visual');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'visual' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🍎 {t.visualMath}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('timed');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'timed' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            ⏱️ {t.timedPractice}
          </button>
        </div>
      </div>

      {/* Mode 3: Timed Challenge Start Bar */}
      {mode === 'timed' && !isTimedActive && timeLeft === 60 && (
        <div className="p-8 text-center bg-emerald-50 dark:bg-slate-900 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 space-y-4">
          <div className="text-4xl">⏱️</div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">{t.timedPractice}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            {lang === 'mr'
              ? '६० सेकंदात जितके जास्त बेरीजचे प्रश्न बरोबर सोडवाल तितकी जास्त नाणी मिळतील!'
              : 'Answer as many addition questions correctly as you can in 60 seconds to win coins!'}
          </p>
          <button
            onClick={handleStartTimed}
            className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg rounded-2xl shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95"
          >
            {lang === 'mr' ? 'सुरू करा (Start Timer)' : 'Start Challenge'}
          </button>
        </div>
      )}

      {/* Timed Status Header */}
      {mode === 'timed' && (isTimedActive || timeLeft === 0) && (
        <div className="flex items-center justify-between bg-emerald-500 text-white p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Timer className="w-6 h-6 animate-spin" />
            <span>
              {t.time}: {formatNum(timeLeft, lang)} {t.seconds}
            </span>
          </div>
          <div className="flex items-center gap-2 font-black text-lg bg-white/20 px-3 py-1 rounded-xl">
            <span>
              {t.score}: {formatNum(timedScore, lang)}
            </span>
          </div>
        </div>
      )}

      {/* Main Question Card (Visible if not waiting to start timed mode) */}
      {(mode !== 'timed' || isTimedActive) && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-emerald-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-full">
              {mode === 'visual' ? 'चित्र मोजा व जोडा' : 'बेरीज सोडवा'}
            </span>
            <button
              onClick={speakQuestion}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 text-slate-700 dark:text-slate-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4 text-emerald-600" />
              <span>{t.audioReadout}</span>
            </button>
          </div>

          {/* Visual Counting Objects (Mode = visual) */}
          {mode === 'visual' && (
            <div className="p-4 bg-emerald-50/50 dark:bg-slate-800/50 rounded-2xl border border-emerald-200/60 dark:border-slate-700 space-y-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-emerald-200 flex flex-wrap gap-1 max-w-[200px] justify-center">
                  {Array.from({ length: question.visualCount1 || 0 }).map((_, i) => (
                    <span key={`a_${i}`} className="text-2xl sm:text-3xl animate-bounce">
                      🍎
                    </span>
                  ))}
                  <div className="w-full text-xs font-bold text-slate-500 mt-1">
                    ({formatNum(question.visualCount1 || 0, lang)} {lang === 'mr' ? 'सफरचंद' : 'Apples'})
                  </div>
                </div>

                <span className="text-3xl font-black text-emerald-600">+</span>

                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-emerald-200 flex flex-wrap gap-1 max-w-[200px] justify-center">
                  {Array.from({ length: question.visualCount2 || 0 }).map((_, i) => (
                    <span key={`b_${i}`} className="text-2xl sm:text-3xl animate-bounce">
                      🍎
                    </span>
                  ))}
                  <div className="w-full text-xs font-bold text-slate-500 mt-1">
                    ({formatNum(question.visualCount2 || 0, lang)} {lang === 'mr' ? 'सफरचंद' : 'Apples'})
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Place Value Column Display for 2-digit Addition */}
          {showPlaceValue && mode === 'standard' && (
            <div className="max-w-xs mx-auto p-4 bg-amber-50/50 dark:bg-slate-800/50 rounded-2xl border border-amber-200 dark:border-slate-700 font-mono text-center">
              <div className="grid grid-cols-2 text-xs font-extrabold text-amber-800 dark:text-amber-300 border-b pb-1 mb-2">
                <span>दशक (Tens)</span>
                <span>एकक (Units)</span>
              </div>
              <div className="grid grid-cols-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
                <span>{formatNum(num1Tens, lang)}</span>
                <span>{formatNum(num1Units, lang)}</span>
              </div>
              <div className="grid grid-cols-2 text-2xl font-bold text-slate-800 dark:text-slate-100 border-b border-slate-300 pb-1">
                <span className="text-emerald-600 font-extrabold">+ {formatNum(num2Tens, lang)}</span>
                <span>{formatNum(num2Units, lang)}</span>
              </div>
              <div className="mt-2 text-xl font-black text-emerald-600">
                {selectedOpt !== null ? formatNum(selectedOpt, lang) : '?'}
              </div>
            </div>
          )}

          {/* Main Expression Text */}
          <div className="text-center py-2">
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? question.questionMr : question.questionEn}
            </span>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {question.options.map((opt, idx) => {
              const isSel = selectedOpt === opt;
              let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-50 hover:border-emerald-300';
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

          {/* Feedback & Next Button */}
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

              {mode !== 'timed' && (
                <div className="flex justify-center">
                  <button
                    onClick={handleNext}
                    className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
                  >
                    <span>{t.nextQuestion}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Timed Mode Completion Screen */}
      {mode === 'timed' && timeLeft === 0 && (
        <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border-2 border-emerald-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="text-5xl">🎉</div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">{t.congratulations}</h2>
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {lang === 'mr'
              ? `तुम्ही ६० सेकंदात ${formatNum(timedScore, lang)} उत्तरे बरोबर दिली!`
              : `You answered ${timedScore} questions correctly in 60 seconds!`}
          </p>
          <button
            onClick={handleStartTimed}
            className="px-6 py-3 bg-emerald-500 text-white font-black rounded-2xl shadow-md hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>{lang === 'mr' ? 'पुन्हा खेळायचे?' : 'Play Again'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
