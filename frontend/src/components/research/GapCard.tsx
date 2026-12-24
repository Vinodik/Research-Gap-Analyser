import React from 'react';
import { ResearchGapItem } from '../../types';
import { Card3D } from '../3d/Card3D';
import { ArrowUpRight, Zap, Target, BookOpen } from 'lucide-react';

interface GapCardProps {
  gap: ResearchGapItem;
  onClick?: () => void;
}

export const GapCard: React.FC<GapCardProps> = ({ gap, onClick }) => {
  const severityBadgeClass: Record<string, string> = {
    Critical: 'badge-critical',
    High: 'badge-high',
    Medium: 'badge-medium',
    Low: 'badge-low',
  };

  const currentBadge = severityBadgeClass[gap.severity] || severityBadgeClass.High;

  return (
    <Card3D intensity={5} soundOnHover={true} onClick={onClick}>
      <div className="academic-card academic-card-hover p-5 rounded-2xl flex flex-col justify-between space-y-4 h-full border border-white/10 bg-academic-950/80">
        <div>
          {/* Header Badges */}
          <div className="flex items-start justify-between gap-2 mb-2.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/30 flex items-center space-x-1">
              <Target className="w-3 h-3 text-blue-400 mr-1" />
              <span>{gap.gap_type}</span>
            </span>

            <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md ${currentBadge}`}>
              {gap.severity} Priority
            </span>
          </div>

          {/* Title */}
          <h4 className="text-sm font-bold text-white leading-snug mb-2 group-hover:text-blue-400 transition-colors">
            {gap.title}
          </h4>

          {/* Description */}
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {gap.description}
          </p>

          {/* Impact Statement */}
          {gap.impact && (
            <div className="p-3 rounded-xl bg-academic-900/80 border border-white/10 text-xs text-slate-400 flex items-start space-x-2">
              <Zap className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-200">Scientific Impact: </strong>
                <span>{gap.impact}</span>
              </div>
            </div>
          )}
        </div>

        {/* Paper Citation Link */}
        {gap.paper_title && (
          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-2 truncate">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate max-w-[210px] font-medium text-slate-300">
                {gap.paper_title}
              </span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        )}
      </div>
    </Card3D>
  );
};
