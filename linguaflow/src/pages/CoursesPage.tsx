import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Users, Clock, ChevronRight, BookOpen } from 'lucide-react';
import { courses } from '../data/mockData';
import { Card } from '../components/common/Card';

const languageFilters = [
  { id: 'all', label: '全部', icon: Globe },
  { id: 'english', label: '英语', flag: '🇬🇧' },
  { id: 'japanese', label: '日语', flag: '🇯🇵' },
  { id: 'korean', label: '韩语', flag: '🇰🇷' },
];

const levelFilters = [
  { id: 'all', label: '全部等级' },
  { id: 'A1', label: '入门级' },
  { id: 'A2', label: '初级' },
  { id: 'B1', label: '中级' },
  { id: 'B2', label: '中高级' },
  { id: 'C1', label: '高级' },
];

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

export default function CoursesPage() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto space-y-8"
    >
      <motion.div variants={item}>
        <h1 className="text-4xl font-bold mb-4">
          探索 <span className="gradient-text">课程中心</span>
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          从零基础到流利表达，找到适合你的学习路径
        </p>
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap gap-4">
        {languageFilters.map((filter) => {
          const Icon = filter.icon;
          return (
            <button
              key={filter.id}
              className="flex items-center gap-2 px-4 py-2 glass rounded-full hover:bg-highlight/20 transition-colors"
            >
              {Icon && <Icon size={16} />}
              <span>{filter.label}</span>
              {filter.flag && <span>{filter.flag}</span>}
            </button>
          );
        })}
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap gap-3">
        {levelFilters.map((filter) => (
          <button
            key={filter.id}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:border-highlight/50 transition-colors text-sm"
          >
            {filter.label}
          </button>
        ))}
      </motion.div>

      <motion.div 
        variants={container}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {courses.map((course) => (
          <motion.div key={course.id} variants={item}>
            <Card className="h-full flex flex-col overflow-hidden p-0" hover={true}>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-highlight/90 text-white text-sm font-medium rounded-full">
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/50 backdrop-blur text-white text-sm rounded-full flex items-center gap-1">
                    {course.language === 'english' && '🇬🇧'}
                    {course.language === 'japanese' && '🇯🇵'}
                    {course.language === 'korean' && '🇰🇷'}
                    {course.language.charAt(0).toUpperCase() + course.language.slice(1)}
                  </span>
                </div>
              </div>
              
              <div className="flex-1 p-6 flex flex-col">
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-text-secondary text-sm mb-4 flex-1">
                  {course.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
                  <span className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {course.lessons.length} 课时
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {course.totalDuration} 分钟
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {Math.floor(Math.random() * 1000 + 500)} 在学
                  </span>
                </div>

                <Link
                  to={`/learn/${course.lessons[0].type}`}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  开始学习
                  <ChevronRight size={18} />
                </Link>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={item}>
        <Card className="bg-gradient-to-r from-accent/50 to-secondary/50 p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">找不到合适的课程？</h3>
          <p className="text-text-secondary mb-6">
            告诉我们你想学习的内容，我们会为你定制专属学习计划
          </p>
          <button className="btn-secondary">
            预约定制课程
          </button>
        </Card>
      </motion.div>
    </motion.div>
  );
}
