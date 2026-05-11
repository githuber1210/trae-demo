# 多语种在线教育平台 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        UI[React组件库]
        ST[状态管理/Zustand]
        RT[路由管理/React Router]
    end

    subgraph 业务层
        LC[学习模块控制器]
        US[用户服务]
        PS[进度服务]
        CS[社区服务]
        AS[成就服务]
        RS[推荐服务]
    end

    subgraph 数据层
        API[API接口层]
        LS[LocalStorage存储]
        CT[课程数据]
        UD[用户数据]
        MD[模拟数据]
    end

    UI --> ST
    ST --> LC
    ST --> US
    ST --> PS
    LC --> API
    US --> API
    PS --> API
    API --> LS
    API --> CT
    API --> UD
    API --> MD
    CS --> API
    AS --> API
    RS --> API
```

## 2. 技术选型

| 技术类别 | 技术栈 | 版本 |
|----------|--------|------|
| 框架 | React | 18.x |
| 构建工具 | Vite | 5.x |
| 路由 | React Router DOM | 6.x |
| 状态管理 | Zustand | 4.x |
| 样式 | Tailwind CSS | 3.x |
| 动画 | Framer Motion | 11.x |
| 图标 | Lucide React | 最新 |
| 图表 | Recharts | 2.x |

## 3. 路由定义

| 路由路径 | 页面名称 | 描述 |
|----------|----------|------|
| `/` | 首页仪表盘 | 学习概览、每日任务、快速入口 |
| `/courses` | 课程中心 | 语言选择、课程列表、课程详情 |
| `/learn/:module` | 学习模块 | 单词记忆、语法练习、口语跟读、听力训练 |
| `/progress` | 进度追踪 | 学习日历、统计数据、知识点掌握 |
| `/community` | 社区中心 | 动态流、话题讨论、学习小组 |
| `/achievements` | 成就中心 | 徽章墙、等级称号、排行榜 |
| `/profile` | 用户中心 | 个人资料、学习设置、VIP管理 |
| `/login` | 登录页面 | 用户登录表单 |
| `/register` | 注册页面 | 用户注册表单 |

## 4. 页面结构

```
src/
├── components/          # 可复用组件
│   ├── common/         # 通用组件 (Button, Card, Modal等)
│   ├── layout/        # 布局组件 (Sidebar, Header等)
│   ├── learning/      # 学习相关组件
│   └── community/     # 社区相关组件
├── pages/             # 页面组件
├── stores/            # Zustand状态管理
├── hooks/             # 自定义Hooks
├── utils/             # 工具函数
├── data/              # 模拟数据
└── styles/            # 全局样式
```

## 5. 数据模型

### 5.1 用户数据模型

```typescript
interface User {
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
}
```

### 5.2 课程数据模型

```typescript
interface Course {
  id: string;
  language: 'english' | 'japanese' | 'korean';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  title: string;
  description: string;
  lessons: Lesson[];
  totalDuration: number;
  thumbnail: string;
}

interface Lesson {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  content: any;
  duration: number;
  experienceReward: number;
}
```

### 5.3 学习进度模型

```typescript
interface LearningProgress {
  oduluserId: string;
  language: string;
  level: string;
  lessonsCompleted: string[];
  wordsLearned: number;
  accuracy: number;
  totalTime: number;
  lastActive: string;
  dailyGoal: number;
  dailyProgress: number;
}
```

### 5.4 成就数据模型

```typescript
interface Achievement {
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
```

## 6. 核心功能实现

### 6.1 用户系统
- 邮箱注册/登录 (表单验证)
- LocalStorage 存储用户会话
- 多语言学习进度同步

### 6.2 学习模块
- **单词记忆**：闪卡翻转、记忆曲线复习、智能选词
- **语法练习**：选择题、填空题、句子改错
- **口语跟读**：录音回放、发音评分、对比波形
- **听力训练**：音频播放、听写练习、选择题

### 6.3 进度追踪
- 每日学习目标与完成率
- 学习日历热力图
- 知识点掌握度雷达图
- 学习时长统计

### 6.4 个性化推荐
- 基于能力测试的课程推荐
- 基于学习弱项的强化练习
- 基于学习习惯的时间提醒

### 6.5 社区系统
- 学习动态发布
- 话题点赞与评论
- 学习小组功能

### 6.6 成就系统
- 学习天数徽章
- 词汇量里程碑
- 准确率成就
- 社区互动奖励

## 7. 性能优化

- React.lazy + Suspense 路由级代码分割
- 组件级别的 memoization
- 虚拟列表优化长列表渲染
- 图片懒加载与占位符
- 防抖节流优化频繁操作

## 8. 无障碍设计

- 语义化HTML标签
- ARIA标签支持
- 键盘导航支持
- 足够的颜色对比度
- 焦点状态可见性
