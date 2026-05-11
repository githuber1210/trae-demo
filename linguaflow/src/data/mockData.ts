import type { Course, Achievement, CommunityPost, DailyTask } from '../types';

export const courses: Course[] = [
  {
    id: 'en-a1',
    language: 'english',
    level: 'A1',
    title: '英语入门：从零开始',
    description: '掌握基础英语词汇和日常用语，开启你的英语学习之旅',
    totalDuration: 120,
    thumbnail: 'https://images.unsplash.com/photo-1546961342-ea5f60b193f7?w=400&h=300&fit=crop',
    lessons: [
      {
        id: 'en-a1-1',
        title: '基础问候语',
        type: 'vocabulary',
        duration: 15,
        experienceReward: 20,
        content: {
          word: 'Hello',
          translation: '你好',
          pronunciation: '/həˈloʊ/',
          example: 'Hello, how are you?'
        }
      },
      {
        id: 'en-a1-2',
        title: '自我介绍',
        type: 'grammar',
        duration: 20,
        experienceReward: 25,
        content: {
          question: '请选择正确的be动词形式：I ___ a student.',
          options: ['am', 'is', 'are', 'be'],
          correctAnswer: 'am'
        }
      },
      {
        id: 'en-a1-3',
        title: '数字1-10',
        type: 'vocabulary',
        duration: 15,
        experienceReward: 20,
        content: {
          word: 'One, Two, Three',
          translation: '一、二、三',
          pronunciation: '/wʌn/ /tuː/ /θriː/',
          example: 'I have three apples.'
        }
      },
      {
        id: 'en-a1-4',
        title: '日常对话练习',
        type: 'speaking',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '跟读练习：Nice to meet you!',
          audioUrl: '',
          example: 'Nice to meet you!'
        }
      },
      {
        id: 'en-a1-5',
        title: '基础听力理解',
        type: 'listening',
        duration: 20,
        experienceReward: 25,
        content: {
          question: '听对话，选择正确的答案：What is his name?',
          options: ['John', 'Mike', 'Tom', 'Bob'],
          correctAnswer: 'John',
          audioUrl: ''
        }
      }
    ]
  },
  {
    id: 'en-a2',
    language: 'english',
    level: 'A2',
    title: '英语初级：日常交流',
    description: '扩展词汇量，学习日常交流所需的语法结构',
    totalDuration: 180,
    thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop',
    lessons: [
      {
        id: 'en-a2-1',
        title: '现在时态',
        type: 'grammar',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '选择正确的时态：She ___ to school every day.',
          options: ['go', 'goes', 'going', 'went'],
          correctAnswer: 'goes'
        }
      },
      {
        id: 'en-a2-2',
        title: '食物与餐饮',
        type: 'vocabulary',
        duration: 20,
        experienceReward: 25,
        content: {
          word: 'Breakfast',
          translation: '早餐',
          pronunciation: '/ˈbrekfəst/',
          example: 'I eat breakfast at 7 o\'clock.'
        }
      },
      {
        id: 'en-a2-3',
        title: '过去时态入门',
        type: 'grammar',
        duration: 30,
        experienceReward: 35,
        content: {
          question: '将句子改为过去式：I play soccer yesterday.',
          options: ['I played soccer.', 'I plays soccer.', 'I playing soccer.', 'I play soccer.'],
          correctAnswer: 'I played soccer.'
        }
      },
      {
        id: 'en-a2-4',
        title: '日常情景对话',
        type: 'speaking',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '跟读练习：Could you help me, please?',
          example: 'Could you help me, please?'
        }
      },
      {
        id: 'en-a2-5',
        title: '购物场景听力',
        type: 'listening',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '听对话，回答：How much is the shirt?',
          options: ['$10', '$20', '$30', '$40'],
          correctAnswer: '$20',
          audioUrl: ''
        }
      }
    ]
  },
  {
    id: 'ja-a1',
    language: 'japanese',
    level: 'A1',
    title: '日语入门：五十音图',
    description: '从日语假名开始，掌握日语发音和基础词汇',
    totalDuration: 150,
    thumbnail: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop',
    lessons: [
      {
        id: 'ja-a1-1',
        title: 'あ行假名',
        type: 'vocabulary',
        duration: 20,
        experienceReward: 25,
        content: {
          word: 'あいうえお',
          translation: '元音あ行',
          pronunciation: 'a i u e o',
          example: 'あさは あおい そらを みます。(早上看蓝色的天空)'
        }
      },
      {
        id: 'ja-a1-2',
        title: '基本问候',
        type: 'vocabulary',
        duration: 20,
        experienceReward: 25,
        content: {
          word: 'おはようございます',
          translation: '早上好',
          pronunciation: 'ohayou gozaimasu',
          example: 'おはようございます、先生。'
        }
      },
      {
        id: 'ja-a1-3',
        title: '自我介绍语法',
        type: 'grammar',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '填空：わたし___がくせんです。',
          options: ['は', 'が', 'の', 'に'],
          correctAnswer: 'は'
        }
      },
      {
        id: 'ja-a1-4',
        title: '数字和时间',
        type: 'vocabulary',
        duration: 25,
        experienceReward: 30,
        content: {
          word: 'いち に さん',
          translation: '一 二 三',
          pronunciation: 'ichi ni san',
          example: 'にじに じゅうごふんです。(现在是二点二十五分)'
        }
      },
      {
        id: 'ja-a1-5',
        title: '日常会话',
        type: 'speaking',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '跟读练习：はじめまして、よろしくおねがいします。',
          example: 'はじめまして、よろしくおねがいします。'
        }
      }
    ]
  },
  {
    id: 'ko-a1',
    language: 'korean',
    level: 'A1',
    title: '韩语入门：基础发音',
    description: '学习韩语字母表和基础发音规则',
    totalDuration: 140,
    thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop',
    lessons: [
      {
        id: 'ko-a1-1',
        title: '韩语字母表',
        type: 'vocabulary',
        duration: 25,
        experienceReward: 30,
        content: {
          word: 'ㄱ ㄴ ㄷ ㄹ ㅁ',
          translation: '韩语子音基础',
          pronunciation: 'g/n/d/r/m',
          example: '가 나 다 라 마 (韩语字母歌)'
        }
      },
      {
        id: 'ko-a1-2',
        title: '基本问候',
        type: 'vocabulary',
        duration: 20,
        experienceReward: 25,
        content: {
          word: '안녕하세요',
          translation: '你好',
          pronunciation: 'annyeonghaseyo',
          example: '안녕하세요, 만나서 반갑습니다.'
        }
      },
      {
        id: 'ko-a1-3',
        title: '韩语助词',
        type: 'grammar',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '选择正确的助词：저___학생입니다.',
          options: ['은', '는', '이', '가'],
          correctAnswer: '는'
        }
      },
      {
        id: 'ko-a1-4',
        title: '数字1-10',
        type: 'vocabulary',
        duration: 20,
        experienceReward: 25,
        content: {
          word: '하나 둘 셋',
          translation: '一 二 三',
          pronunciation: 'hana dul set',
          example: '사과 세 개 주세요. (请给我三个苹果)'
        }
      },
      {
        id: 'ko-a1-5',
        title: '自我介绍会话',
        type: 'speaking',
        duration: 25,
        experienceReward: 30,
        content: {
          question: '跟读练习：저는 한국어를 배우고 있습니다.',
          example: '저는 한국어를 배우고 있습니다.'
        }
      }
    ]
  },
  {
    id: 'en-b1',
    language: 'english',
    level: 'B1',
    title: '英语中级：流畅表达',
    description: '提升口语和写作能力，能够进行较为复杂的交流',
    totalDuration: 240,
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    lessons: [
      {
        id: 'en-b1-1',
        title: '现在完成时',
        type: 'grammar',
        duration: 30,
        experienceReward: 35,
        content: {
          question: '选择正确的时态：I ___ here since 2020.',
          options: ['live', 'lived', 'have lived', 'am living'],
          correctAnswer: 'have lived'
        }
      },
      {
        id: 'en-b1-2',
        title: '条件从句',
        type: 'grammar',
        duration: 30,
        experienceReward: 35,
        content: {
          question: '完成句子：If it ___ tomorrow, we will stay home.',
          options: ['rains', 'rained', 'will rain', 'is raining'],
          correctAnswer: 'rains'
        }
      },
      {
        id: 'en-b1-3',
        title: '工作相关词汇',
        type: 'vocabulary',
        duration: 25,
        experienceReward: 30,
        content: {
          word: 'Negotiate',
          translation: '谈判、协商',
          pronunciation: '/nɪˈɡoʊʃieɪt/',
          example: 'We need to negotiate a better deal.'
        }
      },
      {
        id: 'en-b1-4',
        title: '会议英语',
        type: 'speaking',
        duration: 30,
        experienceReward: 35,
        content: {
          question: '跟读练习：I would like to propose a new strategy.',
          example: 'I would like to propose a new strategy.'
        }
      },
      {
        id: 'en-b1-5',
        title: '新闻听力',
        type: 'listening',
        duration: 30,
        experienceReward: 35,
        content: {
          question: '听新闻片段，回答：What happened this morning?',
          options: ['A fire', 'An earthquake', 'A flood', 'A storm'],
          correctAnswer: 'An earthquake',
          audioUrl: ''
        }
      }
    ]
  }
];

