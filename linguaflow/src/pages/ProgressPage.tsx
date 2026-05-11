import { motion } from 'framer-motion';
import { 
  Calendar, TrendingUp, Clock, Target, Award,
  BookOpen, PenTool, Mic, Headphones, BarChart3
} from 'lucide-react';
import { useUserStore, useLearningStore } from '../stores';
import { Card } from '../components/common/Card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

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

export default function ProgressPage() {
  const { user, isAuthenticated } = useUserStore();
  const { progress } = useLearningStore();

  const radarData = [
    { subject: '词汇量', value: Math.min(progress.wordsLearned / 10, 100), fullMark: 100 },
    { subject: '语法', value: progress.accuracy, fullMark: 100 },
    { subject: '听力', value: 65, fullMark: 100 },
    { subject: '口语', value: 45, fullMark: 100 },
    { subject: '阅读', value: 70, fullMark: 100 },
    { subject: '写作', value: 55, fullMark: 100 },
  ];

  const weeklyData = [
    { day: '周一', minutes: 45, words: 12 },
    { day: '周二', minutes: 60, words: 18 },
    { day: '周三', minutes: 30, words: 8 },
    { day: '周四', minutes: 55, words: 15 },
    { day: '周五', minutes: 40, words: 10 },
    { day: '周六', minutes: 70, words: 22 },
    { day: '周日', minutes: 50, words: 14 },
  ];

  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - 34 + i);
    const intensity = Math.random() > 0.3 ? Math.floor(Math.random() * 4) : 0;
    return { date, intensity };
  });

  const skillBreakdown = [
    { icon: BookOpen, label: '词汇掌握', value: Math.min(progress.wordsLearned / 5, 100), color: 'from-blue-500 to-cyan-500' },
    { icon: PenTool, label: '语法准确', value: progress.accuracy, color: 'from-purple-500 to-pink-500' },
    { icon: Headphones, label: '听力理解', value: 75, color: 'from-green-500 to-emerald-500' },
    { icon: Mic, label: '口语表达', value: 55, color: 'from-orange-500 to-red-500' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">请先登录查看学习进度</h2>
        <p className="text-text-secondary">登录后可查看详细的学习统计和分析</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto space-y-8"
    >
      <motion.div variants={item}>
        <h1 className="text-4xl font-bold mb-4">
          学习 <span className="gradient-text">进度追踪</span>
        </h1>
        <p className="text-text-secondary text-lg">
          详细记录你的学习旅程，见证每一次进步
        </p>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
            <Target size={28} />
          </div>
          <p className="text-3xl font-bold mb-1">{user?.streak || 0}</p>
          <p className="text-text-secondary text-sm">连续学习天数</p>
        </Card>

        <Card className="text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <BookOpen size={28} />
          </div>
          <p className="text-3xl font-bold mb-1">{progress.wordsLearned}</p>
          <p className="text-text-secondary text-sm">已学单词</p>
        </Card>

        <Card className="text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Clock size={28} />
          </div>
          <p className="text-3xl font-bold mb-1">{progress.totalTime}</p>
          <p className="text-text-secondary text-sm">学习分钟</p>
        </Card>

        <Card className="text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
            <Award size={28} />
          </div>
          <p className="text-3xl font-bold mb-1">{user?.level || 1}</p>
          <p className="text-text-secondary text-sm">当前等级</p>
        </Card>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="text-highlight" />
            能力雷达图
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a0a0b0', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#a0a0b0', fontSize: 10 }} />
                <Radar
                  name="能力值"
                  dataKey="value"
                  stroke="#e94560"
                  fill="#e94560"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="text-success" />
            学习日历
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
              <div key={day} className="text-center text-xs text-text-secondary py-2">
                {day}
              </div>
            ))}
            {calendarDays.map((day, index) => (
              <div
                key={index}
                className={`aspect-square rounded-md flex items-center justify-center text-xs transition-all cursor-pointer hover:scale-110 ${
                  day.intensity === 0
                    ? 'bg-white/5'
                    : day.intensity === 1
                    ? 'bg-success/30'
                    : day.intensity === 2
                    ? 'bg-success/50'
                    : 'bg-success/80'
                }`}
                title={`${day.date.toLocaleDateString()} - 学习强度: ${day.intensity}`}
              >
                {day.date.getDate()}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-2 mt-4 text-xs text-text-secondary">
            <span>少</span>
            <div className="w-4 h-4 rounded bg-white/5" />
            <div className="w-4 h-4 rounded bg-success/30" />
            <div className="w-4 h-4 rounded bg-success/50" />
            <div className="w-4 h-4 rounded bg-success/80" />
            <span>多</span>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-purple-500" />
            本周学习趋势
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" tick={{ fill: '#a0a0b0', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#a0a0b0', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#16213e',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="minutes" fill="#e94560" radius={[8, 8, 0, 0]} name="学习分钟" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Target className="text-blue-500" />
            技能详情
          </h3>
          <div className="space-y-4">
            {skillBreakdown.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      <span className="font-medium">{skill.label}</span>
                    </div>
                    <span className="font-bold">{skill.value}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">每日学习目标</h3>
          <p className="text-text-secondary mb-6">
            设置你的每日学习目标，保持稳定的学习节奏
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-4 py-2 glass rounded-lg hover:bg-white/10 transition-colors">
              15分钟
            </button>
            <button className="px-4 py-2 bg-highlight rounded-lg">
              30分钟
            </button>
            <button className="px-4 py-2 glass rounded-lg hover:bg-white/10 transition-colors">
              60分钟
            </button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
