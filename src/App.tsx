import React, { useState, useEffect } from 'react';
import { Grade, Language, NavTab, TestResult, ThemeMode, UserProfile } from './types';
import { loadBadges, loadUserProfile, saveBadges, saveUserProfile } from './utils/initialState';
import { soundFx } from './utils/soundEffects';
import { NavbarHeader } from './components/NavbarHeader';
import { SidebarNav } from './components/SidebarNav';
import { Dashboard } from './components/Dashboard';
import { AdditionSection } from './components/AdditionSection';
import { SubtractionSection } from './components/SubtractionSection';
import { MultiplicationSection } from './components/MultiplicationSection';
import { DivisionSection } from './components/DivisionSection';
import { NumbersSection } from './components/NumbersSection';
import { TablesSection } from './components/TablesSection';
import { QuizSection } from './components/QuizSection';
import { RewardsSection } from './components/RewardsSection';
import { GamesSection } from './components/GamesSection';
import { ProgressSection } from './components/ProgressSection';
import { ParentsSection } from './components/ParentsSection';
import { DailyChallenge } from './components/DailyChallenge';
import { LeaderboardSection } from './components/LeaderboardSection';
import { CertificateView } from './components/CertificateView';
import { SettingsModal } from './components/SettingsModal';
import { WifiOff } from 'lucide-react';