export const achievements: Achievement[] = [
  {
    id: 'first-step',
    title: '第一步',
    description: '完成你的第一节课程',
    icon: 'Footprints',
    category: 'learning',
    requirement: 1,
    reward: 50,
    unlocked: false
  },
  {
    id: 'week-warrior',
    title: '周冠军',
    description: '连续学习7天',
    icon: 'Flame',
    category: 'streak',
    requirement: 7,
    reward: 100,
    unlocked: false
  },
  {
    id: 'vocab-master',
    title: '词汇大师',
    description: '学习100个新单词',
    icon: 'BookOpen',
    category: 'mastery',
    requirement: 100,
    reward: 200,
    unlocked: false
  },
  {
    id: 'grammar-genius',
    title: '语法天才',
    description: '完成50道语法练习',
    icon: 'Brain',
    category: 'learning',
    requirement: 50,
    reward: 150,
    unlocked: false
  },
  {
    id: 'social-butterfly',
    title: '社交达人',
    description: '在社区发布10条动态',
    icon: 'Users',
    category: 'social',
    requirement: 10,
    reward: 100,
    unlocked: false
  },
  {
    id: 'perfect-score',
    title: '满分达人',
    description: '连续答对10道题',
    icon: 'Trophy',
    category: 'mastery',
    requirement: 10,
    reward: 150,
    unlocked: false
  },
  {
    id: 'month-legend',
    title: '月度传奇',
    description: '连续学习30天',
    icon: 'Crown',
    category: 'streak',
    requirement: 30,
    reward: 500,
    unlocked: false
  },
  {
    id: 'polyglot',
    title: '多语言达人',
    description: '同时学习3种语言',
    icon: 'Globe',
    category: 'learning',
    requirement: 3,
    reward: 300,
    unlocked: false
  },
  {
    id: 'early-bird',
    title: '早起鸟',
    description: '早上6点前开始学习',
    icon: 'Sunrise',
    category: 'streak',
    requirement: 1,
    reward: 50,
    unlocked: false
  },
  {
    id: 'night-owl',
    title: '夜猫子',
    description: '晚上11点后完成学习',
    icon: 'Moon',
    category: 'streak',
    requirement: 1,
    reward: 50,
    unlocked: false
  },
  {
    id: 'speed-demon',
    title: '速度达人',
    description: '在1分钟内完成5道题',
    icon: 'Zap',
    category: 'mastery',
    requirement: 5,
    reward: 100,
    unlocked: false
  },
  {
    id: 'listening-pro',
    title: '听力专家',
    description: '完成20个听力练习',
    icon: 'Headphones',
    category: 'learning',
    requirement: 20,
    reward: 150,
    unlocked: false
  }
];

