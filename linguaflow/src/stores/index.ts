import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, LearningProgress, DailyTask, CommunityPost, Achievement } from '../types';
import { achievements as initialAchievements, dailyTasks as initialTasks } from '../data/mockData';

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProgress: (progress: Partial<LearningProgress>) => void;
  addExperience: (xp: number) => void;
  completeTask: (taskId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  updateStreak: () => void;
}

const defaultUser: User = {
  id: '',
  email: '',
  username: '',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  nativeLanguage: 'chinese',
  learningLanguages: [{ language: 'english', level: 'A1', progress: 0 }],
  level: 1,
  experience: 0,
  streak: 0,
  achievements: [],
  vipStatus: 'free',
  joinDate: new Date().toISOString()
};

const defaultProgress: LearningProgress = {
  userId: '',
  language: 'english',
  level: 'A1',
  lessonsCompleted: [],
  wordsLearned: 0,
  accuracy: 0,
  totalTime: 0,
  lastActive: new Date().toISOString(),
  dailyGoal: 30,
  dailyProgress: 0,
  weeklyData: []
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const storedUsers = localStorage.getItem('linguaflow_users');
        const users = storedUsers ? JSON.parse(storedUsers) : [];
        const user = users.find((u: any) => u.email === email && u.password === password);
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ user: userWithoutPassword, isAuthenticated: true });
          return true;
        }
        return false;
      },

      register: async (email: string, username: string, password: string) => {
        const storedUsers = localStorage.getItem('linguaflow_users');
        const users = storedUsers ? JSON.parse(storedUsers) : [];
        
        if (users.find((u: any) => u.email === email)) {
          return false;
        }

        const newUser = {
          ...defaultUser,
          id: `user-${Date.now()}`,
          email,
          username,
          password,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
        };

        users.push(newUser);
        localStorage.setItem('linguaflow_users', JSON.stringify(users));

        const { password: _, ...userWithoutPassword } = newUser;
        set({ user: userWithoutPassword, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProgress: (progress: Partial<LearningProgress>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...progress } as User });
        }
      },

      addExperience: (xp: number) => {
        const { user } = get();
        if (user) {
          const newExp = user.experience + xp;
          const newLevel = Math.floor(newExp / 500) + 1;
          set({ user: { ...user, experience: newExp, level: newLevel } as User });
        }
      },

      completeTask: (taskId: string) => {
        const { user } = get();
        if (user) {
          const completedTasks = [...(user.achievements || [])];
          if (!completedTasks.includes(taskId)) {
            completedTasks.push(taskId);
            set({ user: { ...user, achievements: completedTasks } as User });
          }
        }
      },

      unlockAchievement: (achievementId: string) => {
        const { user } = get();
        if (user) {
          const achievements = [...(user.achievements || [])];
          if (!achievements.includes(achievementId)) {
            achievements.push(achievementId);
            const achievement = initialAchievements.find(a => a.id === achievementId);
            if (achievement) {
              set({ 
                user: { 
                  ...user, 
                  achievements, 
                  experience: user.experience + achievement.reward 
                } as User 
              });
            }
          }
        }
      },

      updateStreak: () => {
        const { user } = get();
        if (user) {
          const lastActive = new Date(user.lastActive || user.joinDate);
          const today = new Date();
          const diffDays = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));
          
          if (diffDays <= 1) {
            set({ user: { ...user, streak: user.streak + 1 } as User });
          } else {
            set({ user: { ...user, streak: 1 } as User });
          }
        }
      }
    }),
    {
      name: 'linguaflow-user'
    }
  )
);

interface LearningStore {
  progress: LearningProgress;
  currentLesson: number;
  setCurrentLesson: (lesson: number) => void;
  completeLesson: (lessonId: string) => void;
  addWordsLearned: (count: number) => void;
  updateAccuracy: (accuracy: number) => void;
  addTime: (minutes: number) => void;
}

