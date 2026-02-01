import React, { useState } from 'react';
import { Share2, Copy, Users, Gift, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

const FriendsPage = () => {
  const referralCode = 'ICES' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const referralLink = `https://ices.app/ref/${referralCode}`;
  const [referrals] = useState([
    { name: 'Alice Johnson', earned: 500, date: '2 days ago', active: true },
    { name: 'Bob Smith', earned: 1200, date: '5 days ago', active: true },
    { name: 'Charlie Brown', earned: 800, date: '1 week ago', active: false },
  ]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const shareReferral = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join E1 Cryo-Miner',
        text: `Use my code ${referralCode} to get bonus Ices!`,
        url: referralLink,
      });
    } else {
      copyToClipboard(referralLink);
    }
  };

  return (
    <div className="min-h-full bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 mb-6 animate-pulse-glow">
            <img 
              src="https://images.unsplash.com/photo-1642131449810-4960a9de20ce?crop=entropy&cs=srgb&fm=jpg&q=85" 
              alt="Ice"
              className="w-16 h-16 object-contain animate-float"
            />
          </div>
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">
            Invite friends
          </h1>
          <p className="text-textMuted font-outfit text-lg">Get more Ices</p>
        </div>

        <div className="glass-card rounded-3xl p-8 text-center space-y-6">
          <p className="text-textMuted font-outfit">Tap on the button to invite your friends</p>
          
          <div className="space-y-3">
            <div className="bg-surfaceHighlight rounded-xl p-4 border border-white/10">
              <p className="text-sm text-textMuted font-outfit mb-2">Your Referral Code</p>
              <div className="flex items-center justify-center gap-2">
                <p className="text-2xl font-unbounded font-bold text-cyan-400">{referralCode}</p>
                <button
                  onClick={() => copyToClipboard(referralCode)}
                  className="p-2 hover:bg-surface rounded-lg transition-colors"
                  data-testid="copy-code-button"
                >
                  <Copy className="w-5 h-5 text-textMuted" />
                </button>
              </div>
            </div>

            <button
              onClick={shareReferral}
              data-testid="invite-friends-button"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 glow-primary font-outfit flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              Invite Friends
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-surfaceHighlight rounded-xl p-4 border border-white/10">
              <p className="text-3xl font-unbounded font-bold text-textMain">{referrals.length}</p>
              <p className="text-sm text-textMuted font-outfit mt-1">Total Referrals</p>
            </div>
            <div className="bg-surfaceHighlight rounded-xl p-4 border border-white/10">
              <p className="text-3xl font-unbounded font-bold text-cyan-400">+{referrals.reduce((acc, r) => acc + r.earned, 0)}</p>
              <p className="text-sm text-textMuted font-outfit mt-1">Ices Earned</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-unbounded font-bold text-textMain mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-cyan-400" />
            Your Referrals
          </h2>
          <div className="space-y-3">
            {referrals.map((referral, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-4 flex items-center gap-4"
                data-testid={`referral-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <span className="text-lg font-unbounded font-bold text-white">
                    {referral.name.charAt(0)}
                  </span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-outfit font-medium text-textMain">{referral.name}</h3>
                    {referral.active && (
                      <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    )}
                  </div>
                  <p className="text-sm text-textMuted font-outfit">{referral.date}</p>
                </div>

                <div className="text-right">
                  <p className="font-unbounded font-bold text-cyan-400">+{referral.earned}</p>
                  <p className="text-xs text-textMuted font-outfit">Ices</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border-l-4 border-cyan-400">
          <div className="flex items-start gap-3">
            <Gift className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-outfit font-semibold text-textMain mb-1">Referral Rewards</h3>
              <p className="text-sm text-textMuted font-outfit">
                Earn <span className="text-cyan-400 font-semibold">500 Ices</span> for each friend who joins using your code!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsPage;