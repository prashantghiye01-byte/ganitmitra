import { Badge, UserProfile } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_step',
    titleMr: 'पहिले पाऊल 🎯',
    titleEn: 'First Step 🎯',
    descriptionMr: 'पहिला गणिताचा सराव पूर्ण केला!',
    descriptionEn: 'Completed your first math practice!',
    icon: '🎯',
    unlocked: true,
  },
  {
    id: 'addition_master',
    titleMr: 'बेरीज पठ्ठा ➕',
    titleEn: 'Addition Master ➕',
    descriptionMr: 'बेरीजचे १० प्रश्न बरोबर सोडवले!',
    descriptionEn: 'Answered 10 addition questions correctly!',
    icon: '➕',
    unlocked: false,
    requiredCoins: 20,
  },
  {
    id: 'subtraction_hero',
    titleMr: 'वजाबाकी वीर ➖',
    titleEn: 'Subtraction Hero ➖',
    descriptionMr: 'वजाबाकीचे १० प्रश्न बरोबर सोडवले!',
    descriptionEn: 'Answered 10 subtraction questions correctly!',
    icon: '➖',
    unlocked: false,
    requiredCoins: 30,
  },
  {
    id: 'table_champ',
    titleMr: 'पाढे सम्राट 📚',
    titleEn: 'Table Champion 📚',
    descriptionMr: 'पाढ्यांचे सराव पूर्ण केले!',
    descriptionEn: 'Mastered multiplication tables!',
    icon: '📚',
    unlocked: false,
    requiredCoins: 50,
  },
  {
    id: 'streak_3_days',
    titleMr: '३ दिवस सलग अभ्यास 🔥',
    titleEn: '3-Day Streak 🔥',
    descriptionMr: 'सलग ३ दिवस अभ्यास केला!',
    descriptionEn: 'Studied 3 days in a row!',
    icon: '🔥',
    unlocked: false,
    requiredStreak: 3,
  },
  {
    id: 'quiz_star',
    titleMr: 'क्विझ स्टार ⭐',
    titleEn: 'Quiz Star ⭐',
    descriptionMr: 'क्विझ मध्ये ९०% पेक्षा जास्त गुण मिळाले!',
    descriptionEn: 'Scored over 90% in a math quiz!',
    icon: '⭐',
    unlocked: false,
    requiredStars: 10,
  },
  {
    id: 'math_genius',
    titleMr: 'गणित तज्ज्ञ 👑',
    titleEn: 'Math Genius 👑',
    descriptionMr: '१०० पेक्षा जास्त नाणी गोळा केली!',
    descriptionEn: 'Collected over 100 coins!',
    icon: '👑',
    unlocked: false,
    requiredCoins: 100,
  },
];

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'आरव (Aarav)',
  grade: 2,
  avatar: '🐱',
  coins: 45,
  stars: 12,
  dailyStreak: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  level: 2,
  unlockedAvatars: ['🐱', '🐶', '🦊'],
  completedLessons: {
    addition: 5,
    subtraction: 4,
    multiplication: 3,
    division: 2,
    numbers: 6,
    tables: 4,
  },
  todayScore: 25,
  totalQuestionsAnswered: 35,
  correctAnswersCount: 30,
  schoolName: 'जिल्हा परिषद प्राथमिक शाळा',
  dailyGoal: 10,
  todayQuestionsCount: 4,
  dailyChallengeDoneDate: '',
};

const STORAGE_KEY = 'math_mitra_user_profile_v1';
const BADGES_KEY = 'math_mitra_badges_v1';

export function loadUserProfile(): UserProfile {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Check streak
      const today = new Date().toISOString().split('T')[0];
      if (parsed.lastActiveDate !== today) {
        const lastDate = new Date(parsed.lastActiveDate);
        const currentDate = new Date(today);
        const diffDays = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
        if (diffDays === 1) {
          parsed.dailyStreak += 1;
        } else if (diffDays > 1) {
          parsed.dailyStreak = 1;
        }
        parsed.lastActiveDate = today;
        parsed.todayQuestionsCount = 0;
        parsed.todayScore = 0;
      }
      return { ...INITIAL_USER_PROFILE, ...parsed };
    }
  } catch {
    // fallback
  }
  return INITIAL_USER_PROFILE;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export function loadBadges(): Badge[] {
  try {
    const data = localStorage.getItem(BADGES_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    // ignore
  }
  return INITIAL_BADGES;
}

export function saveBadges(badges: Badge[]): void {
  try {
    localStorage.setItem(BADGES_KEY, JSON.stringify(badges));
  } catch {
    // ignore
  }
}
