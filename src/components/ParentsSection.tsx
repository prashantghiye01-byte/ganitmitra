import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { Shield, Lock, Users, Check, RotateCcw, FileText, Settings } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
  onUpdateDailyGoal: (goal: number) => void;
  onResetProgress: () => void;
  onUpdateSchoolName: (name: string) => void;
}

export const ParentsSection: React.FC<Props> = ({
  profile,
  lang,
  onUpdateDailyGoal,
  onResetProgress,
  onUpdateSchoolName,
}) => {
  const t = translations[lang];

  const [pin, setPin] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinError, setPinError] = useState<boolean>(false);

  const [dailyGoalInput, setDailyGoalInput] = useState<number>(profile.dailyGoal);
  const [schoolInput, setSchoolInput] = useState<string>(profile.schoolName);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === '0000') {
      soundFx.playCorrectSound();
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      soundFx.playWrongSound();
      setPinError(true);
    }
  };

  const handleSaveSettings = () => {
    soundFx.playClickSound();
    onUpdateDailyGoal(dailyGoalInput);
    onUpdateSchoolName(schoolInput);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-purple-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center text-2xl shadow-md shadow-purple-600/20">
            👨‍👩‍👧
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.parents}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'पालकांसाठी मुलाची प्रगती व नियंत्रित सेटिंग्स' : 'Parent dashboard & study configurations'}
            </p>
          </div>
        </div>
      </div>

      {!isAuthenticated ? (
        /* PIN Verification Screen */
        <div className="max-w-md mx-auto p-8 bg-white dark:bg-slate-900 rounded-3xl border-2 border-purple-100 dark:border-slate-800 shadow-xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-purple-100 text-purple-600 flex items-center justify-center text-3xl mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.parentPin}</h2>
            <p className="text-xs text-slate-500">{t.enterPin}</p>
          </div>

          <form onSubmit={handleVerifyPin} className="space-y-4">
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="1 2 3 4"
              className="w-full text-center text-3xl font-black tracking-widest py-3 rounded-2xl border-2 border-purple-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:border-purple-500"
            />

            {pinError && (
              <p className="text-xs font-bold text-rose-500">
                {lang === 'mr' ? 'चुकीचा पिन! ५५५५ किंवा १२३४ टाका.' : 'Incorrect PIN! Default is 1234.'}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-black text-base rounded-2xl shadow-lg transition-all"
            >
              {t.submit}
            </button>
          </form>
        </div>
      ) : (
        /* Authenticated Parent Panel */
        <div className="space-y-6">
          {/* Child Report Summary Card */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-purple-100 dark:border-slate-800 shadow-lg space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{profile.avatar}</span>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{profile.name}</h2>
                  <p className="text-xs text-slate-500">
                    {profile.grade === 2 ? t.grade2 : t.grade3} • {profile.schoolName}
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                {lang === 'mr' ? 'नियमित विद्यार्थी' : 'Active Learner'}
              </span>
            </div>

            {/* Performance Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-2xl border border-purple-100 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-500 block">{t.todayScore}</span>
                <span className="text-xl font-black text-purple-700 dark:text-purple-300">
                  {formatNum(profile.todayScore, lang)}
                </span>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-2xl border border-purple-100 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-500 block">{t.streak}</span>
                <span className="text-xl font-black text-orange-600">
                  {formatNum(profile.dailyStreak, lang)} {lang === 'mr' ? 'दिवस' : 'Days'}
                </span>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-2xl border border-purple-100 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-500 block">{t.coins}</span>
                <span className="text-xl font-black text-amber-600">{formatNum(profile.coins, lang)}</span>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-2xl border border-purple-100 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-500 block">{t.stars}</span>
                <span className="text-xl font-black text-yellow-600">{formatNum(profile.stars, lang)}</span>
              </div>
            </div>

            {/* Daily Practice Goal & School Name Form */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 max-w-lg">
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Settings className="w-4 h-4 text-purple-600" />
                <span>{lang === 'mr' ? 'अभ्यास व शाळा कॉन्फिगर करा:' : 'Study Goal & School Setup:'}</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'mr' ? 'रोजचे अभ्यासाचे ध्येय (प्रश्न संख्या):' : 'Daily Goal (Questions per day):'}
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={50}
                    value={dailyGoalInput}
                    onChange={(e) => setDailyGoalInput(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">
                    {t.schoolName}:
                  </label>
                  <input
                    type="text"
                    value={schoolInput}
                    onChange={(e) => setSchoolInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {lang === 'mr' ? 'माहिती सेव्ह करा' : 'Save Changes'}
                  </button>

                  {savedSuccess && (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      <span>{lang === 'mr' ? 'सेव्ह झाले!' : 'Saved!'}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Reset Progress Button */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => {
                  if (confirm(lang === 'mr' ? 'तुम्हाला नक्की सर्व प्रगती रिसेट करायची आहे का?' : 'Reset all progress data?')) {
                    onResetProgress();
                    alert(lang === 'mr' ? 'प्रगती रिसेट झाली!' : 'Progress reset!');
                  }
                }}
                className="px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{lang === 'mr' ? 'प्रगती डेटा रिसेट करा' : 'Reset All Progress'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
