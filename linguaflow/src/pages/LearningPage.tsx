import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Volume2, RotateCcw, 
  CheckCircle, XCircle, Sparkles, BookOpen, Mic, Headphones
} from 'lucide-react';
import { courses } from '../data/mockData';
import { useLearningStore, useUserStore, useTaskStore } from '../stores';
import Button from '../components/common/Button';

const moduleInfo: Record<string, { title: string; icon: any; color: string; description: string }> = {
  vocabulary: {
    title: '单词记忆',
    icon: BookOpen,
    color: 'from-blue-500 to-cyan-500',
    description: '通过闪卡记忆法，高效掌握新单词'
  },
  grammar: {
    title: '语法练习',
    icon: Sparkles,
    color: 'from-purple-500 to-pink-500',
    description: '系统学习语法规则，强化语言结构'
  },
  speaking: {
    title: '口语跟读',
    icon: Mic,
    color: 'from-orange-500 to-red-500',
    description: '跟读练习，提升发音和语感'
  },
  listening: {
    title: '听力训练',
    icon: Headphones,
    color: 'from-green-500 to-emerald-500',
    description: '沉浸式听力训练，提升理解能力'
  }
};

export default function LearningPage() {
  const { module } = useParams<{ module: string }>();
  const navigate = useNavigate();
  const { addExperience } = useUserStore();
  const { completeTask } = useTaskStore();
  const { completeLesson: saveLesson, addWordsLearned, updateAccuracy } = useLearningStore();

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const moduleData = moduleInfo[module || 'vocabulary'] || moduleInfo.vocabulary;
  const Icon = moduleData.icon;
  
  const allLessons = courses.flatMap(c => c.lessons).filter(l => l.type === module);
  const currentLesson = allLessons[currentLessonIndex];

  const progress = allLessons.length > 0 ? ((currentLessonIndex + 1) / allLessons.length) * 100 : 0;

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
    setShowResult(true);

    const isCorrect = answer === currentLesson?.content.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      addExperience(currentLesson?.experienceReward || 20);
      if (module === 'vocabulary') {
        addWordsLearned(1);
        completeTask('task-1');
      }
      if (module === 'grammar') {
        completeTask('task-2');
      }
      if (module === 'speaking') {
        completeTask('task-3');
      }
      if (module === 'listening') {
        completeTask('task-4');
      }
    }
    updateAccuracy(isCorrect ? 100 : 0);
  };

  const handleNext = () => {
    if (currentLesson) {
      saveLesson(currentLesson.id);
    }

    if (currentLessonIndex < allLessons.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
      setIsFlipped(false);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRetry = () => {
    setCurrentLessonIndex(0);
    setIsFlipped(false);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === ' ' && module === 'vocabulary') {
        setIsFlipped(!isFlipped);
      }
    };
    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [isFlipped, module]);

  if (allLessons.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">该模块暂无课程</h2>
        <Button onClick={() => navigate('/courses')}>返回课程中心</Button>
      </div>
    );
  }

  if (isComplete) {
    const accuracy = Math.round((score / allLessons.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-20"
      >
        <div className="card p-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-success to-emerald-500 flex items-center justify-center">
            <CheckCircle size={48} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">学习完成！</h2>
          <p className="text-text-secondary mb-8">
            你已完成 {allLessons.length} 个课程内容
          </p>
          
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-highlight">{score}</p>
              <p className="text-text-secondary">正确数</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-success">{accuracy}%</p>
              <p className="text-text-secondary">正确率</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-500">
                +{score * (currentLesson?.experienceReward || 20)}
              </p>
              <p className="text-text-secondary">获得经验</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button onClick={handleRetry} variant="secondary">
              <RotateCcw size={18} /> 再学一次
            </Button>
            <Button onClick={() => navigate('/')}>
              返回首页
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          返回
        </button>
        
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${moduleData.color} flex items-center justify-center`}>
            <Icon size={24} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold">{moduleData.title}</h2>
            <p className="text-sm text-text-secondary">
              {currentLessonIndex + 1} / {allLessons.length}
            </p>
          </div>
        </div>

        <div className="w-32">
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-highlight to-success"
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {module === 'vocabulary' && currentLesson?.type === 'vocabulary' && (
          <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="mb-8"
          >
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="relative h-80 cursor-pointer perspective-1000"
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                className="relative w-full h-full"
              >
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${moduleData.color} flex flex-col items-center justify-center p-8 backface-hidden`}>
                  <h3 className="text-5xl font-bold mb-4 text-white">
                    {currentLesson.content.word}
                  </h3>
                  <p className="text-white/80 text-lg mb-6">
                    {currentLesson.content.pronunciation}
                  </p>
                  <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <Volume2 size={24} className="text-white" />
                  </button>
                  <p className="mt-8 text-white/60 text-sm">点击翻转</p>
                </div>

                <div className="absolute inset-0 rounded-3xl bg-secondary border border-white/20 flex flex-col items-center justify-center p-8 backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
                  <h3 className="text-4xl font-bold mb-4 gradient-text">
                    {currentLesson.content.translation}
                  </h3>
                  <p className="text-text-secondary text-lg mb-4">
                    {currentLesson.content.example}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAnswer('known');
                    }}
                    className="mt-4 btn-primary"
                  >
                    认识这个单词
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {(module === 'grammar' || module === 'listening') && currentLesson && (
          <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="mb-8"
          >
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6">
                {currentLesson.content.question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentLesson.content.options?.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect = option === currentLesson.content.correctAnswer;
                  let bgClass = 'bg-white/5 hover:bg-white/10';
                  
                  if (showResult) {
                    if (isCorrect) {
                      bgClass = 'bg-success/30 border-success';
                    } else if (isSelected && !isCorrect) {
                      bgClass = 'bg-highlight/30 border-highlight';
                    }
                  }

                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: showResult ? 1 : 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(option)}
                      disabled={showResult}
                      className={`p-4 rounded-xl border border-white/10 text-left transition-all ${bgClass}`}
                    >
                      <span className="font-medium">{option}</span>
                      {showResult && isCorrect && (
                        <CheckCircle size={20} className="inline ml-2 text-success" />
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <XCircle size={20} className="inline ml-2 text-highlight" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {module === 'speaking' && currentLesson?.type === 'speaking' && (
          <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="mb-8"
          >
            <div className="card p-8 text-center">
              <h3 className="text-2xl font-bold mb-6">
                请跟读以下句子：
              </h3>
              
              <div className="bg-gradient-to-r from-accent/50 to-secondary/50 rounded-2xl p-8 mb-8">
                <p className="text-3xl font-bold mb-4">
                  {currentLesson.content.example}
                </p>
                <button className="p-4 bg-highlight/20 rounded-full hover:bg-highlight/30 transition-colors">
                  <Volume2 size={32} className="text-highlight" />
                </button>
              </div>

              <div className="flex flex-col items-center gap-4 mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-highlight to-accent flex items-center justify-center">
                  <Mic size={40} className="text-white" />
                </div>
                <p className="text-text-secondary">点击开始录音</p>
              </div>

              <div className="flex gap-4 justify-center">
                <Button onClick={() => handleAnswer('spoken')} variant="secondary">
                  跳过
                </Button>
                <Button onClick={() => handleAnswer('spoken')}>
                  完成跟读
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center">
        {showResult && !isComplete && (
          <Button onClick={handleNext} icon={<ArrowRight size={18} />}>
            下一题
          </Button>
        )}
      </div>
    </div>
  );
}
