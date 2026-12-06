import React, { useState } from 'react';
import { Language, NavTab, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateAdditionQuestion } from '../utils/mathGenerators';
import {
  Flame,
  Award,
  Sparkles,
  CheckCircle2,
  Volume2,
  ArrowRight,
  Plus,
  Minus,
  X,
  Divide,
  BookOpen,
  HelpCircle,
  Trophy,
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
  onSelectTab: (tab: NavTab) => void;
  onUpdateScore: (addedCoins: number, addedStars: number) => void;
}

export const Dashboard: React.FC<Props> = ({ profile, lang, onSelectTab, onUpdateScore }) => {
  const t = translations[lang];

  // Question of the Day state
  const [dailyQ] = useState(() => generateAdditionQuestion(profile.grade, true));
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswerDailyQ = (opt: string | number) => {
    setSelectedOpt(opt);
    if (opt === dailyQ.correctAnswer) {
      setIsCorrect(true);
      soundFx.playCorrectSound();
      soundFx.playApplause();
      onUpdateScore(10, 1);
    } else {
      setIsCorrect(false);
      soundFx.playWrongSound();
    }
  };

  const speakQuestion = () => {
    const text = lang === 'mr' ? dailyQ.questionMr : dailyQ.questionEn;
    soundFx.speak(text, lang);
  };

  const totalCompletedLessons = (Object.values(profile.completedLessons) as number[]).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-6 sm:p-8 text-white shadow-xl shadow-orange-500/15">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-100">
              <span>👋</span>
              <span>{lang === 'mr' ? 'नमस्ते विद्यार्थी!' : 'Welcome Student!'}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {profile.avatar} {profile.name}
            </h1>
            <p className="text-amber-100 font-medium text-sm sm:text-base max-w-lg">
              {lang === 'mr'
                ? `आज गणिताचा नवीन सराव करून नवीन तारे ⭐ व नाणी 🪙 मिळवा!`
                : `Practice math today to earn new stars ⭐ and coins 🪙!`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundFx.playClickSound();
                onSelectTab('daily_challenge');
              }}
              className="px-5 py-3 rounded-2xl bg-white text-orange-600 font-black text-sm hover:bg-amber-50 shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span>{t.dailyChallenge}</span>
            </button>
          </div>
        </div>

        {/* Abstract Background Circles */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="absolute right-40 -top-10 w-32 h-32 rounded-full bg-yellow-300/20 blur-lg pointer-events-none" />
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Stat 1: Today's Practice */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-200/60 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 font-bold text-xl">
            📚
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.todayPractice}</p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100">
              {formatNum(profile.todayQuestionsCount, lang)} / {formatNum(profile.dailyGoal, lang)}
            </p>
          </div>
        </div>

        {/* Stat 2: Today's Score */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-200/60 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-xl">
            🏆
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.todayScore}</p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100">
              {formatNum(profile.todayScore, lang)}
            </p>
          </div>
        </div>

        {/* Stat 3: Completed Lessons */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-200/60 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-xl">
            ✅
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.completedLessons}</p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100">
              {formatNum(totalCompletedLessons, lang)}
            </p>
          </div>
        </div>

        {/* Stat 4: Daily Streak */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-200/60 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-xl">
            🔥
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.streak}</p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100">
              {formatNum(profile.dailyStreak, lang)} {lang === 'mr' ? 'दिवस' : 'Days'}
            </p>
          </div>
        </div>
      </div>

      {/* Question of the Day Widget */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800/80 p-5 sm:p-6 rounded-3xl border-2 border-amber-300/80 dark:border-amber-800/50 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-500 text-white rounded-xl text-lg">💡</span>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                {t.randomQuestion}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'mr' ? 'उत्तरात बरोबर पर्याय निवडा:' : 'Choose the correct answer:'}
              </p>
            </div>
          </div>

          <button
            onClick={speakQuestion}
            className="p-2.5 bg-amber-200/80 dark:bg-slate-700 hover:bg-amber-300 text-amber-900 dark:text-amber-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
          >
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">{t.audioReadout}</span>
          </button>
        </div>

        {/* Visual Apples / Objects if available */}
        {dailyQ.visualType === 'apples' && (
          <div className="my-3 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-amber-200/60 dark:border-slate-700 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: dailyQ.visualCount1 || 0 }).map((_, i) => (
                <span key={`a_${i}`} className="text-2xl sm:text-3xl animate-bounce">
                  🍎
                </span>
              ))}
            </div>
            <span className="text-2xl font-black text-amber-600">+</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: dailyQ.visualCount2 || 0 }).map((_, i) => (
                <span key={`b_${i}`} className="text-2xl sm:text-3xl animate-bounce">
                  🍎
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-center my-4">
          <span className="text-2xl sm:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-wider">
            {lang === 'mr' ? dailyQ.questionMr : dailyQ.questionEn}
          </span>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl mx-auto">
          {dailyQ.options.map((opt, idx) => {
            const isSel = selectedOpt === opt;
            let btnStyle = 'bg-white dark:bg-slate-800 border-amber-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-amber-100/60';
            if (isSel) {
              btnStyle = isCorrect
                ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                : 'bg-rose-500 border-rose-600 text-white shadow-lg shadow-rose-500/30';
            }

            return (
              <button
                key={idx}
                disabled={selectedOpt !== null}
                onClick={() => handleAnswerDailyQ(opt)}
                className={`py-3 px-4 text-xl sm:text-2xl font-black rounded-2xl border-2 transition-all transform hover:scale-105 active:scale-95 ${btnStyle}`}
              >
                {formatNum(opt, lang)}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {isCorrect !== null && (
          <div
            className={`mt-4 p-3 rounded-2xl text-center text-sm font-bold flex items-center justify-center gap-2 ${
              isCorrect ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{t.correct} (+10 🪙 +1 ⭐)</span>
              </>
            ) : (
              <>
                <HelpCircle className="w-5 h-5 text-rose-600" />
                <span>{t.incorrect} ({lang === 'mr' ? dailyQ.explanationMr : dailyQ.explanationEn})</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Main Topic Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
            {lang === 'mr' ? 'गणिताचे विषय (Topics)' : 'Math Topics'}
          </h2>
          <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
            {profile.grade === 2 ? t.grade2 : t.grade3}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Module 1: Addition */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('addition');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-slate-800 hover:border-emerald-400 transition-all hover:shadow-xl hover:shadow-emerald-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-md shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                  ➕
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full">
                  {t.addition}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {t.oneDigitTwoDigit}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.visualMath} • {t.timedPractice}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 2: Subtraction */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('subtraction');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-rose-100 dark:border-slate-800 hover:border-rose-400 transition-all hover:shadow-xl hover:shadow-rose-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-2xl shadow-md shadow-rose-500/20 group-hover:scale-110 transition-transform">
                  ➖
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 rounded-full">
                  {t.subtraction}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {t.simpleSubtraction}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.borrowingSubtraction}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 3: Multiplication */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('multiplication');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-purple-100 dark:border-slate-800 hover:border-purple-400 transition-all hover:shadow-xl hover:shadow-purple-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-500 text-white flex items-center justify-center text-2xl shadow-md shadow-purple-500/20 group-hover:scale-110 transition-transform">
                  ✖️
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 rounded-full">
                  {t.multiplication}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {t.tables2to20}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.multiplicationQuiz} • {t.matchAnswer}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-purple-600 dark:text-purple-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 4: Division */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('division');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-blue-100 dark:border-slate-800 hover:border-blue-400 transition-all hover:shadow-xl hover:shadow-blue-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center text-2xl shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform">
                  ➗
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-full">
                  {t.division}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {t.simpleDivision}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.visualDivision} • {t.fillInBlanks}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 5: Numbers 1-1000 */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('numbers');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-100 dark:border-slate-800 hover:border-indigo-400 transition-all hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center text-2xl shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                  🔢
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 rounded-full">
                  {t.numbers}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {t.numbers1to1000}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.greaterSmaller} • {t.ascendingDescending}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 6: Tables & Audio */}
          <div
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('tables');
            }}
            className="group cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-teal-100 dark:border-slate-800 hover:border-teal-400 transition-all hover:shadow-xl hover:shadow-teal-500/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center text-2xl shadow-md shadow-teal-500/20 group-hover:scale-110 transition-transform">
                  📚
                </div>
                <span className="text-xs font-bold px-2.5 py-1 bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 rounded-full">
                  {t.tables}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {t.listenAndLearn}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.tables2to20} • {t.tableTest}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400">
              <span>{t.startPractice}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Mini Banner for Games & Quiz */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => {
            soundFx.playClickSound();
            onSelectTab('quiz');
          }}
          className="cursor-pointer p-6 rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg hover:scale-[1.01] transition-transform flex items-center justify-between"
        >
          <div>
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs font-extrabold uppercase tracking-wider">
              📝 {t.quiz}
            </span>
            <h3 className="text-xl font-black mt-2">{t.tenQuestionTest}</h3>
            <p className="text-xs text-amber-100 mt-1">{t.timerLimit} • {t.finalScore}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl">
            ⏱️
          </div>
        </div>

        <div
          onClick={() => {
            soundFx.playClickSound();
            onSelectTab('games');
          }}
          className="cursor-pointer p-6 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg hover:scale-[1.01] transition-transform flex items-center justify-between"
        >
          <div>
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs font-extrabold uppercase tracking-wider">
              🎮 {t.games}
            </span>
            <h3 className="text-xl font-black mt-2">{t.balloonPop}</h3>
            <p className="text-xs text-pink-100 mt-1">{t.mathPuzzle} • {t.memoryGame}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl">
            🎈
          </div>
        </div>
      </div>
    </div>
  );
};
