import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Zap, Users, Wallet, Trophy } from 'lucide-react';

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Trophy, label: 'Rating', path: '/rating', testId: 'nav-rating' },
    { icon: Zap, label: 'Rewards', path: '/earn', testId: 'nav-rewards' },
    { icon: Home, label: 'Earn', path: '/', testId: 'nav-home' },
    { icon: Users, label: 'Friends', path: '/friends', testId: 'nav-friends' },
    { icon: Wallet, label: 'Balance', path: '/wallet', testId: 'nav-balance' },
  ];

  return (
    <nav className="fixed bottom-6 left-4 right-4 h-20 rounded-2xl bg-slate-900/80 backdrop-blur-lg border border-white/10 flex justify-around items-center shadow-2xl z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <button
            key={item.path}
            data-testid={item.testId}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all active:scale-95 ${
              isActive
                ? 'bg-cyan-500/10 text-cyan-400'
                : 'text-textMuted hover:text-textMain'
            }`}
          >
            <Icon className={`w-6 h-6 ${
              isActive ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]' : ''
            }`} />
            <span className="text-xs font-outfit font-medium">{item.label}</span>
            {isActive && (
              <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-cyan-400 glow-primary" />
            )}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNavigation;