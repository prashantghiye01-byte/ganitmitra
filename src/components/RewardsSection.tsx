import React from 'react';
import { Badge, Language, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { Trophy, Star, Coins, Lock, CheckCircle2, Sparkles } from 'lucide-react';

interface Props {
  profile: UserProfile;
  badges: Badge[];
  lang: Language;
  onUnlockAvatar: (avatarEmoji: string, cost: number) => void;
  onSelectAvatar: (avatarEmoji: string) => void;
}

export const RewardsSection: React.FC<Props> = ({ profile, badges, lang, onUnlockAvatar, onSelectAvatar }) => {
  const t = translations[lang];

  const availableAvatars = [
    { emoji: '🐱', name: 'मांजर (Cat)', cost: 0 },
    { emoji: '🐶', name: 'कुत्रा (Dog)', cost: 0 },
    { emoji: '🦊', name: 'कोल्हा (Fox)', cost: 0 },
    { emoji: '🦁', name: 'सिंह (Lion)', cost: 30 },
    { emoji: '🐯', name: 'वाघ (Tiger)', cost: 50 },
    { emoji: '🐼', name: 'पँडा (Panda)', cost: 70 },
    { emoji: '🦄', name: 'युनिकॉर्न (Unicorn)', cost: 100 },
    { emoji: '🤖', name: 'रोबोट (Robot)', cost: 150 },
  ];

  const nextLevelCoins = profile.level * 100;
  const levelProgress = Math.min(100, (profile.coins / nextLevelCoins) * 100);

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-amber-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-2xl shadow-md shadow-amber-500/20">
            🏆
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.rewards}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'तुमची नाणी, तारे, पदके व अवतार दुकान' : 'Coins, stars, badges & avatar shop'}
            </p>
          </div>
        </div>
      </div>

      {/* Level & Stats Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner">
              {profile.avatar}
            </div>
            <div>
              <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-black uppercase">
                {t.level} {formatNum(profile.level, lang)}
              </span>
              <h2 className="text-2xl font-black mt-1">{profile.name}</h2>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-4 bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl font-black text-lg">
            <div className="flex items-center gap-1.5 text-amber-100">
              <Coins className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              <span>{formatNum(profile.coins, lang)}</span>
            </div>
            <div className="w-px h-6 bg-white/30" />
            <div className="flex items-center gap-1.5 text-yellow-200">
              <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              <span>{formatNum(profile.stars, lang)}</span>
            </div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-bold text-amber-100">
            <span>
              {lang === 'mr' ? 'पुढील लेव्हलसाठी प्रगती' : 'Next Level Progress'} ({formatNum(profile.coins, lang)} / {formatNum(nextLevelCoins, lang)})
            </span>
            <span>{formatNum(Math.round(levelProgress), lang)}%</span>
          </div>
          <div className="w-full h-3.5 bg-white/20 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-white rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-amber-100 dark:border-slate-800 shadow-lg space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>{t.badges} ({formatNum(badges.filter((b) => b.unlocked).length, lang)} / {formatNum(badges.length, lang)})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                b.unlocked
                  ? 'bg-amber-50/60 dark:bg-slate-800 border-amber-300 dark:border-amber-800 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60 grayscale'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-3xl shrink-0">
                {b.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 truncate">
                    {lang === 'mr' ? b.titleMr : b.titleEn}
                  </h3>
                  {b.unlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                  {lang === 'mr' ? b.descriptionMr : b.descriptionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Avatar Shop */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-amber-100 dark:border-slate-800 shadow-lg space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span>🛍️ {t.unlockNewAvatar}</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {availableAvatars.map((item) => {
            const isUnlocked = profile.unlockedAvatars.includes(item.emoji);
            const isSelected = profile.avatar === item.emoji;

            return (
              <div
                key={item.emoji}
                className={`p-4 rounded-2xl border-2 text-center space-y-2 transition-all ${
                  isSelected
                    ? 'bg-amber-100 dark:bg-amber-950 border-amber-500 ring-2 ring-amber-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="text-4xl">{item.emoji}</div>
                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">{item.name}</p>

                {isUnlocked ? (
                  <button
                    onClick={() => {
                      soundFx.playClickSound();
                      onSelectAvatar(item.emoji);
                    }}
                    className={`w-full py-1.5 px-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-amber-200'
                    }`}
                  >
                    {isSelected ? (lang === 'mr' ? 'निवडलेला' : 'Selected') : (lang === 'mr' ? 'निवडा' : 'Select')}
                  </button>
                ) : (
                  <button
                    disabled={profile.coins < item.cost}
                    onClick={() => {
                      soundFx.playCoinSound();
                      onUnlockAvatar(item.emoji, item.cost);
                    }}
                    className="w-full py-1.5 px-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-white transition-all flex items-center justify-center gap-1"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    <span>
                      {formatNum(item.cost, lang)} {lang === 'mr' ? 'नाणी' : 'Coins'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
