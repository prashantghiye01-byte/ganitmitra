import React from 'react';
import { Language, LeaderboardUser, UserProfile } from '../types';
import { formatNum, translations } from '../utils/translations';
import { Medal, Trophy, Star, Award, Building } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
}

export const LeaderboardSection: React.FC<Props> = ({ profile, lang }) => {
  const t = translations[lang];

  // Mock class leaderboard
  const mockUsers: LeaderboardUser[] = [
    { rank: 1, name: 'अनन्या (Ananya)', school: profile.schoolName, stars: 42, badges: 6 },
    { rank: 2, name: `${profile.name} (तुम्ही)`, school: profile.schoolName, stars: profile.stars, badges: 4, isCurrentUser: true },
    { rank: 3, name: 'रोहन (Rohan)', school: profile.schoolName, stars: 28, badges: 3 },
    { rank: 4, name: 'सिया (Sia)', school: profile.schoolName, stars: 22, badges: 2 },
    { rank: 5, name: 'कबीर (Kabir)', school: profile.schoolName, stars: 18, badges: 2 },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-yellow-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-yellow-600 text-white flex items-center justify-center text-2xl shadow-md shadow-yellow-600/20">
            🏫
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.leaderboard}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'शाळेतील विद्यार्थ्यांची गुणवत्ता यादी (Class Rankings)' : 'Class & school top student rankings'}
            </p>
          </div>
        </div>
      </div>

      {/* Leaderboard Table Card */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-yellow-100 dark:border-slate-800 shadow-lg space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Building className="w-4 h-4 text-amber-500" />
            <span>{profile.schoolName}</span>
          </span>
          <span className="text-xs font-bold text-amber-600">{lang === 'mr' ? 'वर्गगुणवत्ता' : 'Top Class Stars'}</span>
        </div>

        <div className="space-y-2">
          {mockUsers.map((u) => {
            let rankBadge = `${u.rank}`;
            let rankBg = 'bg-slate-100 text-slate-700';
            if (u.rank === 1) {
              rankBadge = '🥇 1';
              rankBg = 'bg-yellow-400 text-yellow-950 font-black';
            } else if (u.rank === 2) {
              rankBadge = '🥈 2';
              rankBg = 'bg-slate-300 text-slate-900 font-black';
            } else if (u.rank === 3) {
              rankBadge = '🥉 3';
              rankBg = 'bg-amber-600 text-white font-black';
            }

            return (
              <div
                key={u.rank}
                className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                  u.isCurrentUser
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 ring-2 ring-amber-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-xl text-xs ${rankBg}`}>{rankBadge}</span>
                  <div>
                    <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100 block">
                      {u.name}
                    </span>
                    <span className="text-[11px] text-slate-400">{u.school}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-extrabold">
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    <span>{formatNum(u.stars, lang)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-700">
                    <Award className="w-4 h-4" />
                    <span>{formatNum(u.badges, lang)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
