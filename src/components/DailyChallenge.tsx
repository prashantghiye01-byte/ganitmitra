import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Grade, Language, Question } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateQuizQuestions } from '../utils/mathGenerators';
import { Sparkles, CheckCircle2, Volume2, ArrowRight, Trophy } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  dailyDoneDate: string;
  onCompleteChallenge: (coins: number, stars: number) => void;
}

export const DailyChallenge: React.FC<Props> = ({ grade, lang, dailyDoneDate, onCompleteChallenge }) => {
  const t = translations[lang];

  const today = new Date().toISOString().split('T')[0];
  const isAlreadyDone = dailyDoneDate === today;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(isAlreadyDone);

  useEffect(() => {
    if (!isAlreadyDone) {
      setQuestions(generateQuizQuestions(grade).slice(0, 5));
    }
  }, [grade, isAlreadyDone]);

  const handleSelectOption = (opt: string | number) => {
    if (selectedOpt !== null || isCompleted) return;
    setSelectedOpt(opt);
    const right = opt === questions[currentIdx].correctAnswer;
    setIsCorrect(right);

    if (right) {
      soundFx.playCorrectSound();
      setScore((prev) => prev + 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsCorrect(null);
    } else {
      // Complete Challenge
      setIsCompleted(true);
      soundFx.playApplause();
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      onCompleteChallenge(50, 2);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-yellow-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-yellow-500 text-white flex items-center justify-center text-2xl shadow-md shadow-yellow-500/20">
            🌟
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.dailyChallenge}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'रोजचे ५ प्रश्न सोडवून ५० नाणी 🪙 जिंका!' : 'Solve 5 daily questions to win 50 coins 🪙!'}
            </p>
          </div>
        </div>
      </div>

      {isCompleted ? (
        <div className="p-8 sm:p-12 text-center bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl border-2 border-yellow-300 dark:border-slate-800 shadow-xl space-y-4">
          <div className="text-6xl animate-bounce">🌟</div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100">
            {t.dailyChallengeCompleted}
          </h2>
          <p className="text-sm font-bold text-amber-700 dark:text-amber-300">
            {lang === 'mr'
              ? 'तुम्ही आजचे आव्हान पूर्ण केले आहे! उद्या पुन्हा नवीन आव्हानासाठी या!'
              : 'You have completed today’s challenge! Return tomorrow for new rewards!'}
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-white font-black text-lg rounded-2xl shadow-md">
            <span>+50 🪙</span>
            <span>+2 ⭐</span>
            <span>🔥 Streak +1</span>
          </div>
        </div>
      ) : (
        questions[currentIdx] && (
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-yellow-100 dark:border-slate-800 shadow-lg space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                {lang === 'mr' ? 'आव्हान प्रश्न' : 'Challenge'} {formatNum(currentIdx + 1, lang)} / ५
              </span>
              <button
                onClick={() => {
                  const text = lang === 'mr' ? questions[currentIdx].questionMr : questions[currentIdx].questionEn;
                  soundFx.speak(text, lang);
                }}
                className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-yellow-100 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 text-yellow-600" />
                <span>{t.audioReadout}</span>
              </button>
            </div>

            <div className="text-center py-4">
              <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
                {lang === 'mr' ? questions[currentIdx].questionMr : questions[currentIdx].questionEn}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {questions[currentIdx].options.map((opt, idx) => {
                const isSel = selectedOpt === opt;
                let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-800 hover:bg-yellow-50';
                if (isSel) {
                  btnStyle = isCorrect
                    ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg'
                    : 'bg-rose-500 border-rose-600 text-white shadow-lg';
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOpt !== null}
                    onClick={() => handleSelectOption(opt)}
                    className={`py-4 px-4 text-2xl font-black rounded-2xl border-2 transition-all hover:scale-105 ${btnStyle}`}
                  >
                    {formatNum(opt, lang)}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={handleNext}
                  className="px-8 py-3.5 bg-yellow-500 hover:bg-yellow-600 text-white font-black text-base rounded-2xl shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <span>{currentIdx + 1 === 5 ? t.claimReward : t.nextQuestion}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
};
