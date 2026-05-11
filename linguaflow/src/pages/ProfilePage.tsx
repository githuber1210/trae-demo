import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Settings, CreditCard, Bell, Shield, 
  LogOut, Globe, ChevronRight, Camera, Check
} from 'lucide-react';
import { useUserStore } from '../stores';
import { Card } from '../components/common/Card';
import Button from '../components/common/Button';

const tabs = [
  { id: 'profile', label: '个人资料', icon: User },
  { id: 'settings', label: '学习设置', icon: Settings },
  { id: 'subscription', label: '订阅管理', icon: CreditCard },
  { id: 'notifications', label: '通知设置', icon: Bell },
];

const languageOptions = [
  { code: 'english', label: '🇬🇧 英语', flag: '🇬🇧', level: ['A1', 'A2', 'B1', 'B2', 'C1'] },
  { code: 'japanese', label: '🇯🇵 日语', flag: '🇯🇵', level: ['A1', 'A2', 'B1', 'B2', 'C1'] },
  { code: 'korean', label: '🇰🇷 韩语', flag: '🇰🇷', level: ['A1', 'A2', 'B1', 'B2', 'C1'] },
];

const plans = [
  {
    id: 'free',
    name: '免费版',
    price: '¥0',
    period: '永久',
    features: ['每日10个单词', '基础语法练习', '社区交流', '基础成就系统']
  },
  {
    id: 'monthly',
    name: '月度会员',
    price: '¥68',
    period: '每月',
    features: ['无限单词学习', '全部语法课程', 'AI口语纠音', '专属学习计划', '无广告体验'],
    popular: true
  },
  {
    id: 'yearly',
    name: '年度会员',
    price: '¥498',
    period: '每年',
    features: ['月度会员全部功能', '优先客服支持', '线下活动资格', '专属学习顾问', '7天免费试用']
  }
];

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useUserStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    username: user?.username || '',
    email: user?.email || '',
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">请先登录</h2>
        <p className="text-text-secondary">登录后可访问个人中心</p>
      </div>
    );
  }

  const handleSaveProfile = () => {
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-24 h-24 rounded-full object-cover border-4 border-highlight/30 mx-auto"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-highlight rounded-full flex items-center justify-center hover:bg-highlight/80 transition-colors">
                  <Camera size={14} className="text-white" />
                </button>
              </div>
              <h2 className="text-xl font-bold mt-4">{user.username}</h2>
              <p className="text-sm text-text-secondary">{user.email}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="px-3 py-1 bg-highlight/20 text-highlight text-sm rounded-full">
                  Lv.{user.level}
                </span>
                {user.vipStatus !== 'free' && (
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-sm rounded-full">
                    VIP
                  </span>
                )}
              </div>
            </div>

            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'bg-highlight/20 text-highlight border border-highlight/30'
                        : 'hover:bg-white/5 text-text-secondary hover:text-white'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                    <ChevronRight size={16} className="ml-auto" />
                  </button>
                );
              })}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-highlight transition-all"
              >
                <LogOut size={18} />
                退出登录
              </button>
            </nav>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">个人资料</h3>
                  <Button
                    variant={isEditing ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  >
                    {isEditing ? (
                      <>
                        <Check size={16} /> 保存
                      </>
                    ) : (
                      '编辑资料'
                    )}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-text-secondary mb-2 block">用户名</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editData.username}
                          onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                          className="input-field"
                        />
                      ) : (
                        <p className="p-3 bg-white/5 rounded-xl">{user.username}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm text-text-secondary mb-2 block">邮箱</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          className="input-field"
                        />
                      ) : (
                        <p className="p-3 bg-white/5 rounded-xl">{user.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-text-secondary mb-2 block">注册时间</label>
                    <p className="p-3 bg-white/5 rounded-xl">
                      {new Date(user.joinDate).toLocaleDateString('zh-CN')}
                    </p>
                  </div>

                  <div>
                    <label className="text-sm text-text-secondary mb-2 flex items-center gap-2">
                      <Globe size={14} />
                      正在学习的语言
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {user.learningLanguages.map((lang) => (
                        <span
                          key={lang.language}
                          className="px-4 py-2 bg-highlight/20 text-highlight rounded-full"
                        >
                          {lang.language === 'english' && '🇬🇧'}
                          {lang.language === 'japanese' && '🇯🇵'}
                          {lang.language === 'korean' && '🇰🇷'}
                          {' '}
                          {lang.language.toUpperCase()} - {lang.level}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">学习统计</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold text-highlight">{user.streak}</p>
                    <p className="text-sm text-text-secondary">连续天数</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold text-success">{user.experience}</p>
                    <p className="text-sm text-text-secondary">总经验值</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold text-purple-500">{user.achievements?.length || 0}</p>
                    <p className="text-sm text-text-secondary">成就数</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <p className="text-3xl font-bold text-blue-500">{user.level}</p>
                    <p className="text-sm text-text-secondary">当前等级</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">学习语言设置</h3>
                <div className="space-y-4">
                  {languageOptions.map((lang) => (
                    <div
                      key={lang.code}
                      className="p-4 bg-white/5 rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium">{lang.label.split(' ')[1]}</span>
                      </div>
                      <select className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg">
                        {lang.level.map((lvl) => (
                          <option key={lvl} value={lvl}>{lvl}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">学习目标</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <p className="font-medium">每日学习时间</p>
                      <p className="text-sm text-text-secondary">设置每日学习目标</p>
                    </div>
                    <select className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg">
                      <option value="15">15 分钟</option>
                      <option value="30">30 分钟</option>
                      <option value="60">60 分钟</option>
                      <option value="120">120 分钟</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <p className="font-medium">每日新单词数</p>
                      <p className="text-sm text-text-secondary">每天学习新单词的数量</p>
                    </div>
                    <select className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg">
                      <option value="5">5 个</option>
                      <option value="10">10 个</option>
                      <option value="20">20 个</option>
                      <option value="30">30 个</option>
                    </select>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Shield className="text-success" />
                  隐私设置
                </h3>
                <div className="space-y-4">
                  {[
                    { label: '公开学习记录', description: '允许其他用户查看你的学习进度' },
                    { label: '显示头像', description: '在社区中显示你的头像' },
                    { label: '接收邮件通知', description: '接收学习提醒和活动通知' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-text-secondary">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-highlight"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'subscription' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">选择适合你的计划</h3>
                <p className="text-text-secondary">解锁全部功能，加速你的语言学习</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <Card
                    key={plan.id}
                    className={`p-6 relative ${plan.popular ? 'border-highlight shadow-lg shadow-highlight/20' : ''}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-highlight text-white text-sm font-medium rounded-full">
                        最受欢迎
                      </div>
                    )}
                    <div className="text-center mb-6">
                      <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                      <p className="text-3xl font-bold">
                        {plan.price}
                        <span className="text-sm font-normal text-text-secondary">/{plan.period}</span>
                      </p>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <Check size={16} className="text-success" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.id === user.vipStatus ? 'secondary' : plan.popular ? 'primary' : 'secondary'}
                    >
                      {plan.id === user.vipStatus ? '当前方案' : '立即开通'}
                    </Button>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">通知设置</h3>
                <div className="space-y-4">
                  {[
                    { label: '每日学习提醒', description: '在设定的时间提醒你完成学习任务', defaultChecked: true },
                    { label: '连续学习提醒', description: '当你连续学习中断前提醒你', defaultChecked: true },
                    { label: '新内容更新', description: '有新课程或学习内容时通知你', defaultChecked: false },
                    { label: '社区互动', description: '有人点赞、评论或关注你时通知', defaultChecked: true },
                    { label: '成就解锁', description: '解锁新成就时显示通知', defaultChecked: true },
                    { label: '周报总结', description: '每周一发送学习周报', defaultChecked: false },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-text-secondary">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked={item.defaultChecked}
                        />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-highlight"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
