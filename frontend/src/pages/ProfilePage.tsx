import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { UserProfile } from '../types';
import { User, Building, GraduationCap, BookOpen, Save, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [institution, setInstitution] = useState('');
  const [academicRole, setAcademicRole] = useState('');
  const [primaryDomain, setPrimaryDomain] = useState('');
  const [bio, setBio] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await authService.getProfile();
      setProfile(data);
      if (data) {
        setInstitution(data.institution || '');
        setAcademicRole(data.academic_role || 'Principal Investigator');
        setPrimaryDomain(data.primary_domain || 'Artificial Intelligence');
        setBio(data.bio || '');
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    soundFx.playScan();
    try {
      await authService.updateProfile({
        institution,
        academic_role: academicRole,
        primary_domain: primaryDomain,
        bio,
      });
      setSaved(true);
      soundFx.playSuccess();
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 relative z-10">
      <Card3D intensity={4} soundOnHover={false}>
        <div className="academic-card p-6 md:p-8 rounded-3xl border space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:space-x-5 space-y-4 sm:space-y-0 border-b border-slate-200 dark:border-slate-800 pb-6 text-center sm:text-left">
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-800 flex items-center justify-center font-bold text-3xl text-white shadow-md">
                {user?.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-academic-950 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <h1 className="font-serif text-2xl font-black text-slate-900 dark:text-white">{user?.full_name}</h1>
                <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                  Verified Scholar
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">{user?.email}</p>
            </div>
          </div>

          {saved && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="font-bold">Scholar record updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center">
                  <Building className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mr-1.5" /> Institution / University
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g. Stanford University / Indian Institute of Science"
                  className="w-full glass-input rounded-2xl px-4 py-2.5 text-xs shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 mr-1.5" /> Academic Role
                </label>
                <input
                  type="text"
                  value={academicRole}
                  onChange={(e) => setAcademicRole(e.target.value)}
                  placeholder="e.g. Ph.D. Scholar / Assistant Professor"
                  className="w-full glass-input rounded-2xl px-4 py-2.5 text-xs shadow-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mr-1.5" /> Primary Research Domain
              </label>
              <input
                type="text"
                value={primaryDomain}
                onChange={(e) => setPrimaryDomain(e.target.value)}
                placeholder="e.g. Deepfake Forensics, Multimodal LLMs, Generative Models"
                className="w-full glass-input rounded-2xl px-4 py-2.5 text-xs shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Research Bio & Investigation Scope
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                placeholder="Summary of ongoing doctoral thesis, methodology focus, or laboratory roadmap..."
                className="w-full glass-input rounded-2xl px-4 py-2.5 text-xs resize-none shadow-sm"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? 'Updating Record...' : 'Save Scholar Profile'}</span>
              </button>
            </div>
          </form>
        </div>
      </Card3D>
    </div>
  );
};