export const communityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    userId: 'user-1',
    username: '英语爱好者',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    content: '终于完成英语B1课程了！感觉自己的听力和口语进步了很多。大家有什么学习英语的好方法吗？',
    likes: 128,
    comments: 23,
    language: 'english',
    createdAt: '2026-05-10T10:30:00Z',
    liked: false
  },
  {
    id: 'post-2',
    userId: 'user-2',
    username: '日语学习酱',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    content: '分享一个记日语汉字的小技巧：把汉字写在纸上，然后遮住，一遍遍练习，比单纯的抄写有效多了！',
    likes: 256,
    comments: 45,
    language: 'japanese',
    createdAt: '2026-05-10T08:15:00Z',
    liked: true
  },
  {
    id: 'post-3',
    userId: 'user-3',
    username: '韩语追梦人',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: '学习韩语3个月了，终于可以听懂一些简单的对话了！给大家推荐几部韩剧，对学习日常用语很有帮助。',
    likes: 89,
    comments: 15,
    language: 'korean',
    createdAt: '2026-05-09T15:45:00Z',
    liked: false
  },
  {
    id: 'post-4',
    userId: 'user-4',
    username: '语言探险家',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    content: '每周三和周五晚上8点，有没有人想一起在线练习口语？可以用这个平台的语言交换功能！',
    likes: 167,
    comments: 52,
    language: 'english',
    createdAt: '2026-05-09T12:00:00Z',
    liked: false
  },
  {
    id: 'post-5',
    userId: 'user-5',
    username: '学霸小喵',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    content: '🎉 打卡第100天！每天坚持学习30分钟，积少成多就是这个道理。大家一起加油！',
    likes: 345,
    comments: 67,
    language: 'japanese',
    createdAt: '2026-05-08T20:30:00Z',
    liked: true
  }
];

export const dailyTasks: DailyTask[] = [
  {
    id: 'task-1',
    title: '今日单词',
    type: 'vocabulary',
    description: '学习10个新单词',
    xpReward: 50,
    completed: false,
    language: 'english'
  },
  {
    id: 'task-2',
    title: '语法练习',
    type: 'grammar',
    description: '完成5道语法题',
    xpReward: 40,
    completed: false,
    language: 'english'
  },
  {
    id: 'task-3',
    title: '口语跟读',
    type: 'speaking',
    description: '跟读3个句子',
    xpReward: 30,
    completed: false,
    language: 'english'
  },
  {
    id: 'task-4',
    title: '听力训练',
    type: 'listening',
    description: '完成1个听力练习',
    xpReward: 35,
    completed: false,
    language: 'english'
  }
];
