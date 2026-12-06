import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Language, TestResult, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { TrendingUp, Award, CheckCircle2, BookOpen, Star, Coins } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
  testHistory: TestResult[];
}

export const ProgressSection: React.FC<Props> = ({ profile, lang, testHistory }) => {
  const t = translations[lang];

  // Subject performance data for chart
  const chartData = [
    { subject: lang === 'mr' ? 'बेरीज' : 'Addition', value: profile.completedLessons.addition },
    { subject: lang === 'mr' ? 'वजाबाकी' : 'Subtraction', value: profile.completedLessons.subtraction },
    { subject: lang === 'mr' ? 'गुणाकार' : 'Mult.', value: profile.completedLessons.multiplication },
    { subject: lang === 'mr' ? 'भागाकार' : 'Division', value: profile.completedLessons.division },
    { subject: lang === 'mr' ? 'संख्या' : 'Numbers', value: profile.completedLessons.numbers },
    { subject: lang === 'mr' ? 'पाढे' : 'Tables', value: profile.completedLessons.tables },
  ];

  const totalLessons = (Object.values(profile.completedLessons) as number[]).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-cyan-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-white flex items-center justify-center text-2xl shadow-md shadow-cyan-500/20">
            📈
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.progress}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'विद्यार्थ्याची शैक्षणिक प्रगती व चार्ट' : 'Student performance statistics & progress chart'}
            </p>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-cyan-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-950 flex items-center justify-center text-cyan-600 text-xl font-bold">
            📚
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">{t.completedLessons}</p>
            <p className="text-xl font-black text-slate-800 dark:text-slate-100">{formatNum(totalLessons, lang)}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 text-xl font-bold">
            🪙
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">{t.coins}</p>
            <p className="text-xl font-black text-slate-800 dark:text-slate-100">{formatNum(profile.coins, lang)}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-yellow-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-100 dark:bg-yellow-950 flex items-center justify-center text-yellow-600 text-xl font-bold">
            ⭐
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">{t.stars}</p>
            <p className="text-xl font-black text-slate-800 dark:text-slate-100">{formatNum(profile.stars, lang)}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-emerald-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 text-xl font-bold">
            🎯
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">{lang === 'mr' ? 'एकूण सोडवलेले प्रश्न' : 'Total Solved'}</p>
            <p className="text-xl font-black text-slate-800 dark:text-slate-100">
              {formatNum(profile.totalQuestionsAnswered, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-cyan-100 dark:border-slate-800 shadow-lg space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-600" />
          <span>{lang === 'mr' ? 'विषयानुसार सराव (Chart)' : 'Practice by Subject'}</span>
        </h2>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="subject" stroke="#888888" fontSize={12} />
              <YAxis stroke="#888888" fontSize={12} />
              <Tooltip />
              <Bar dataKey="value" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Test Score History Logs */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-cyan-100 dark:border-slate-800 shadow-lg space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          {lang === 'mr' ? 'अलीकडील टेस्ट रिपोर्ट (Recent Tests)' : 'Recent Test History'}
        </h2>

        {testHistory.length === 0 ? (
          <p className="text-xs text-slate-400 italic text-center py-4">
            {lang === 'mr' ? 'अद्याप कोणत्याही टेस्ट दिल्या नाहीत.' : 'No test records yet.'}
          </p>
        ) : (
          <div className="space-y-2">
            {testHistory.map((t, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs font-bold"
              >
                <div>
                  <span className="text-slate-800 dark:text-slate-100 block font-extrabold text-sm">{t.topic}</span>
                  <span className="text-slate-400">{t.date}</span>
                </div>
                <div className="text-right">
                  <span className="text-emerald-600 dark:text-emerald-400 text-sm font-black block">
                    {formatNum(t.score, lang)} / {formatNum(t.totalQuestions, lang)}
                  </span>
                  <span className="text-slate-400">{formatNum(t.timeSpentSeconds, lang)}s</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
