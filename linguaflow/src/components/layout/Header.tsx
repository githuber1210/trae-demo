import { Link } from 'react-router-dom';
import { useUserStore } from '../../stores';
import { motion } from 'framer-motion';
import { Bell, Search, LogOut } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { user, isAuthenticated, logout } = useUserStore();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-primary/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="hidden lg:flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input
              type="text"
              placeholder="搜索课程、话题..."
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:border-highlight/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 glass rounded-full"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-highlight rounded-full" />
          </motion.button>

          {isAuthenticated && user ? (
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-3 glass rounded-full pl-2 pr-4 py-1"
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full object-cover border-2 border-highlight/50"
                />
                <span className="hidden sm:block text-sm font-medium">{user.username}</span>
              </motion.button>

              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 w-48 glass rounded-xl p-2"
                >
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <span>个人中心</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-highlight"
                  >
                    <LogOut size={16} />
                    <span>退出登录</span>
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="btn-secondary text-sm py-2 px-4">
                登录
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">
                注册
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
