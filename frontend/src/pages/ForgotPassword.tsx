import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, ArrowLeft, CheckCircle2, GraduationCap } from 'lucide-react';
import { apiClient } from '../services/api';
import { ScientificBackdrop } from '../components/common/ScientificBackdrop';
import { Card3D } from '../components/3d/Card3D';
import { Gyroscope3D } from '../components/3d/Gyroscope3D';
import { soundFx } from '../utils/soundFx';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    soundFx.playScan();
    try {
      await apiClient.post('/auth/forgot-password', null, { params: { email } });
      setSubmitted(true);
      soundFx.playSuccess();
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-academic-950 flex items-center justify-center p-4 relative overflow-hidden font-sans transition-colors duration-300">
      <ScientificBackdrop />

      <div className="w-full max-w-md relative z-10">
        <Card3D intensity={5} glare={true} soundOnHover={false}>
          <div className="academic-card w-full rounded-3xl p-8 border shadow-xl relative backdrop-blur-2xl">
            <Link
              to="/login"
              onClick={() => soundFx.playClick()}
              className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Return to Sign In
            </Link>

            <div className="text-center mb-6">
              <div className="flex justify-center mb-2">
                <Gyroscope3D size={48} color="#3b82f6" speed={1.0} />
              </div>
              <h1 className="font-serif text-xl font-black text-slate-900 dark:text-white">
                Account Recovery
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Enter your registered academic email to reset credentials
              </p>
            </div>

            {submitted ? (
              <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <p className="font-bold text-sm">Reset link dispatched!</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  If an account exists for {email}, institutional password reset steps have been emailed.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Academic Email Address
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

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all"
                >
                  {loading ? 'Processing Recovery...' : 'Send Recovery Instructions'}
                </button>
              </form>
            )}
          </div>
        </Card3D>
      </div>
    </div>
  );
};