export const useLearningStore = create<LearningStore>()(
  persist(
    (set, get) => ({
      progress: defaultProgress,
      currentLesson: 0,

      setCurrentLesson: (lesson: number) => set({ currentLesson: lesson }),

      completeLesson: (lessonId: string) => {
        const { progress } = get();
        if (!progress.lessonsCompleted.includes(lessonId)) {
          set({
            progress: {
              ...progress,
              lessonsCompleted: [...progress.lessonsCompleted, lessonId],
              lastActive: new Date().toISOString()
            }
          });
        }
      },

      addWordsLearned: (count: number) => {
        const { progress } = get();
        set({
          progress: {
            ...progress,
            wordsLearned: progress.wordsLearned + count,
            dailyProgress: progress.dailyProgress + count
          }
        });
      },

      updateAccuracy: (accuracy: number) => {
        const { progress } = get();
        set({
          progress: {
            ...progress,
            accuracy: (progress.accuracy + accuracy) / 2
          }
        });
      },

      addTime: (minutes: number) => {
        const { progress } = get();
        set({
          progress: {
            ...progress,
            totalTime: progress.totalTime + minutes
          }
        });
      }
    }),
    {
      name: 'linguaflow-progress'
    }
  )
);

interface CommunityStore {
  posts: CommunityPost[];
  addPost: (content: string, language: string) => void;
  likePost: (postId: string) => void;
  deletePost: (postId: string) => void;
}

export const useCommunityStore = create<CommunityStore>()(
  persist(
    (set, get) => ({
      posts: [],

      addPost: (content: string, language: string) => {
        const user = useUserStore.getState().user;
        if (user) {
          const newPost: CommunityPost = {
            id: `post-${Date.now()}`,
            userId: user.id,
            username: user.username,
            avatar: user.avatar,
            content,
            likes: 0,
            comments: 0,
            language,
            createdAt: new Date().toISOString(),
            liked: false
          };
          set({ posts: [newPost, ...get().posts] });
        }
      },

      likePost: (postId: string) => {
        set({
          posts: get().posts.map(post =>
            post.id === postId
              ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
              : post
          )
        });
      },

      deletePost: (postId: string) => {
        set({ posts: get().posts.filter(post => post.id !== postId) });
      }
    }),
    {
      name: 'linguaflow-community'
    }
  )
);

interface TaskStore {
  tasks: DailyTask[];
  completeTask: (taskId: string) => void;
  resetTasks: () => void;
}

export const useTaskStore = create<TaskStore>()((set, get) => ({
  tasks: initialTasks,

  completeTask: (taskId: string) => {
    set({
      tasks: get().tasks.map(task =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    });
  },

  resetTasks: () => {
    set({ tasks: initialTasks });
  }
}));

interface AchievementStore {
  achievements: Achievement[];
  unlockAchievement: (achievementId: string) => void;
  checkAchievements: (stats: { lessonsCompleted: number; wordsLearned: number; streak: number }) => void;
}

export const useAchievementStore = create<AchievementStore>()((set, get) => ({
  achievements: initialAchievements,

  unlockAchievement: (achievementId: string) => {
    set({
      achievements: get().achievements.map(achievement =>
        achievement.id === achievementId
          ? { ...achievement, unlocked: true, unlockedAt: new Date().toISOString() }
          : achievement
      )
    });
  },

  checkAchievements: (stats) => {
    const { achievements } = get();
    achievements.forEach(achievement => {
      if (!achievement.unlocked) {
        if (achievement.category === 'learning' && stats.lessonsCompleted >= achievement.requirement) {
          get().unlockAchievement(achievement.id);
          useUserStore.getState().unlockAchievement(achievement.id);
        }
        if (achievement.category === 'mastery' && stats.wordsLearned >= achievement.requirement) {
          get().unlockAchievement(achievement.id);
          useUserStore.getState().unlockAchievement(achievement.id);
        }
        if (achievement.category === 'streak' && stats.streak >= achievement.requirement) {
          get().unlockAchievement(achievement.id);
          useUserStore.getState().unlockAchievement(achievement.id);
        }
      }
    });
  }
}));
