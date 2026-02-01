import React, { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, History, Download } from 'lucide-react';
import { toast } from 'sonner';

const WalletPage = () => {
  const balance = parseFloat(localStorage.getItem('icesBalance') || '57500');
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  
  const transactions = [
    { type: 'mining', amount: 1250, date: '2024-01-15 14:30', status: 'completed' },
    { type: 'referral', amount: 500, date: '2024-01-14 09:15', status: 'completed' },
    { type: 'task', amount: 200, date: '2024-01-13 16:45', status: 'completed' },
    { type: 'withdraw', amount: -5000, date: '2024-01-12 11:20', status: 'pending' },
    { type: 'mining', amount: 3400, date: '2024-01-11 08:00', status: 'completed' },
  ];

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (amount > balance) {
      toast.error('Insufficient balance');
      return;
    }
    if (amount < 1000) {
      toast.error('Minimum withdrawal is 1000 Ices');
      return;
    }
    
    toast.success('Withdrawal request submitted!');
    setShowWithdrawModal(false);
    setWithdrawAmount('');
  };

  return (
    <div className="min-h-full bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">Wallet</h1>
          <p className="text-textMuted font-outfit">Manage your Ices balance</p>
        </div>

        <div className="glass-card rounded-3xl p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10" />
          <div className="relative z-10">
            <Wallet className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <p className="text-sm text-textMuted font-outfit mb-2">Total Balance</p>
            <h2 className="text-6xl font-unbounded font-black text-textMain mb-6" data-testid="wallet-balance">
              {balance.toFixed(0).toLocaleString()}
            </h2>
            <p className="text-textMuted font-outfit">ICES</p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <button
                onClick={() => setShowWithdrawModal(true)}
                data-testid="withdraw-button"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 rounded-xl transition-all active:scale-95 glow-primary font-outfit"
              >
                <ArrowUpRight className="w-5 h-5" />
                Withdraw
              </button>
              <button
                onClick={() => toast.info('Deposit feature coming soon')}
                className="flex items-center justify-center gap-2 bg-surfaceHighlight border border-white/10 hover:bg-surface text-textMain font-semibold py-3 rounded-xl transition-all active:scale-95 font-outfit"
              >
                <ArrowDownLeft className="w-5 h-5" />
                Deposit
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-unbounded font-bold text-textMain flex items-center gap-2">
              <History className="w-6 h-6 text-cyan-400" />
              Transaction History
            </h2>
            <button className="text-sm text-textMuted hover:text-textMain font-outfit flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          <div className="space-y-3">
            {transactions.map((tx, index) => {
              const isPositive = tx.amount > 0;
              const typeLabels = {
                mining: 'Mining Reward',
                referral: 'Referral Bonus',
                task: 'Task Completed',
                withdraw: 'Withdrawal',
              };

              return (
                <div
                  key={index}
                  className="glass-card rounded-xl p-4 flex items-center gap-4"
                  data-testid={`transaction-${index}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isPositive
                      ? 'bg-success/20'
                      : 'bg-error/20'
                  }`}>
                    {isPositive ? (
                      <ArrowDownLeft className="w-6 h-6 text-success" />
                    ) : (
                      <ArrowUpRight className="w-6 h-6 text-error" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-outfit font-medium text-textMain">{typeLabels[tx.type]}</h3>
                    <p className="text-sm text-textMuted font-outfit">{tx.date}</p>
                  </div>

                  <div className="text-right">
                    <p className={`font-unbounded font-bold ${
                      isPositive ? 'text-success' : 'text-error'
                    }`}>
                      {isPositive ? '+' : ''}{tx.amount.toLocaleString()}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full font-outfit ${
                      tx.status === 'completed'
                        ? 'bg-success/20 text-success'
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="glass-card rounded-3xl p-8 max-w-md w-full" data-testid="withdraw-modal">
            <h3 className="text-2xl font-unbounded font-bold text-textMain mb-6">Withdraw Ices</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Amount</label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter amount"
                  data-testid="withdraw-amount-input"
                  className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                />
                <p className="text-xs text-textMuted font-outfit mt-2">Minimum: 1000 Ices</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleWithdraw}
                  data-testid="confirm-withdraw-button"
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 rounded-xl transition-all active:scale-95 glow-primary font-outfit"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  data-testid="cancel-withdraw-button"
                  className="flex-1 bg-surfaceHighlight border border-white/10 hover:bg-surface text-textMain font-semibold py-3 rounded-xl transition-all active:scale-95 font-outfit"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletPage;