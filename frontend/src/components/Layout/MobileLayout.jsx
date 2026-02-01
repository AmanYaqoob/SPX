import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import TopHeader from './TopHeader';

const MobileLayout = ({ onLogout }) => {
  return (
    <div className="h-screen w-full bg-background flex flex-col overflow-hidden">
      <TopHeader onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        <Outlet />
      </main>
      
      <BottomNavigation />
    </div>
  );
};

export default MobileLayout;