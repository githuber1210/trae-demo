import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, GraduationCap, Globe } from 'lucide-react';
import { useUserStore } from '../stores';
import Button from '../components/common/Button';
import { Card } from '../components/common/Card';

const languages = [
  { code: 'english', label: '🇬🇧 英语', flag: '🇬🇧' },
  { code: 'japanese', label: '🇯🇵 日语', flag: '🇯🇵' },
  { code: 'korean', label: '🇰🇷 韩语', flag: '🇰🇷' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useUserStore();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['english']);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleLanguage = (code: string) => {
    setSelectedLanguages(prev =>
      prev.includes(code)
        ? prev.filter(l => l !== code)
        : [...prev, code]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.username || !formData.password) {
      setError('请填写所有必填项');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    if (formData.password.length < 6) {
      setError('密码长度至少为6位');
      return;
    }

    if (selectedLanguages.length === 0) {
      setError('请选择至少一门学习语言');
      return;
    }

    setLoading(true);
    const success = await register(formData.email, formData.username, formData.password);
    setLoading(false);

    if (success) {
      navigate('/');
    } else {
      setError('该邮箱已被注册');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-highlight to-accent flex items-center justify-center">
            <GraduationCap size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">开始学习</h1>
          <p className="text-text-secondary mt-2">创建你的 LinguaFlow 账号</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-highlight/20 border border-highlight/30 rounded-xl text-highlight text-sm"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">用户名</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="选择一个用户名"
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">密码</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field pl-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">确认密码</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium flex items-center gap-2">
                <Globe size={16} />
                选择学习语言
              </label>
              <div className="grid grid-cols-3 gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => toggleLanguage(lang.code)}
                    className={`p-3 rounded-xl border transition-all ${
                      selectedLanguages.includes(lang.code)
                        ? 'bg-highlight/20 border-highlight text-highlight'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="text-2xl mb-1 block">{lang.flag}</span>
                    <span className="text-sm">{lang.label.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 text-sm text-text-secondary">
              <input type="checkbox" className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5" />
              <span>
                我已阅读并同意{' '}
                <a href="#" className="text-highlight hover:underline">服务条款</a>
                {' '}和{' '}
                <a href="#" className="text-highlight hover:underline">隐私政策</a>
              </span>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? '注册中...' : '创建账号'}
            </Button>

            <p className="mt-4 text-center text-sm text-text-secondary">
              已有账号？{' '}
              <Link to="/login" className="text-highlight hover:underline font-medium">
                立即登录
              </Link>
            </p>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
