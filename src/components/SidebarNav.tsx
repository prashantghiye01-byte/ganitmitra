import React from 'react';
import { Language, NavTab } from '../types';
import { translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import {
  Home,
  PlusCircle,
  MinusCircle,
  XCircle,
  DivideCircle,
  Binary,
  BookOpen,
  FileQuestion,
  Trophy,
  Gamepad2,
  TrendingUp,
  Sparkles,
  Award,
  Users,
  Settings,
  X,
  Medal,
} from 'lucide-react';

interface Props {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const SidebarNav: React.FC<Props> = ({ activeTab, onSelectTab, lang, isOpen, onClose }) => {
  const t = translations[lang];

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; color: string; badge?: string }[] = [
    { id: 'dashboard', label: t.home, icon: <Home className="w-5 h-5" />, color: 'text-amber-500' },
    { id: 'addition', label: t.addition, icon: <PlusCircle className="w-5 h-5" />, color: 'text-emerald-500' },
    { id: 'subtraction', label: t.subtraction, icon: <MinusCircle className="w-5 h-5" />, color: 'text-rose-500' },
    { id: 'multiplication', label: t.multiplication, icon: <XCircle className="w-5 h-5" />, color: 'text-purple-500' },
    { id: 'division', label: t.division, icon: <DivideCircle className="w-5 h-5" />, color: 'text-blue-500' },
    { id: 'numbers', label: t.numbers, icon: <Binary className="w-5 h-5" />, color: 'text-indigo-500' },
    { id: 'tables', label: t.tables, icon: <BookOpen className="w-5 h-5" />, color: 'text-teal-500' },
    { id: 'quiz', label: t.quiz, icon: <FileQuestion className="w-5 h-5" />, color: 'text-orange-500', badge: '10 Qs' },
    { id: 'daily_challenge', label: t.dailyChallenge, icon: <Sparkles className="w-5 h-5" />, color: 'text-yellow-500', badge: '🔥' },
    { id: 'rewards', label: t.rewards, icon: <Trophy className="w-5 h-5" />, color: 'text-amber-500' },
    { id: 'games', label: t.games, icon: <Gamepad2 className="w-5 h-5" />, color: 'text-pink-500', badge: '🎮' },
    { id: 'progress', label: t.progress, icon: <TrendingUp className="w-5 h-5" />, color: 'text-cyan-500' },
    { id: 'leaderboard', label: t.leaderboard, icon: <Medal className="w-5 h-5" />, color: 'text-yellow-600' },
    { id: 'certificate', label: t.certificate, icon: <Award className="w-5 h-5" />, color: 'text-amber-600' },
    { id: 'parents', label: t.parents, icon: <Users className="w-5 h-5" />, color: 'text-purple-600' },
    { id: 'settings', label: t.settings, icon: <Settings className="w-5 h-5" />, color: 'text-slate-500' },
  ];

  const handleSelect = (tab: NavTab) => {
    soundFx.playClickSound();
    onSelectTab(tab);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[61px] left-0 z-50 lg:z-30 w-64 h-screen lg:h-[calc(100vh-61px)] bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile Header in Drawer */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 lg:hidden">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📐</span>
            <span className="font-bold text-amber-700 dark:text-amber-400">{t.appName}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
          <div className="px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {lang === 'mr' ? 'विषय व अभ्यास' : 'Subjects & Topics'}
          </div>

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20 translate-x-1'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-700 dark:hover:text-amber-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-white' : item.color}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-amber-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
            <span className="text-lg">💡</span>
            <span>{lang === 'mr' ? 'रोज अभ्यास करा, नाणी जिंका!' : 'Practice daily & win coins!'}</span>
          </div>
        </div>
      </aside>
    </>
  );
};
