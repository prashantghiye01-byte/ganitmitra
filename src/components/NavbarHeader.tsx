import React from 'react';
import { Grade, Language, NavTab, ThemeMode, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { Flame, Star, Coins, Volume2, VolumeX, Moon, Sun, Award, Users, Shield, Menu } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
  theme: ThemeMode;
  audioOn: boolean;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onToggleAudio: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onChangeGrade: (grade: Grade) => void;
  onOpenMobileMenu: () => void;
}

export const NavbarHeader: React.FC<Props> = ({
  profile,
  lang,
  theme,
  audioOn,
  activeTab,
  onSelectTab,
  onToggleAudio,
  onToggleLang,
  onToggleTheme,
  onChangeGrade,
  onOpenMobileMenu,
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-amber-200/50 dark:border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        {/* Left: Mobile Menu Button & Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              soundFx.playClickSound();
              onOpenMobileMenu();
            }}
            id="mobile-menu-btn"
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <button
            onClick={() => {
              soundFx.playClickSound();
              onSelectTab('dashboard');
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white text-2xl shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              📐
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl text-amber-700 dark:text-amber-400 tracking-tight">
                  {t.appName}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                  {profile.grade === 2 ? t.grade2 : t.grade3}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden md:block">
                {t.appSubTitle}
              </p>
            </div>
          </button>
        </div>

        {/* Center: Grade Switcher Pills (Desktop) */}
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              onChangeGrade(2);
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              profile.grade === 2
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            {t.grade2}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              onChangeGrade(3);
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              profile.grade === 3
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            {t.grade3}
          </button>
        </div>

        {/* Right: Gamification Badges & Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Stats Bar */}
          <div className="flex items-center gap-1 sm:gap-2 bg-amber-50/80 dark:bg-slate-800 px-2 sm:px-3 py-1 rounded-2xl border border-amber-200/80 dark:border-slate-700 text-xs font-bold">
            {/* Coins */}
            <div className="flex items-center gap-1 text-amber-700 dark:text-amber-300" title={t.coins}>
              <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>{formatNum(profile.coins, lang)}</span>
            </div>

            <div className="w-px h-3.5 bg-amber-200 dark:bg-slate-700" />

            {/* Stars */}
            <div className="flex items-center gap-1 text-yellow-700 dark:text-yellow-300" title={t.stars}>
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
              <span>{formatNum(profile.stars, lang)}</span>
            </div>

            <div className="w-px h-3.5 bg-amber-200 dark:bg-slate-700" />

            {/* Daily Streak */}
            <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400" title={t.streak}>
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
              <span>{formatNum(profile.dailyStreak, lang)}</span>
            </div>
          </div>

          {/* Quick Action Icons */}
          <div className="flex items-center gap-1">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                onToggleAudio();
              }}
              className="p-1.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-slate-800 transition-colors"
              title={t.audioSound}
            >
              {audioOn ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />}
            </button>

            {/* Language Switch */}
            <button
              onClick={() => {
                soundFx.playClickSound();
                onToggleLang();
              }}
              className="px-2 py-1 text-xs font-black rounded-xl bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-slate-700 transition-colors"
              title="Toggle Marathi / English"
            >
              {lang === 'mr' ? 'मराठी' : 'ENG'}
            </button>

            {/* Dark Mode */}
            <button
              onClick={() => {
                soundFx.playClickSound();
                onToggleTheme();
              }}
              className="p-1.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={t.darkMode}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />}
            </button>

            {/* Certificate Link */}
            <button
              onClick={() => {
                soundFx.playClickSound();
                onSelectTab('certificate');
              }}
              className={`p-1.5 sm:p-2 rounded-xl transition-colors hidden sm:flex items-center gap-1 ${
                activeTab === 'certificate'
                  ? 'bg-amber-500 text-white'
                  : 'text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-slate-800'
              }`}
              title={t.certificate}
            >
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Parent Section Button */}
            <button
              onClick={() => {
                soundFx.playClickSound();
                onSelectTab('parents');
              }}
              className={`p-1.5 sm:p-2 rounded-xl transition-colors flex items-center gap-1 ${
                activeTab === 'parents'
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-slate-800'
              }`}
              title={t.parents}
            >
              <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
