import React, { useState } from 'react';
import { Menu, Bell, Settings, LogOut, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopHeader = ({ onLogout }) => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');
  const userEmail = localStorage.getItem('userEmail');

  const menuItems = [
    { icon: Settings, label: 'Settings', action: () => alert('Settings coming soon') },
    { icon: Bell, label: 'Notifications', action: () => alert('No new notifications') },
  ];

  if (userRole === 'admin') {
    menuItems.unshift({ icon: Shield, label: 'Admin Panel', action: () => navigate('/admin') });
  }

  return (
    <header className="relative z-40 px-6 py-4 flex items-center justify-between border-b border-white/5">
      <div>
        <h1 className="text-2xl font-unbounded font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
          E1 Cryo
        </h1>
        <p className="text-xs text-textMuted font-outfit">{userEmail}</p>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2.5 rounded-xl bg-surfaceHighlight border border-white/10 hover:bg-surface transition-colors"
          data-testid="menu-button"
        >
          <Menu className="w-5 h-5 text-textMain" />
        </button>

        {showMenu && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 top-14 w-56 glass-card rounded-2xl p-2 shadow-2xl z-50">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      item.action();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-surfaceHighlight transition-colors text-textMain font-outfit"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="h-px bg-white/10 my-2" />
              <button
                onClick={() => {
                  onLogout();
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 transition-colors text-error font-outfit"
                data-testid="logout-button"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default TopHeader;