export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  avatar: string; // emoji or avatar id
  totalStars: number;
  totalWordsTyped: number;
  highestWpm: number;
  completedLessons: Record<string, { stars: number; bestWpm: number; accuracy: number }>;
  unlockedBadges: string[];
  lastActive: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'bronze' | 'silver' | 'gold' | 'diamond';
}

export const ALL_BADGES: Badge[] = [
  {
    id: 'first-step',
    title: 'First Keyboard Sprout',
    description: 'Completed your very first typing lesson!',
    icon: '🌱',
    rarity: 'bronze',
  },
  {
    id: 'home-row-hero',
    title: 'Home Row Hero',
    description: 'Mastered all home row keys without peeking!',
    icon: '🏠',
    rarity: 'silver',
  },
  {
    id: 'accuracy-ace',
    title: '100% Accuracy Ace',
    description: 'Completed a lesson with zero mistakes!',
    icon: '🎯',
    rarity: 'gold',
  },
  {
    id: 'speedy-sprinter',
    title: 'Speedy Sprinter',
    description: 'Reached 20 Words Per Minute!',
    icon: '⚡',
    rarity: 'silver',
  },
  {
    id: 'typing-tornado',
    title: 'Typing Tornado',
    description: 'Reached 35+ Words Per Minute!',
    icon: '🌪️',
    rarity: 'diamond',
  },
  {
    id: 'combo-king',
    title: 'Combo Champion',
    description: 'Achieved a streak of 30 correct keystrokes in a row!',
    icon: '🔥',
    rarity: 'gold',
  },
  {
    id: 'balloon-popper',
    title: 'Balloon Buster',
    description: 'Popped 25 balloons in the Balloon Pop mini-game!',
    icon: '🎈',
    rarity: 'silver',
  },
  {
    id: 'storyteller',
    title: 'Storyteller Star',
    description: 'Finished typing a full silly elementary story!',
    icon: '📖',
    rarity: 'gold',
  },
  {
    id: 'star-collector',
    title: 'Superstar Typer',
    description: 'Collected 15 or more shiny stars!',
    icon: '⭐',
    rarity: 'diamond',
  },
];

export const AVATAR_OPTIONS = [
  { id: 'dino', emoji: '🦖', label: 'Dino Typer' },
  { id: 'astro-cat', emoji: '🐱‍🚀', label: 'Astro Cat' },
  { id: 'robot', emoji: '🤖', label: 'Bot Buddy' },
  { id: 'fox', emoji: '🦊', label: 'Speed Fox' },
  { id: 'panda', emoji: '🐼', label: 'Panda Key' },
  { id: 'bunny', emoji: '🐰', label: 'Swift Bunny' },
  { id: 'lion', emoji: '🦁', label: 'Roar Star' },
  { id: 'unicorn', emoji: '🦄', label: 'Sparkle' },
];

const STORAGE_KEY = 'keysprout_student_profile_v1';

export function getStudentProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Fallback
  }

  // Default kid profile
  const defaultProfile: StudentProfile = {
    id: 'student-1',
    name: 'Leo',
    grade: 'Grade 2',
    avatar: '🦖',
    totalStars: 4,
    totalWordsTyped: 48,
    highestWpm: 18,
    completedLessons: {
      'u1-l1': { stars: 3, bestWpm: 16, accuracy: 98 },
    },
    unlockedBadges: ['first-step'],
    lastActive: new Date().toISOString(),
  };

  saveStudentProfile(defaultProfile);
  return defaultProfile;
}

export function saveStudentProfile(profile: StudentProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota
  }
}

export function recordLessonResult(
  lessonId: string,
  wpm: number,
  accuracy: number,
  stars: number,
  wordsCount: number
): { profile: StudentProfile; newBadges: Badge[] } {
  const profile = getStudentProfile();
  const existing = profile.completedLessons[lessonId];
  const prevStars = existing ? existing.stars : 0;

  // Net stars gained
  const starsGained = Math.max(0, stars - prevStars);
  profile.totalStars += starsGained;
  profile.totalWordsTyped += wordsCount;
  if (wpm > profile.highestWpm) {
    profile.highestWpm = wpm;
  }

  profile.completedLessons[lessonId] = {
    stars: Math.max(stars, prevStars),
    bestWpm: Math.max(wpm, existing ? existing.bestWpm : 0),
    accuracy: Math.max(accuracy, existing ? existing.accuracy : 0),
  };

  const newBadges: Badge[] = [];

  // Check badges
  const awardBadge = (badgeId: string) => {
    if (!profile.unlockedBadges.includes(badgeId)) {
      profile.unlockedBadges.push(badgeId);
      const b = ALL_BADGES.find((x) => x.id === badgeId);
      if (b) newBadges.push(b);
    }
  };

  awardBadge('first-step');
  if (accuracy === 100) awardBadge('accuracy-ace');
  if (wpm >= 20) awardBadge('speedy-sprinter');
  if (wpm >= 35) awardBadge('typing-tornado');
  if (profile.totalStars >= 15) awardBadge('star-collector');
  if (lessonId.startsWith('u4-')) awardBadge('storyteller');
  if (
    profile.completedLessons['u1-l1'] &&
    profile.completedLessons['u1-l2'] &&
    profile.completedLessons['u1-l3'] &&
    profile.completedLessons['u1-l4'] &&
    profile.completedLessons['u1-l5']
  ) {
    awardBadge('home-row-hero');
  }

  saveStudentProfile(profile);
  return { profile, newBadges };
}
