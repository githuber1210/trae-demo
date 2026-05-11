import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Globe, TrendingUp, Clock } from 'lucide-react';
import { communityPosts as initialPosts } from '../data/mockData';
import { useCommunityStore, useUserStore } from '../stores';
import { Card } from '../components/common/Card';
import Button from '../components/common/Button';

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

export default function CommunityPage() {
  const { posts, addPost, likePost } = useCommunityStore();
  const { user, isAuthenticated } = useUserStore();
  const [newPost, setNewPost] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');

  const allPosts = [...posts, ...initialPosts];

  const filteredPosts = selectedLanguage === 'all'
    ? allPosts
    : allPosts.filter(post => post.language === selectedLanguage);

  const handleSubmitPost = () => {
    if (newPost.trim() && isAuthenticated) {
      addPost(newPost, 'english');
      setNewPost('');
    }
  };

  const languageFilters = [
    { id: 'all', label: '全部', icon: Globe },
    { id: 'english', label: '英语', flag: '🇬🇧' },
    { id: 'japanese', label: '日语', flag: '🇯🇵' },
    { id: 'korean', label: '韩语', flag: '🇰🇷' },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-4xl mx-auto space-y-8"
    >
      <motion.div variants={item}>
        <h1 className="text-4xl font-bold mb-4">
          学习 <span className="gradient-text">社区</span>
        </h1>
        <p className="text-text-secondary text-lg">
          与全球学习者交流，分享学习心得
        </p>
      </motion.div>

      {isAuthenticated && (
        <motion.div variants={item}>
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <img
                src={user?.avatar}
                alt={user?.username}
                className="w-12 h-12 rounded-full object-cover border-2 border-highlight/30"
              />
              <div className="flex-1">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="分享你的学习心得..."
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl resize-none focus:outline-none focus:border-highlight/50 min-h-[100px]"
                />
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-2">
                    {languageFilters.filter(l => l.id !== 'all').slice(0, 3).map((lang) => (
                      <button
                        key={lang.id}
                        className="px-3 py-1 text-sm glass rounded-full hover:bg-white/10 transition-colors"
                      >
                        {lang.flag} {lang.label}
                      </button>
                    ))}
                  </div>
                  <Button onClick={handleSubmitPost} disabled={!newPost.trim()}>
                    发布
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <motion.div variants={item} className="flex items-center gap-4 overflow-x-auto pb-2">
        {languageFilters.map((filter) => {
          const Icon = filter.icon;
          return (
            <button
              key={filter.id}
              onClick={() => setSelectedLanguage(filter.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                selectedLanguage === filter.id
                  ? 'bg-highlight/20 border border-highlight/30 text-highlight'
                  : 'glass hover:bg-white/10'
              }`}
            >
              {Icon && <Icon size={16} />}
              {filter.label}
              {filter.flag && <span>{filter.flag}</span>}
            </button>
          );
        })}
      </motion.div>

      <motion.div variants={container} className="space-y-6">
        {filteredPosts.map((post) => (
          <motion.div key={post.id} variants={item}>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <img
                  src={post.avatar}
                  alt={post.username}
                  className="w-12 h-12 rounded-full object-cover border-2 border-highlight/30"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{post.username}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-highlight/20 text-highlight">
                      {post.language === 'english' && '🇬🇧 英语'}
                      {post.language === 'japanese' && '🇯🇵 日语'}
                      {post.language === 'korean' && '🇰🇷 韩语'}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {post.content}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-text-secondary">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => likePost(post.id)}
                      className={`flex items-center gap-2 transition-colors ${
                        post.liked ? 'text-highlight' : 'hover:text-highlight'
                      }`}
                    >
                      <Heart
                        size={18}
                        fill={post.liked ? 'currentColor' : 'none'}
                        className={post.liked ? 'animate-pulse' : ''}
                      />
                      {post.likes}
                    </motion.button>
                    <button className="flex items-center gap-2 hover:text-white transition-colors">
                      <MessageCircle size={18} />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-2 hover:text-white transition-colors">
                      <Share2 size={18} />
                      分享
                    </button>
                    <span className="ml-auto flex items-center gap-1">
                      <Clock size={14} />
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={item}>
        <Card className="bg-gradient-to-r from-accent/30 to-secondary/30 p-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-highlight/20 flex items-center justify-center">
              <TrendingUp size={24} className="text-highlight" />
            </div>
            <div>
              <h3 className="font-bold">活跃学习小组</h3>
              <p className="text-sm text-text-secondary">加入小组，与志同道合的学习者一起进步</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 glass rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span>🇬🇧</span>
                <span className="font-medium">英语口语练习</span>
              </div>
              <p className="text-sm text-text-secondary">128 成员</p>
            </div>
            <div className="p-4 glass rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span>🇯🇵</span>
                <span className="font-medium">日语动漫爱好者</span>
              </div>
              <p className="text-sm text-text-secondary">256 成员</p>
            </div>
            <div className="p-4 glass rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span>🇰🇷</span>
                <span className="font-medium">韩语追星团</span>
              </div>
              <p className="text-sm text-text-secondary">189 成员</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
