import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    referralCode: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (formData.name && formData.email && formData.password) {
        localStorage.setItem('userEmail', formData.email);
        localStorage.setItem('userName', formData.name);
        localStorage.setItem('userRole', 'user');
        toast.success('Account created successfully!');
        navigate('/login');
      } else {
        toast.error('Please fill in all required fields');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-500/10" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-400 mb-4 glow-primary-strong">
            <UserPlus className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">Join E1 Cryo</h1>
          <p className="text-textMuted font-outfit">Start mining Ices today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
                <input
                  type="text"
                  data-testid="signup-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-surfaceHighlight border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
                <input
                  type="email"
                  data-testid="signup-email-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-surfaceHighlight border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  data-testid="signup-password-input"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-surfaceHighlight border border-white/10 rounded-xl pl-12 pr-12 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-textMuted hover:text-textMain transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Referral Code (Optional)</label>
              <input
                type="text"
                data-testid="signup-referral-input"
                value={formData.referralCode}
                onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                placeholder="ICES1234"
              />
            </div>
          </div>

          <button
            type="submit"
            data-testid="signup-submit-button"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 glow-primary font-outfit disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="text-center">
            <p className="text-textMuted font-outfit">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:text-primaryGlow font-semibold transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;