import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, BookOpen, BarChart3, Users, Award, User, 
  GraduationCap, X, Menu 
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/courses', icon: BookOpen, label: '课程' },
  { path: '/progress', icon: BarChart3, label: '进度' },
  { path: '/community', icon: Users, label: '社区' },
  { path: '/achievements', icon: Award, label: '成就' },
];

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className={`
          fixed lg:static left-0 top-0 h-full w-64 z-40
          bg-primary/80 backdrop-blur-xl border-r border-white/10
          flex flex-col py-6 px-4
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <Link to="/" className="flex items-center gap-3 px-4 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-highlight to-accent flex items-center justify-center">
            <GraduationCap className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold gradient-text">LinguaFlow</span>
        </Link>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-300
                  ${isActive 
                    ? 'bg-highlight/20 text-highlight border border-highlight/30' 
                    : 'text-text-secondary hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.div>
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-highlight"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/profile"
          onClick={() => setIsOpen(false)}
          className="mt-auto px-4 py-3 rounded-xl text-text-secondary hover:bg-white/5 transition-all"
        >
          <div className="flex items-center gap-3">
            <User size={20} />
            <span>个人中心</span>
          </div>
        </Link>
      </motion.aside>
    </>
  );
}
