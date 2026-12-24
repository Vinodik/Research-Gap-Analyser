import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { researchService } from '../services/researchService';
import { GapCard } from '../components/research/GapCard';
import { KnowledgeGraph3D } from '../components/3d/KnowledgeGraph3D';
import { Card3D } from '../components/3d/Card3D';
import { ResearchGapItem, GapCluster } from '../types';
import { soundFx } from '../utils/soundFx';
import {
  BarChart3,
  Layers,
  Zap,
  Sparkles,
  Loader2,
  Compass,
  Search,
  Filter,
  Award,
} from 'lucide-react';

export const ResearchPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'gaps';
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  const [gaps, setGaps] = useState<ResearchGapItem[]>([]);
  const [clusters, setClusters] = useState<GapCluster[]>([]);
  const [v2Ideas, setV2Ideas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const gapsData = await researchService.getAllGaps();
      const clustersData = await researchService.getClusters();
      setGaps(gapsData || []);
      setClusters(clustersData || []);
    } catch (err) {
      console.error('Failed to load research data:', err);
      setGaps([]);
      setClusters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateV2 = async () => {
    soundFx.playScan();
    setLoading(true);
    try {
      const ideas = await researchService.generateV2Ideas('Academic Research & Technology');
      setV2Ideas(ideas || []);
      soundFx.playSuccess();
    } catch (err) {
      console.error('Failed to generate V2 ideas:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', ...Array.from(new Set(gaps.map((g) => g.gap_type).filter(Boolean)))];

  const filteredGaps = gaps.filter((g) => {
    const matchesSearch =
      g.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      g.description.toLowerCase().includes(filterQuery.toLowerCase()) ||
      (g.paper_title && g.paper_title.toLowerCase().includes(filterQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || g.gap_type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10 font-sans">
      {/* Scholarly Hub Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-black text-white flex items-center space-x-2.5">
            <BarChart3 className="w-7 h-7 text-blue-400" />
            <span>{t.researchPageTitle}</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            {t.researchPageSubtitle}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-academic-950/90 border border-white/10 rounded-2xl p-1.5 text-xs shadow-2xl backdrop-blur-xl">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('gaps');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'gaps'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.tabAllGaps} ({gaps.length})</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('graph3d');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'graph3d'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>{t.tab3DGraph}</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('clusters');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'clusters'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t.tabClusters} ({clusters.length})</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('v2');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'v2'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>{t.tabV2Ideas}</span>
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-16 text-blue-400 text-xs font-bold space-x-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Auditing scholarly literature and generating gap topology...</span>
        </div>
      )}

      {/* Tab: 3D Constellation */}
      {activeTab === 'graph3d' && (
        <div className="space-y-4">
          <KnowledgeGraph3D gaps={gaps} height={500} />
        </div>
      )}

      {/* Tab: All Gaps */}
      {activeTab === 'gaps' && !loading && (
        <div className="space-y-5">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 academic-card p-3.5 rounded-2xl border border-white/10 bg-academic-950/80">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder={t.filterPlaceholder}
                className="w-full glass-input rounded-xl pl-9 pr-3 py-2 text-xs font-sans"
              />
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              <span className="text-[11px] text-slate-300 font-bold flex items-center mr-1">
                <Filter className="w-3 h-3 mr-1 text-blue-400" /> {t.taxonomyLabel}
              </span>
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold capitalize transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'bg-academic-900/90 hover:bg-academic-850 border border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredGaps.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-white/10 academic-card bg-academic-950/80">
              <p className="text-slate-400 text-xs">No matching research limitations found for your filter criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGaps.map((gap) => (
                <GapCard key={gap.id} gap={gap} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Clusters */}
      {activeTab === 'clusters' && !loading && (
        <div className="space-y-5">
          {clusters.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-white/10 academic-card bg-academic-950/80">
              <p className="text-slate-400 text-xs">No limitation clusters formed yet. Upload papers to cluster research gaps.</p>
            </div>
          ) : (
            clusters.map((cluster) => (
              <Card3D key={cluster.id} intensity={5} soundOnHover={false}>
                <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/80 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 flex items-center justify-center font-black text-sm">
                        {cluster.frequency_count}x
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{cluster.title}</h3>
                        <p className="text-xs text-slate-300 mt-0.5">{cluster.description}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full badge-critical">
                      {cluster.severity}
                    </span>
                  </div>

                  {cluster.gaps && cluster.gaps.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {cluster.gaps.map((g) => (
                        <GapCard key={g.id} gap={g} />
                      ))}
                    </div>
                  )}
                </div>
              </Card3D>
            ))
          )}
        </div>
      )}

      {/* Tab: V2 Ideas */}
      {activeTab === 'v2' && !loading && (
        <div className="space-y-6">
          <Card3D intensity={4} soundOnHover={false}>
            <div className="academic-card p-7 rounded-3xl border border-white/10 bg-academic-950/80 flex flex-col md:flex-row items-center justify-between gap-5">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold mb-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>AI Scholarly Proposal Engine</span>
                </div>
                <h3 className="text-xl font-serif font-black text-white">
                  Novel Research Architectures & Version 2 Solutions
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Synthesize high-impact dissertation & conference papers by formulating direct architectural answers to recurring literature gaps.
                </p>
              </div>
              <button
                onClick={handleGenerateV2}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all flex items-center space-x-2 flex-shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.generateProposalsBtn}</span>
              </button>
            </div>
          </Card3D>

          {v2Ideas.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-white/10 academic-card bg-academic-950/80">
              <p className="text-slate-400 text-xs">Click "Synthesize Proposals" above to generate novel V2 project ideas based on your uploaded research gap matrix.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {v2Ideas.map((idea, idx) => (
                <Card3D key={idx} intensity={5} soundOnHover={true}>
                  <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/80 space-y-4 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          V2 Proposal #{idx + 1}
                        </span>
                        <span className="text-[10px] font-mono text-blue-400 font-bold flex items-center">
                          <Award className="w-3.5 h-3.5 mr-1" /> High Publication Horizon
                        </span>
                      </div>

                      <h4 className="text-base font-serif font-bold text-white leading-snug mb-2">
                        {idea.title}
                      </h4>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {idea.proposed_solution}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-academic-900/80 border border-white/10 text-xs space-y-2">
                      <p className="text-slate-300">
                        <strong className="text-blue-400 font-bold">Recommended Tech Stack: </strong>
                        <span className="font-mono text-xs">{idea.potential_technology}</span>
                      </p>
                      <p className="text-slate-300">
                        <strong className="text-emerald-400 font-bold">Empirical Benchmark Gain: </strong>
                        <span>{idea.expected_improvement}</span>
                      </p>
                      <p className="text-slate-300">
                        <strong className="text-amber-400 font-bold">Novelty Contribution: </strong>
                        <span>{idea.novelty_aspect}</span>
                      </p>
                    </div>
                  </div>
                </Card3D>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
