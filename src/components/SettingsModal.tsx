import React from 'react';
import { Grade, Language, ThemeMode, UserProfile } from '../types';
import { translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { Settings, Volume2, VolumeX, Moon, Sun, Globe, BookOpen } from 'lucide-react';

interface Props {
  lang: Language;
  theme: ThemeMode;
  audioOn: boolean;
  profile: UserProfile;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onToggleAudio: () => void;
  onChangeGrade: (grade: Grade) => void;
}

export const SettingsModal: React.FC<Props> = ({
  lang,
  theme,
  audioOn,
  profile,
  onToggleLang,
  onToggleTheme,
  onToggleAudio,
  onChangeGrade,
}) => {
  const t = translations[lang];

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-slate-500 text-white flex items-center justify-center text-2xl shadow-md">
          ⚙️
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.settings}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'mr' ? 'ॲपची भाषा, आवाज व वर्ग सेटिंग्स' : 'Configure app language, audio & theme'}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-100 dark:border-slate-800 shadow-lg space-y-4">
        {/* Language */}
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-amber-500" />
            <div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                {lang === 'mr' ? 'भाषा (Language)' : 'Language'}
              </span>
              <span className="text-xs text-slate-400">{lang === 'mr' ? 'मराठी / English' : 'Marathi / English'}</span>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClickSound();
              onToggleLang();
            }}
            className="px-4 py-2 bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow-sm hover:bg-amber-600 transition-colors"
          >
            {lang === 'mr' ? 'मराठी' : 'English'}
          </button>
        </div>

        {/* Audio */}
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
          <div className="flex items-center gap-3">
            {audioOn ? <Volume2 className="w-5 h-5 text-emerald-500" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            <div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">{t.audioSound}</span>
              <span className="text-xs text-slate-400">{audioOn ? 'चालू (ON)' : 'बंद (OFF)'}</span>
            </div>
          </div>

          <button
            onClick={onToggleAudio}
            className={`px-4 py-2 font-extrabold text-xs rounded-xl shadow-sm transition-colors ${
              audioOn ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
            }`}
          >
            {audioOn ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Dark Mode */}
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-purple-500" />}
            <div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                {theme === 'dark' ? t.darkMode : t.lightMode}
              </span>
              <span className="text-xs text-slate-400">{theme === 'dark' ? 'Dark Theme' : 'Light Theme'}</span>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClickSound();
              onToggleTheme();
            }}
            className="px-4 py-2 bg-purple-600 text-white font-extrabold text-xs rounded-xl shadow-sm hover:bg-purple-700 transition-colors"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        {/* Grade Selection */}
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-blue-500" />
            <div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">{t.selectGrade}</span>
              <span className="text-xs text-slate-400">{profile.grade === 2 ? t.grade2 : t.grade3}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                soundFx.playClickSound();
                onChangeGrade(2);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                profile.grade === 2 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {t.grade2}
            </button>
            <button
              onClick={() => {
                soundFx.playClickSound();
                onChangeGrade(3);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                profile.grade === 3 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {t.grade3}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
