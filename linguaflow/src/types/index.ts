export interface User {
  id: string;
  email: string;
  username: string;
  avatar: string;
  nativeLanguage: string;
  learningLanguages: LearningLanguage[];
  level: number;
  experience: number;
  streak: number;
  achievements: string[];
  vipStatus: 'free' | 'monthly' | 'yearly';
  joinDate: string;
  lastActive?: string;
}

export interface LearningLanguage {
  language: 'english' | 'japanese' | 'korean';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  progress: number;
}

export interface Course {
  id: string;
  language: 'english' | 'japanese' | 'korean';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  title: string;
  description: string;
  lessons: Lesson[];
  totalDuration: number;
  thumbnail: string;
}

export interface Lesson {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  content: LessonContent;
  duration: number;
  experienceReward: number;
}

export interface LessonContent {
  question?: string;
  options?: string[];
  correctAnswer?: string;
  word?: string;
  translation?: string;
  pronunciation?: string;
  example?: string;
  audioUrl?: string;
}

export interface LearningProgress {
  userId: string;
  language: string;
  level: string;
  lessonsCompleted: string[];
  wordsLearned: number;
  accuracy: number;
  totalTime: number;
  lastActive: string;
  dailyGoal: number;
  dailyProgress: number;
  weeklyData: DailyRecord[];
}

export interface DailyRecord {
  date: string;
  minutesLearned: number;
  wordsLearned: number;
  exercisesCompleted: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'learning' | 'social' | 'mastery';
  requirement: number;
  reward: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  likes: number;
  comments: number;
  language: string;
  createdAt: string;
  liked: boolean;
}

export interface DailyTask {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  description: string;
  xpReward: number;
  completed: boolean;
  language: string;
}