export default function App() {
  // Global State
  const [lang, setLang] = useState<Language>('mr');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [audioOn, setAudioOn] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  // Profile & Gamification
  const [profile, setProfile] = useState<UserProfile>(loadUserProfile);
  const [badges, setBadges] = useState(loadBadges);
  const [testHistory, setTestHistory] = useState<TestResult[]>([]);

  // Sync profile to localStorage on change
  useEffect(() => {
    saveUserProfile(profile);
  }, [profile]);

  // Sync badges to localStorage
  useEffect(() => {
    saveBadges(badges);
  }, [badges]);

  // Handle dark mode class on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync audio state
  useEffect(() => {
    soundFx.enabled = audioOn;
  }, [audioOn]);

  // Online / Offline status listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Reward Handler (Add Coins & Stars)
  const handleReward = (addedCoins: number, addedStars: number) => {
    setProfile((prev) => {
      const newCoins = prev.coins + addedCoins;
      const newStars = prev.stars + addedStars;
      const newScore = prev.todayScore + addedCoins;
      const newQuestions = prev.todayQuestionsCount + 1;
      const newTotalQ = prev.totalQuestionsAnswered + 1;

      // Check level up (every 100 coins = 1 level up)
      const calculatedLevel = Math.floor(newCoins / 100) + 1;

      return {
        ...prev,
        coins: newCoins,
        stars: newStars,
        todayScore: newScore,
        todayQuestionsCount: newQuestions,
        totalQuestionsAnswered: newTotalQ,
        level: calculatedLevel,
      };
    });

    // Check Badges
    setBadges((prevBadges) =>
      prevBadges.map((badge) => {
        if (!badge.unlocked) {
          if (badge.requiredCoins && profile.coins + addedCoins >= badge.requiredCoins) {
            return { ...badge, unlocked: true };
          }
          if (badge.requiredStars && profile.stars + addedStars >= badge.requiredStars) {
            return { ...badge, unlocked: true };
          }
          if (badge.requiredStreak && profile.dailyStreak >= badge.requiredStreak) {
            return { ...badge, unlocked: true };
          }
        }
        return badge;
      })
    );
  };

  // Record Quiz/Test History
  const handleSaveTestScore = (score: number, total: number) => {
    const newRecord: TestResult = {
      id: `test_${Date.now()}`,
      date: new Date().toLocaleDateString('mr-IN'),
      topic: lang === 'mr' ? '१० प्रश्नांची गणित टेस्ट' : '10 Questions Math Test',
      score,
      totalQuestions: total,
      timeSpentSeconds: 120,
    };
    setTestHistory((prev) => [newRecord, ...prev]);
  };

  // Complete Daily Challenge
  const handleCompleteDailyChallenge = (addedCoins: number, addedStars: number) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setProfile((prev) => ({
      ...prev,
      dailyChallengeDoneDate: todayStr,
    }));
    handleReward(addedCoins, addedStars);
  };

  // Unlock Avatar
  const handleUnlockAvatar = (emoji: string, cost: number) => {
    if (profile.coins >= cost && !profile.unlockedAvatars.includes(emoji)) {
      setProfile((prev) => ({
        ...prev,
        coins: prev.coins - cost,
        unlockedAvatars: [...prev.unlockedAvatars, emoji],
        avatar: emoji,
      }));
    }
  };

  const handleSelectAvatar = (emoji: string) => {
    setProfile((prev) => ({ ...prev, avatar: emoji }));
  };

  const handleUpdateDailyGoal = (goal: number) => {
    setProfile((prev) => ({ ...prev, dailyGoal: goal }));
  };

  const handleUpdateSchoolName = (name: string) => {
    setProfile((prev) => ({ ...prev, schoolName: name }));
  };

  const handleResetProgress = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors">
      {/* Offline Indicator Banner */}
      {!isOnline && (
        <div className="bg-amber-600 text-white text-xs font-bold px-4 py-1.5 text-center flex items-center justify-center gap-2 print:hidden">
          <WifiOff className="w-4 h-4" />
          <span>
            {lang === 'mr' ? 'ऑफलाइन मोड कार्यक्षम आहे (Offline Mode Active)' : 'Offline Mode Active - Practice freely without internet!'}
          </span>
        </div>
      )}

      {/* Navbar Header */}
      <NavbarHeader
        profile={profile}
        lang={lang}
        theme={theme}
        audioOn={audioOn}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onToggleAudio={() => setAudioOn((prev) => !prev)}
        onToggleLang={() => setLang((prev) => (prev === 'mr' ? 'en' : 'mr'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onChangeGrade={(grade: Grade) => setProfile((prev) => ({ ...prev, grade }))}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Main Body Container */}
      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar Drawer / Navigation */}
        <SidebarNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          lang={lang}
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        {/* Content View Routing Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {activeTab === 'dashboard' && (
            <Dashboard
              profile={profile}
              lang={lang}
              onSelectTab={setActiveTab}
              onUpdateScore={handleReward}
            />
          )}

          {activeTab === 'addition' && (
            <AdditionSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'subtraction' && (
            <SubtractionSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'multiplication' && (
            <MultiplicationSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'division' && (
            <DivisionSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'numbers' && (
            <NumbersSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'tables' && (
            <TablesSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'quiz' && (
            <QuizSection
              grade={profile.grade}
              lang={lang}
              onReward={handleReward}
              onSaveScore={handleSaveTestScore}
            />
          )}

          {activeTab === 'daily_challenge' && (
            <DailyChallenge
              grade={profile.grade}
              lang={lang}
              dailyDoneDate={profile.dailyChallengeDoneDate}
              onCompleteChallenge={handleCompleteDailyChallenge}
            />
          )}

          {activeTab === 'rewards' && (
            <RewardsSection
              profile={profile}
              badges={badges}
              lang={lang}
              onUnlockAvatar={handleUnlockAvatar}
              onSelectAvatar={handleSelectAvatar}
            />
          )}

          {activeTab === 'games' && (
            <GamesSection grade={profile.grade} lang={lang} onReward={handleReward} />
          )}

          {activeTab === 'progress' && (
            <ProgressSection profile={profile} lang={lang} testHistory={testHistory} />
          )}

          {activeTab === 'leaderboard' && (
            <LeaderboardSection profile={profile} lang={lang} />
          )}

          {activeTab === 'certificate' && (
            <CertificateView profile={profile} lang={lang} />
          )}

          {activeTab === 'parents' && (
            <ParentsSection
              profile={profile}
              lang={lang}
              onUpdateDailyGoal={handleUpdateDailyGoal}
              onResetProgress={handleResetProgress}
              onUpdateSchoolName={handleUpdateSchoolName}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsModal
              lang={lang}
              theme={theme}
              audioOn={audioOn}
              profile={profile}
              onToggleLang={() => setLang((prev) => (prev === 'mr' ? 'en' : 'mr'))}
              onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              onToggleAudio={() => setAudioOn((prev) => !prev)}
              onChangeGrade={(grade: Grade) => setProfile((prev) => ({ ...prev, grade }))}
            />
          )}
        </main>
      </div>
    </div>
  );
}
