import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { ResearchProject } from '../types';
import { FolderKanban, Plus, Folder, Calendar, ArrowRight, Loader2, X, Sparkles, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ResearchProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/projects');
      setProjects(res.data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playScan();
    try {
      await apiClient.post('/projects', { title, domain, description });
      setTitle('');
      setDomain('');
      setDescription('');
      setModalOpen(false);
      soundFx.playSuccess();
      loadProjects();
    } catch (err) {
      alert('Failed to create project');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-black text-slate-900 dark:text-white flex items-center space-x-2.5">
            <FolderKanban className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            <span>Research Lab Workspaces</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Cluster related literature manuscripts, consultation transcripts, limitation matrices, and reports under distinct research labs.
          </p>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            setModalOpen(true);
          }}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 flex items-center space-x-2 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Lab Workspace</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-blue-600 dark:text-blue-400 text-xs font-bold space-x-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading research workspaces...</span>
        </div>
      ) : projects.length === 0 ? (
        <Card3D intensity={4}>
          <div className="academic-card p-12 rounded-3xl border text-center max-w-lg mx-auto space-y-3">
            <Folder className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">No research workspaces configured yet</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Create a research lab workspace to correlate manuscripts and multi-turn AI literature investigations under a common taxonomy.
            </p>
          </div>
        </Card3D>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <Card3D
              key={proj.id}
              intensity={5}
              soundOnHover={true}
              onClick={() => navigate('/research')}
            >
              <div className="academic-card academic-card-hover p-6 rounded-3xl border cursor-pointer flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {proj.domain || 'General Research'}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />{' '}
                      {new Date(proj.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {proj.title}
                  </h3>

                  {proj.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4">
                      {proj.description}
                    </p>
                  )}
                </div>

                <div className="pt-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-blue-600 dark:text-blue-400 font-bold">
                  <span>Enter Lab Workspace</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      )}

      {/* New Project Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="academic-card w-full max-w-md rounded-3xl p-7 border relative shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-serif font-black text-slate-900 dark:text-white">
                Create Research Lab Workspace
              </h3>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Lab Project Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Deepfake Forensics Benchmarks Lab"
                  className="w-full glass-input rounded-2xl px-4 py-2.5 text-sm shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Scientific Domain / Taxonomy
                </label>
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="e.g. Computer Vision, Digital Forensics, Bio-Informatics"
                  className="w-full glass-input rounded-2xl px-4 py-2.5 text-sm shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Scope & Investigation Objectives
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Key hypotheses, empirical baseline datasets, and target publication venues..."
                  rows={3}
                  className="w-full glass-input rounded-2xl px-4 py-2.5 text-sm resize-none shadow-sm"
                />
              </div>

              <div className="flex items-center space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-academic-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Launch Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
