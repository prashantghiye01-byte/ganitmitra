import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Grade, Language, Question } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { generateQuizQuestions } from '../utils/mathGenerators';
import { Timer, CheckCircle2, Volume2, RotateCcw, Trophy, Award } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
  onSaveScore: (score: number, total: number) => void;
}

export const QuizSection: React.FC<Props> = ({ grade, lang, onReward, onSaveScore }) => {
  const t = translations[lang];

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ q: Question; userAns: string | number; isRight: boolean }[]>([]);

  // Quiz State
  const [quizState, setQuizState] = useState<'idle' | 'active' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(120);

  const startQuiz = () => {
    soundFx.playClickSound();
    const qList = generateQuizQuestions(grade);
    setQuestions(qList);
    setCurrentIdx(0);
    setScore(0);
    setUserAnswers([]);
    setSelectedOpt(null);
    setIsCorrect(null);
    setTimeLeft(120);
    setQuizState('active');
  };

  // Timer countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (quizState === 'active' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && quizState === 'active') {
      finishQuiz();
    }
    return () => clearInterval(timer);
  }, [quizState, timeLeft]);

  const finishQuiz = () => {
    setQuizState('finished');
    soundFx.playApplause();
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    onReward(score * 10, Math.floor(score / 2));
    onSaveScore(score, 10);
  };

  const handleSelectOption = (opt: string | number) => {
    if (selectedOpt !== null || quizState !== 'active') return;
    const currentQ = questions[currentIdx];
    setSelectedOpt(opt);
    const right = opt === currentQ.correctAnswer;
    setIsCorrect(right);

    if (right) {
      soundFx.playCorrectSound();
      setScore((prev) => prev + 1);
    } else {
      soundFx.playWrongSound();
    }

    const updated = [...userAnswers, { q: currentQ, userAns: opt, isRight: right }];
    setUserAnswers(updated);

    setTimeout(() => {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx((prev) => prev + 1);
        setSelectedOpt(null);
        setIsCorrect(null);
      } else {
        finishQuiz();
      }
    }, 1000);
  };

  const speakQuestion = () => {
    if (!questions[currentIdx]) return;
    const text = lang === 'mr' ? questions[currentIdx].questionMr : questions[currentIdx].questionEn;
    soundFx.speak(text, lang);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-orange-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center text-2xl shadow-md shadow-orange-500/20">
            📝
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.tenQuestionTest}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? '१० प्रश्नांची वेळ-मर्यादित गणित टेस्ट' : '10 questions timed math quiz'}
            </p>
          </div>
        </div>

        {quizState === 'active' && (
          <div className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-2xl font-black text-sm shadow-md">
            <Timer className="w-5 h-5 animate-spin" />
            <span>
              {formatNum(timeLeft, lang)} {t.seconds}
            </span>
          </div>
        )}
      </div>

      {/* IDLE STATE: Start Banner */}
      {quizState === 'idle' && (
        <div className="p-8 sm:p-12 text-center bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl border-2 border-orange-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="text-6xl">⏱️</div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100">
              {t.tenQuestionTest}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {lang === 'mr'
                ? 'यात बेरीज, वजाबाकी, पाढे, भागाकार व संख्यांच्या १० मिक्स प्रश्नांची टेस्ट होईल. तुमच्याकडे २ मिनिटे असतील!'
                : '10 mixed math questions covering addition, subtraction, tables, division & numbers. Time limit: 2 minutes!'}
            </p>
          </div>

          <button
            onClick={startQuiz}
            className="px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
          >
            {t.startPractice}
          </button>
        </div>
      )}

      {/* ACTIVE STATE: Question Card */}
      {quizState === 'active' && questions[currentIdx] && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-orange-100 dark:border-slate-800 shadow-lg space-y-6">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>
                {lang === 'mr' ? 'प्रश्न क्रमांक' : 'Question'} {formatNum(currentIdx + 1, lang)} / १०
              </span>
              <span>
                {t.score}: {formatNum(score, lang)}
              </span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / 10) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase px-3 py-1 bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 rounded-full">
              {questions[currentIdx].type}
            </span>
            <button
              onClick={speakQuestion}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-orange-100 text-slate-700 dark:text-slate-200 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4 text-orange-600" />
              <span>{t.audioReadout}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="text-center py-4">
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {lang === 'mr' ? questions[currentIdx].questionMr : questions[currentIdx].questionEn}
            </span>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {questions[currentIdx].options.map((opt, idx) => {
              const isSel = selectedOpt === opt;
              let btnStyle =
                'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-orange-50 hover:border-orange-300';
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
                  className={`py-4 px-4 text-2xl sm:text-3xl font-black rounded-2xl border-2 transition-all transform hover:scale-105 ${btnStyle}`}
                >
                  {formatNum(opt, lang)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* FINISHED STATE: Report & Analysis */}
      {quizState === 'finished' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-orange-100 dark:border-slate-800 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="text-6xl animate-bounce">🏆</div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100">{t.congratulations}</h2>
            <p className="text-xl font-bold text-orange-600">
              {lang === 'mr'
                ? `तुम्हाला १० पैकी ${formatNum(score, lang)} गुण मिळाले!`
                : `You scored ${score} out of 10!`}
            </p>
            <p className="text-xs font-bold text-emerald-600">
              +{formatNum(score * 10, lang)} 🪙 {lang === 'mr' ? 'नाणी व' : 'Coins &'} +{formatNum(Math.floor(score / 2), lang)} ⭐ {lang === 'mr' ? 'तारे मिळालेले आहेत!' : 'Stars earned!'}
            </p>
          </div>

          {/* Detailed Question Review List */}
          <div className="space-y-2 max-w-xl mx-auto pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {lang === 'mr' ? 'उत्ताराचे विश्लेषण (Analysis):' : 'Question Analysis:'}
            </h3>
            {userAnswers.map((item, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                  item.isRight
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                    : 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
                }`}
              >
                <div>
                  <span className="block text-slate-800 dark:text-slate-100 font-extrabold text-sm">
                    {formatNum(idx + 1, lang)}. {lang === 'mr' ? item.q.questionMr : item.q.questionEn}
                  </span>
                  <span>
                    {lang === 'mr' ? 'तुमचे उत्तर' : 'Your Ans'}: {formatNum(item.userAns, lang)} | {lang === 'mr' ? 'बरोबर उत्तर' : 'Correct'}: {formatNum(item.q.correctAnswer, lang)}
                  </span>
                </div>
                <span>{item.isRight ? '✅' : '❌'}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={startQuiz}
              className="px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-black text-base rounded-2xl shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <RotateCcw className="w-5 h-5" />
              <span>{lang === 'mr' ? 'पुन्हा क्विझ द्या' : 'Retake Quiz'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
