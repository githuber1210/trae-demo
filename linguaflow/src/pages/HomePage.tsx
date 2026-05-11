import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Flame, Target, TrendingUp, Clock, BookOpen, 
  Mic, Headphones, PenTool, ArrowRight, Zap
} from 'lucide-react';
import { useUserStore, useTaskStore, useLearningStore } from '../stores';
import { Card } from '../components/common/Card';
import ProgressRing from '../components/common/ProgressRing';
import { communityPosts } from '../data/mockData';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function HomePage() {
  const { user, isAuthenticated } = useUserStore();
  const { tasks } = useTaskStore();
  const { progress } = useLearningStore();

  const completedTasks = tasks.filter(t => t.completed).length;
  const dailyProgress = Math.round((completedTasks / tasks.length) * 100);

  const learningModules = [
    { icon: BookOpen, title: '单词记忆', desc: '智能闪卡复习', color: 'from-blue-500 to-cyan-500', path: '/learn/vocabulary' },
    { icon: PenTool, title: '语法练习', desc: '系统语法训练', color: 'from-purple-500 to-pink-500', path: '/learn/grammar' },
    { icon: Mic, title: '口语跟读', desc: 'AI发音纠正', color: 'from-orange-500 to-red-500', path: '/learn/speaking' },
    { icon: Headphones, title: '听力训练', desc: '沉浸式听力', color: 'from-green-500 to-emerald-500', path: '/learn/listening' },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto space-y-8"
    >
      <motion.div variants={item} className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {isAuthenticated && user ? (
            <>
              欢迎回来，<span className="gradient-text">{user.username}</span>
            </>
          ) : (
            <>
              开始你的 <span className="gradient-text">语言学习之旅</span>
            </>
          )}
        </h1>
        <p className="text-text-secondary text-lg">
          {isAuthenticated 
            ? '继续你的学习，保持每天进步的节奏' 
            : '加入LinguaFlow，探索无限的语言世界'
          }
        </p>
      </motion.div>

      {isAuthenticated && user && (
        <>
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Flame size={28} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">连续学习</p>
                <p className="text-3xl font-bold">{user.streak}</p>
                <p className="text-xs text-text-secondary">天</p>
              </div>
            </Card>

            <Card className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Zap size={28} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">当前等级</p>
                <p className="text-3xl font-bold">Lv.{user.level}</p>
                <p className="text-xs text-text-secondary">{user.experience} XP</p>
              </div>
            </Card>

            <Card className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <BookOpen size={28} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">已学单词</p>
                <p className="text-3xl font-bold">{progress.wordsLearned}</p>
                <p className="text-xs text-text-secondary">个</p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card className="flex flex-col md:flex-row items-center gap-8 p-8">
              <div className="flex-shrink-0">
                <ProgressRing progress={dailyProgress} size={160} strokeWidth={12}>
                  <div className="text-center">
                    <p className="text-4xl font-bold">{dailyProgress}%</p>
                    <p className="text-xs text-text-secondary">完成度</p>
                  </div>
                </ProgressRing>
              </div>
              
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Target className="text-highlight" />
                    今日目标
                  </h3>
                  <span className="text-sm text-text-secondary">
                    {completedTasks}/{tasks.length} 完成
                  </span>
                </div>
                
                <div className="space-y-3">
                  {tasks.map((task, index) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                        task.completed 
                          ? 'bg-success/20 border border-success/30' 
                          : 'bg-white/5 border border-white/10 hover:border-highlight/30'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        task.completed 
                          ? 'bg-success text-white' 
                          : 'bg-highlight/20 text-highlight'
                      }`}>
                        {task.completed ? '✓' : index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-text-secondary">{task.description}</p>
                      </div>
                      <span className="text-sm text-highlight font-medium">+{task.xpReward} XP</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}

      <motion.div variants={item}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="text-success" />
            学习模块
          </h2>
          <Link to="/courses" className="text-highlight hover:underline flex items-center gap-1">
            查看全部 <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningModules.map((module) => {
            const Icon = module.icon;
            return (
              <motion.div
                key={module.title}
                variants={item}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Link to={module.path}>
                  <Card className="h-full overflow-hidden">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{module.title}</h3>
                    <p className="text-sm text-text-secondary">{module.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-highlight text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      开始学习 <ArrowRight size={14} />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div variants={item}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Clock className="text-purple-500" />
            社区动态
          </h2>
          <Link to="/community" className="text-highlight hover:underline flex items-center gap-1">
            查看更多 <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {communityPosts.slice(0, 4).map((post) => (
            <motion.div
              key={post.id}
              variants={item}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full">
                <div className="flex items-start gap-4">
                  <img
                    src={post.avatar}
                    alt={post.username}
                    className="w-12 h-12 rounded-full object-cover border-2 border-highlight/30"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{post.username}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-highlight/20 text-highlight">
                        {post.language.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm mb-3">{post.content}</p>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span>{post.likes} 赞</span>
                      <span>{post.comments} 评论</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {!isAuthenticated && (
        <motion.div variants={item}>
          <Card className="bg-gradient-to-r from-highlight/20 to-accent/20 border-highlight/30 p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">准备好开始学习了吗？</h2>
            <p className="text-text-secondary mb-8 max-w-md mx-auto">
              加入LinguaFlow，与 thousands of learners 一起，开启你的多语言学习之旅
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/register" className="btn-primary">
                立即注册
              </Link>
              <Link to="/courses" className="btn-secondary">
                探索课程
              </Link>
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
