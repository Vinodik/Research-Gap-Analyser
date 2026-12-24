import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { researchService } from '../services/researchService';
import { DashboardCharts } from '../components/dashboard/DashboardCharts';
import { KnowledgeGraph3D } from '../components/3d/KnowledgeGraph3D';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';
import {
  Search,
  ArrowRight,
  ShieldAlert,
  Layers,
  Zap,
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [searchTopic, setSearchTopic] = useState('');
  const [gaps, setGaps] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
    loadGaps();
  }, []);

  const loadStats = async () => {
    try {
      const data = await researchService.getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const loadGaps = async () => {
    try {
      const gapList = await researchService.getAllGaps();
      setGaps(gapList || []);
    } catch (err) {
      console.error('Failed to load gaps:', err);
      setGaps([]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTopic.trim()) {
      soundFx.playSuccess();
      navigate(`/papers/search?q=${encodeURIComponent(searchTopic)}`);
    }
  };

  const highImpactCount = stats?.severity_distribution?.find((s: any) => s.severity === 'High')?.count || 0;

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10 font-sans">
      {/* Academic Institutional Hero Banner */}
      <div className="academic-card p-6 md:p-8 rounded-3xl border border-blue-500/30 bg-academic-950/90 relative overflow-hidden shadow-2xl">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-3.5 backdrop-blur-md">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            <span>Institute for Scientific Synthesis & Literature Auditing</span>
          </div>

          <h1 className="font-serif text-2xl md:text-4xl font-black text-white tracking-tight leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-2.5 leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* Academic Search Box Bar */}
          <form onSubmit={handleSearchSubmit} className="mt-6 flex items-center max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchTopic}
                onChange={(e) => setSearchTopic(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full glass-input rounded-2xl pl-11 pr-4 py-3 text-sm placeholder-slate-400 shadow-sm font-sans"
              />
            </div>
            <button
              type="submit"
              className="ml-3 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all flex items-center space-x-1.5 hover:scale-105 active:scale-95 flex-shrink-0"
            >
              <span>{t.searchBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* 4 Real Academic Research Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <Card3D intensity={5} soundOnHover={true}>
          <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                {t.indexedPubs}
              </p>
              <h3 className="text-2xl md:text-3xl font-serif font-black text-white mt-1">
                {stats?.total_papers_analyzed ?? 0}
              </h3>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center mt-1">
                <CheckCircle2 className="w-3 h-3 mr-1" /> {t.peerReviewedBadge}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>
        </Card3D>

        <Card3D intensity={5} soundOnHover={true}>
          <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                {t.unresolvedGaps}
              </p>
              <h3 className="text-2xl md:text-3xl font-serif font-black text-rose-400 mt-1">
                {stats?.total_gaps_identified ?? 0}
              </h3>
              <span className="text-[10px] text-amber-400 font-semibold flex items-center mt-1">
                <ShieldAlert className="w-3 h-3 mr-1" /> {highImpactCount} {t.highImpactBadge}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
        </Card3D>

        <Card3D intensity={5} soundOnHover={true}>
          <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                {t.gapClusters}
              </p>
              <h3 className="text-2xl md:text-3xl font-serif font-black text-indigo-400 mt-1">
                {stats?.clusters_count ?? 0}
              </h3>
              <span className="text-[10px] text-indigo-400 font-semibold flex items-center mt-1">
                <Layers className="w-3 h-3 mr-1" /> {t.synergyBadge}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Layers className="w-6 h-6" />
            </div>
          </div>
        </Card3D>

        <Card3D intensity={5} soundOnHover={true}>
          <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                {t.v2Proposals}
              </p>
              <h3 className="text-2xl md:text-3xl font-serif font-black text-amber-400 mt-1">
                {stats?.clusters_count ? `${stats.clusters_count}` : '0'}
              </h3>
              <span className="text-[10px] text-amber-400 font-semibold flex items-center mt-1">
                <Award className="w-3 h-3 mr-1" /> {t.publicationHorizonBadge}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Zap className="w-6 h-6" />
            </div>
          </div>
        </Card3D>
      </div>

      {/* 3D Knowledge Network Constellation Centerpiece */}
      <KnowledgeGraph3D
        gaps={gaps}
        onSelectGap={() => navigate('/research?tab=gaps')}
        height={440}
      />

      {/* Analytics Charts */}
      {stats && (
        <DashboardCharts
          severityData={stats.severity_distribution}
          gapTypesData={stats.gap_types_breakdown}
        />
      )}
    </div>
  );
};
