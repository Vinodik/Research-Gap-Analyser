import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, AlertCircle, GraduationCap } from 'lucide-react';
import { ScientificBackdrop } from '../components/common/ScientificBackdrop';
import { Card3D } from '../components/3d/Card3D';
import { Gyroscope3D } from '../components/3d/Gyroscope3D';
import { soundFx } from '../utils/soundFx';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    soundFx.playScan();

    try {
      await login(email, password);
      soundFx.playSuccess();
      navigate('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-academic-950 flex items-center justify-center p-4 relative overflow-hidden font-sans transition-colors duration-300">
      <ScientificBackdrop />

      <div className="w-full max-w-md relative z-10">
        <Card3D intensity={5} glare={true} soundOnHover={false}>
          <div className="academic-card w-full rounded-3xl p-8 md:p-9 border border-white/10 bg-academic-950/90 shadow-2xl relative backdrop-blur-2xl">
            {/* Header Insignia */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-2.5">
                <Gyroscope3D size={52} color="#3b82f6" speed={1.0} />
              </div>

              <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                <span>Scholar Access Portal</span>
              </div>

              <h1 className="font-serif text-2xl font-black text-white tracking-tight">
                ResearchGap <span className="text-blue-400 font-sans font-black">AI</span>
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Sign in with your academic credentials
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-2xl bg-rose-950/50 border border-rose-800 text-rose-200 text-xs flex items-center space-x-2 animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Institutional / Academic Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="scholar@university.edu"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-3 text-sm shadow-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-2xl pl-10 pr-4 py-3 text-sm shadow-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center space-x-2 hover:scale-[1.01] active:scale-[0.98]"
              >
                <span>{loading ? 'Authenticating Scholar...' : 'Login'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              New researcher or student?{' '}
              <Link
                to="/signup"
                onClick={() => soundFx.playClick()}
                className="text-blue-400 font-bold hover:underline"
              >
                Create Scholar Account
              </Link>
            </p>
          </div>
        </Card3D>
      </div>
    </div>
  );
};
