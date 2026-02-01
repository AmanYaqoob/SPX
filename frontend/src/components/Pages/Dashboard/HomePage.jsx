import React, { useState, useEffect } from 'react';
import MiningCube from '../../Mining/MiningCube';
import { Snowflake } from 'lucide-react';

const HomePage = () => {
  const [balance, setBalance] = useState(() => {
    return parseFloat(localStorage.getItem('icesBalance') || '57500');
  });
  const [isMining, setIsMining] = useState(false);
  const [miningRate] = useState(0.5);

  useEffect(() => {
    let interval;
    if (isMining) {
      interval = setInterval(() => {
        setBalance((prev) => {
          const newBalance = prev + miningRate;
          localStorage.setItem('icesBalance', newBalance.toString());
          return newBalance;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isMining, miningRate]);

  const handleMiningStart = () => {
    setIsMining(true);
  };

  const handleMiningStop = () => {
    setIsMining(false);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-background via-slate-950 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1760224254103-3dcc15e4ad9d?crop=entropy&cs=srgb&fm=jpg&q=85')] bg-cover bg-center opacity-5" />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-6 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 mb-4">
            <span className="text-3xl font-unbounded font-black text-white">R</span>
          </div>
          
          <div className="flex items-center justify-center gap-2 mb-2">
            <Snowflake className="w-8 h-8 text-cyan-400" />
            <h2 className="text-5xl sm:text-6xl font-unbounded font-black text-textMain" data-testid="balance-display">
              {balance.toFixed(0).toLocaleString()}
            </h2>
          </div>
          <p className="text-textMuted font-outfit text-lg">Total Ices Mined</p>
        </div>

        <div className="my-12">
          <MiningCube 
            isMining={isMining} 
            onStart={handleMiningStart}
            onStop={handleMiningStop}
          />
        </div>

        <p className="text-textMuted font-outfit text-center max-w-xs">
          {isMining ? 'Mining in progress...' : 'Hold the cube to mine Ices'}
        </p>

        <div className="mt-12 grid grid-cols-3 gap-4 w-full max-w-md">
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-unbounded font-bold text-textMain">{miningRate * 10}/s</p>
            <p className="text-xs text-textMuted font-outfit mt-1">Mining Rate</p>
          </div>
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-unbounded font-bold text-cyan-400">24h</p>
            <p className="text-xs text-textMuted font-outfit mt-1">Active</p>
          </div>
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-unbounded font-bold text-textMain">12</p>
            <p className="text-xs text-textMuted font-outfit mt-1">Referrals</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;