import { motion } from 'framer-motion';
import { 
  Trophy, Award, Star, Crown, Zap,
  Lock, CheckCircle, Target, TrendingUp
} from 'lucide-react';
import { achievements } from '../data/mockData';
import { useUserStore, useAchievementStore } from '../stores';
import { Card } from '../components/common/Card';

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

const categoryColors: Record<string, string> = {
  streak: 'from-orange-500 to-red-500',
  learning: 'from-blue-500 to-cyan-500',
  social: 'from-purple-500 to-pink-500',
  mastery: 'from-yellow-500 to-amber-500',
};

const leaderboard = [
  { rank: 1, username: '学霸小喵', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', level: 25, xp: 12500 },
  { rank: 2, username: '英语爱好者', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', level: 22, xp: 11200 },
  { rank: 3, username: '日语学习酱', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', level: 20, xp: 9800 },
  { rank: 4, username: '韩语追梦人', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', level: 18, xp: 8900 },
  { rank: 5, username: '语言探险家', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', level: 15, xp: 7200 },
];

export default function AchievementsPage() {
  const { user, isAuthenticated } = useUserStore();
  const { achievements: userAchievements } = useAchievementStore();

  const unlockedCount = userAchievements.filter(a => a.unlocked).length;
  const totalAchievements = achievements.length;
  const progress = Math.round((unlockedCount / totalAchievements) * 100);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto space-y-8"
    >
      <motion.div variants={item}>
        <h1 className="text-4xl font-bold mb-4">
          成就 <span className="gradient-text">中心</span>
        </h1>
        <p className="text-text-secondary text-lg">
          解锁徽章，提升等级，成为学习达人
        </p>
      </motion.div>

      {isAuthenticated && user && (
        <motion.div variants={item}>
          <Card className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-highlight to-accent flex items-center justify-center">
                  <Crown size={48} className="text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-highlight text-white text-sm font-bold rounded-full">
                  Lv.{user.level}
                </div>
                <div className="absolute -top-2 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                  <Star size={20} className="text-white" fill="currentColor" />
                </div>
              </motion.div>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold mb-2">{user.username}</h2>
                <p className="text-text-secondary mb-4">
                  {user.experience} / {user.level * 500} XP
                </p>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden max-w-md mx-auto md:mx-0">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(user.experience % 500) / 5}%` }}
                    className="h-full bg-gradient-to-r from-highlight to-success rounded-full"
                  />
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-highlight">{user.streak}</p>
                  <p className="text-sm text-text-secondary">连续天数</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-success">{unlockedCount}</p>
                  <p className="text-sm text-text-secondary">已解锁</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-500">{progress}%</p>
                  <p className="text-sm text-text-secondary">完成度</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <motion.div variants={item}>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Trophy className="text-yellow-500" />
          成就徽章墙
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {userAchievements.map((achievement, index) => {
            const colorClass = categoryColors[achievement.category];
            const Icon = Zap;

            return (
              <motion.div
                key={achievement.id}
                variants={item}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative group"
              >
                <Card className={`p-4 text-center ${achievement.unlocked ? '' : 'opacity-50'}`}>
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${achievement.unlocked ? colorClass : 'from-gray-500 to-gray-600'} flex items-center justify-center relative`}>
                    {achievement.unlocked ? (
                      <Icon size={28} className="text-white" />
                    ) : (
                      <Lock size={24} className="text-gray-400" />
                    )}
                    {achievement.unlocked && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                        <CheckCircle size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                  <h4 className="font-bold text-sm mb-1">{achievement.title}</h4>
                  <p className="text-xs text-text-secondary">{achievement.description}</p>
                  <p className="text-xs text-highlight mt-2">+{achievement.reward} XP</p>
                </Card>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/80 rounded-2xl flex items-center justify-center p-4 z-10"
                >
                  <div className="text-center">
                    <p className="font-bold mb-2">{achievement.title}</p>
                    <p className="text-sm text-text-secondary">{achievement.description}</p>
                    <p className="text-xs text-highlight mt-2">奖励: {achievement.reward} XP</p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div variants={item}>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="text-success" />
          学习排行榜
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Crown className="text-yellow-500" />
              今日排行
            </h3>
            <div className="space-y-3">
              {leaderboard.map((user, index) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${
                    index < 3 ? 'bg-highlight/10 border border-highlight/20' : 'bg-white/5'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                    index === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700' :
                    'bg-accent'
                  }`}>
                    {user.rank}
                  </div>
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{user.username}</p>
                    <p className="text-xs text-text-secondary">Lv.{user.level}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-highlight">{user.xp.toLocaleString()}</p>
                    <p className="text-xs text-text-secondary">XP</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Award className="text-purple-500" />
              等级称号
            </h3>
            <div className="space-y-4">
              {[
                { level: 1, title: '语言新手', minXP: 0, color: 'from-gray-400 to-gray-500' },
                { level: 5, title: '词汇学徒', minXP: 2000, color: 'from-blue-400 to-blue-500' },
                { level: 10, title: '语法学徒', minXP: 5000, color: 'from-green-400 to-green-500' },
                { level: 15, title: '口语学者', minXP: 7500, color: 'from-purple-400 to-purple-500' },
                { level: 20, title: '语言达人', minXP: 10000, color: 'from-orange-400 to-orange-500' },
                { level: 25, title: '语言大师', minXP: 12500, color: 'from-yellow-400 to-amber-500' },
              ].map((rank) => {
                const isUnlocked = (user?.level || 0) >= rank.level;
                return (
                  <div
                    key={rank.level}
                    className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                      isUnlocked ? 'bg-white/10 border border-white/20' : 'bg-white/5 opacity-50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${rank.color} flex items-center justify-center`}>
                      <span className="font-bold">{rank.level}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium flex items-center gap-2">
                        {rank.title}
                        {isUnlocked && <CheckCircle size={16} className="text-success" />}
                      </p>
                      <p className="text-xs text-text-secondary">{rank.minXP.toLocaleString()} XP</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <Card className="bg-gradient-to-r from-accent/30 to-secondary/30 p-8 text-center">
          <Target size={48} className="mx-auto mb-4 text-highlight" />
          <h3 className="text-2xl font-bold mb-4">挑战自我，赢取奖励</h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            完成每周挑战任务，解锁限定徽章和额外经验值奖励
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="glass px-6 py-3 rounded-xl">
              <p className="font-bold">本周挑战</p>
              <p className="text-sm text-text-secondary">学习100个单词</p>
            </div>
            <div className="glass px-6 py-3 rounded-xl">
              <p className="font-bold">奖励</p>
              <p className="text-sm text-highlight">+500 XP + 限定徽章</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
