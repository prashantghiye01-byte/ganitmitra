export type Language = 'mr' | 'en';
export type ThemeMode = 'light' | 'dark';
export type Grade = 2 | 3;

export type NavTab =
  | 'dashboard'
  | 'addition'
  | 'subtraction'
  | 'multiplication'
  | 'division'
  | 'numbers'
  | 'tables'
  | 'quiz'
  | 'rewards'
  | 'games'
  | 'progress'
  | 'parents'
  | 'settings'
  | 'daily_challenge'
  | 'leaderboard'
  | 'certificate';

export interface UserProfile {
  name: string;
  grade: Grade;
  avatar: string;
  coins: number;
  stars: number;
  dailyStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  level: number;
  unlockedAvatars: string[];
  completedLessons: {
    addition: number;
    subtraction: number;
    multiplication: number;
    division: number;
    numbers: number;
    tables: number;
  };
  todayScore: number;
  totalQuestionsAnswered: number;
  correctAnswersCount: number;
  schoolName: string;
  dailyGoal: number; // e.g. 10 questions per day
  todayQuestionsCount: number;
  dailyChallengeDoneDate: string;
}

export interface Badge {
  id: string;
  titleMr: string;
  titleEn: string;
  descriptionMr: string;
  descriptionEn: string;
  icon: string;
  unlocked: boolean;
  requiredCoins?: number;
  requiredStars?: number;
  requiredStreak?: number;
}

export interface TestResult {
  id: string;
  date: string;
  topic: string;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
}

export interface Question {
  id: string;
  type: 'addition' | 'subtraction' | 'multiplication' | 'division' | 'comparison' | 'series' | 'place_value';
  questionMr: string;
  questionEn: string;
  num1?: number;
  num2?: number;
  operator?: string;
  visualType?: 'apples' | 'stars' | 'balloons' | 'blocks' | 'dots' | 'none';
  visualCount1?: number;
  visualCount2?: number;
  options: (string | number)[];
  correctAnswer: string | number;
  explanationMr: string;
  explanationEn: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  school: string;
  stars: number;
  badges: number;
  isCurrentUser?: boolean;
}
