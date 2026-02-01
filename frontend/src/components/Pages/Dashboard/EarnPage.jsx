import React, { useState } from 'react';
import { CheckCircle2, Circle, Gift, Rocket, Send, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';

const EarnPage = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Follow IceCube in Telegram', reward: 100, completed: false, icon: Send, category: 'daily' },
    { id: 2, title: 'Follow IceCube in X', reward: 100, completed: false, icon: Send, category: 'daily' },
    { id: 3, title: 'Invite 5 friends', reward: 500, completed: false, icon: Gift, category: 'daily' },
    { id: 4, title: 'Like this shot', reward: 50, completed: false, icon: ThumbsUp, category: 'daily' },
    { id: 5, title: 'Donate Rating', reward: 200, completed: false, icon: Rocket, category: 'task' },
    { id: 6, title: 'Make a transaction', reward: 300, completed: false, icon: Gift, category: 'task' },
  ]);

  const handleTaskComplete = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId && !task.completed) {
        const currentBalance = parseFloat(localStorage.getItem('icesBalance') || '57500');
        localStorage.setItem('icesBalance', (currentBalance + task.reward).toString());
        toast.success(`+${task.reward} Ices earned!`);
        return { ...task, completed: true };
      }
      return task;
    }));
  };

  const dailyTasks = tasks.filter(t => t.category === 'daily');
  const regularTasks = tasks.filter(t => t.category === 'task');

  return (
    <div className="min-h-full bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">
            Complete Tasks
          </h1>
          <p className="text-textMuted font-outfit">Get more and more Ices</p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-outfit font-semibold text-textMuted uppercase tracking-wider mb-4">
              Daily Tasks
            </h2>
            <div className="space-y-3">
              {dailyTasks.map((task) => {
                const Icon = task.icon;
                return (
                  <div
                    key={task.id}
                    className="glass-card rounded-xl p-4 flex items-center gap-4 hover:bg-slate-800/50 transition-all"
                    data-testid={`task-${task.id}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-outfit font-medium text-textMain">{task.title}</h3>
                      <p className="text-sm text-textMuted font-outfit">+{task.reward} Ices</p>
                    </div>

                    <button
                      onClick={() => handleTaskComplete(task.id)}
                      disabled={task.completed}
                      data-testid={`task-${task.id}-button`}
                      className={`px-5 py-2 rounded-lg font-outfit font-medium transition-all active:scale-95 ${
                        task.completed
                          ? 'bg-success/20 text-success cursor-not-allowed'
                          : 'bg-surfaceHighlight border border-white/10 text-textMain hover:bg-surface'
                      }`}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        'Check'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-outfit font-semibold text-textMuted uppercase tracking-wider mb-4">
              Tasks
            </h2>
            <div className="space-y-3">
              {regularTasks.map((task) => {
                const Icon = task.icon;
                return (
                  <div
                    key={task.id}
                    className="glass-card rounded-xl p-4 flex items-center gap-4 hover:bg-slate-800/50 transition-all"
                    data-testid={`task-${task.id}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-outfit font-medium text-textMain">{task.title}</h3>
                      <p className="text-sm text-textMuted font-outfit">+{task.reward} Ices</p>
                    </div>

                    <button
                      onClick={() => handleTaskComplete(task.id)}
                      disabled={task.completed}
                      data-testid={`task-${task.id}-button`}
                      className={`px-5 py-2 rounded-lg font-outfit font-medium transition-all active:scale-95 ${
                        task.completed
                          ? 'bg-surface text-textMuted cursor-not-allowed'
                          : 'bg-surfaceHighlight border border-white/10 text-textMain hover:bg-surface'
                      }`}
                    >
                      {task.completed ? 'Claimed' : 'Claim'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarnPage;