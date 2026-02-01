import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (formData.email && formData.password) {
        const isAdmin = formData.email === 'admin@ices.com';
        localStorage.setItem('userEmail', formData.email);
        localStorage.setItem('userRole', isAdmin ? 'admin' : 'user');
        toast.success('Welcome back!');
        onLogin();
        navigate('/');
      } else {
        toast.error('Please fill in all fields');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-600/10" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 mb-4 glow-primary-strong">
            <LogIn className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">Welcome Back</h1>
          <p className="text-textMuted font-outfit">Sign in to continue mining Ices</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
                <input
                  type="email"
                  data-testid="login-email-input"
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
                  data-testid="login-password-input"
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
          </div>

          <button
            type="submit"
            data-testid="login-submit-button"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 glow-primary font-outfit disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="text-center">
            <p className="text-textMuted font-outfit">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary hover:text-primaryGlow font-semibold transition-colors">
                Sign Up
              </Link>
            </p>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-textMuted font-outfit">Demo: admin@ices.com / any password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;