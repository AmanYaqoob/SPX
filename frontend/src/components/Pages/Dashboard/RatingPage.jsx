import React from 'react';
import { Star, TrendingUp, Award, Crown } from 'lucide-react';

const RatingPage = () => {
  const leaderboard = [
    { rank: 1, name: 'CryptoKing', balance: 125000, icon: Crown, color: 'text-yellow-400' },
    { rank: 2, name: 'IceMiner Pro', balance: 98500, icon: Award, color: 'text-gray-300' },
    { rank: 3, name: 'FrostMaster', balance: 87200, icon: Award, color: 'text-orange-400' },
    { rank: 4, name: 'BlockChainBoss', balance: 76400, icon: Star, color: 'text-cyan-400' },
    { rank: 5, name: 'TokenHunter', balance: 65300, icon: Star, color: 'text-cyan-400' },
    { rank: 6, name: 'DigitalGold', balance: 58900, icon: Star, color: 'text-cyan-400' },
    { rank: 7, name: 'MinerElite', balance: 52100, icon: Star, color: 'text-cyan-400' },
  ];

  const userBalance = parseFloat(localStorage.getItem('icesBalance') || '57500');
  const userRank = leaderboard.findIndex(u => u.balance < userBalance) + 1 || leaderboard.length + 1;

  return (
    <div className="min-h-full bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-4 glow-primary">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">Leaderboard</h1>
          <p className="text-textMuted font-outfit">Top Ices miners worldwide</p>
        </div>

        <div className="glass-card rounded-2xl p-6 border-l-4 border-cyan-400">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-2xl font-unbounded font-black text-white">
                #{userRank}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="font-outfit font-semibold text-textMain">Your Rank</h3>
              <p className="text-sm text-textMuted font-outfit">Keep mining to climb higher!</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-unbounded font-bold text-cyan-400">{userBalance.toFixed(0).toLocaleString()}</p>
              <p className="text-xs text-textMuted font-outfit">Ices</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-unbounded font-bold text-textMain mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            Top Miners
          </h2>
          <div className="space-y-3">
            {leaderboard.map((user, index) => {
              const Icon = user.icon;
              return (
                <div
                  key={index}
                  className={`glass-card rounded-xl p-4 flex items-center gap-4 ${
                    user.rank <= 3 ? 'border-2 border-yellow-400/30' : ''
                  }`}
                  data-testid={`leaderboard-${index}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    user.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                    user.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                    user.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                    'bg-gradient-to-br from-cyan-500 to-blue-600'
                  }`}>
                    <span className="text-xl font-unbounded font-black text-white">
                      {user.rank}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-outfit font-medium text-textMain">{user.name}</h3>
                      <Icon className={`w-5 h-5 ${user.color}`} />
                    </div>
                    <p className="text-sm text-textMuted font-outfit">Rank #{user.rank}</p>
                  </div>

                  <div className="text-right">
                    <p className="font-unbounded font-bold text-cyan-400">{user.balance.toLocaleString()}</p>
                    <p className="text-xs text-textMuted font-outfit">Ices</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-outfit font-semibold text-textMain mb-4">Rank Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-outfit text-textMuted">Top 1</span>
              </div>
              <span className="font-outfit font-semibold text-textMain">10,000 Ices Bonus</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-gray-300" />
                <span className="text-sm font-outfit text-textMuted">Top 10</span>
              </div>
              <span className="font-outfit font-semibold text-textMain">5,000 Ices Bonus</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-orange-400" />
                <span className="text-sm font-outfit text-textMuted">Top 100</span>
              </div>
              <span className="font-outfit font-semibold text-textMain">1,000 Ices Bonus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingPage;