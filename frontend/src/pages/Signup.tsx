import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, AlertCircle, GraduationCap } from 'lucide-react';
import { ScientificBackdrop } from '../components/common/ScientificBackdrop';
import { Card3D } from '../components/3d/Card3D';
import { Gyroscope3D } from '../components/3d/Gyroscope3D';
import { soundFx } from '../utils/soundFx';

export const Signup: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePasswordPolicy = (pass: string) => {
    if (pass.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    const hasUpper = /[A-Z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(pass);
    if (!hasUpper && !hasNumber && !hasSpecial) {
      return 'Strong Password Required: Must contain at least 6 characters and 1 uppercase letter (A-Z), 1 number (0-9), or 1 special character (!@#$%^&*).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const passError = validatePasswordPolicy(password);
    if (passError) {
      setError(passError);
      return;
    }

    setLoading(true);
    soundFx.playScan();

    try {
      await register(fullName, email, password);
      soundFx.playSuccess();
      navigate('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-academic-950 flex items-center justify-center p-4 relative overflow-hidden font-sans transition-colors duration-300">
      <ScientificBackdrop />

      <div className="w-full max-w-md relative z-10">
        <Card3D intensity={5} glare={true} soundOnHover={false}>
          <div className="academic-card w-full rounded-3xl p-8 border border-white/10 bg-academic-950/90 shadow-2xl relative backdrop-blur-2xl">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-2">
                <Gyroscope3D size={48} color="#3b82f6" speed={1.0} />
              </div>
              <div className="inline-flex items-center space-x-1 px-3 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                <span>Academic Scholar Enrollment</span>
              </div>
              <h1 className="font-serif text-2xl font-black text-white tracking-tight">
                Create Scholar Account
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Join ResearchGap AI to synthesize novel literature insights
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3.5 rounded-2xl bg-rose-950/50 border border-rose-800 text-rose-200 text-xs flex items-start space-x-2 animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400 mt-0.5" />
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Full Name & Title
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Prof. / Dr. Alex Rivera"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Academic Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="scholar@university.edu"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-300">
                    Password
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">Min 6 chars + 1 Uppercase/Number/Symbol</span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>{loading ? 'Creating Account...' : 'Sign Up'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
              Already enrolled?{' '}
              <Link
                to="/login"
                onClick={() => soundFx.playClick()}
                className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </Card3D>
      </div>
    </div>
  );
};
