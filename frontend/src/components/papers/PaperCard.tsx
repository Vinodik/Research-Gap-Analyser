import React from 'react';
import { ResearchPaper } from '../../types';
import { Card3D } from '../3d/Card3D';
import { soundFx } from '../../utils/soundFx';
import { User, Calendar, ExternalLink, Sparkles, Cpu, Layers } from 'lucide-react';

interface PaperCardProps {
  paper: ResearchPaper;
  onAnalyze?: (paperId: string) => void;
}

export const PaperCard: React.FC<PaperCardProps> = ({ paper, onAnalyze }) => {
  return (
    <Card3D intensity={5} soundOnHover={true}>
      <div className="academic-card academic-card-hover p-6 rounded-3xl border border-white/10 bg-academic-950/80 flex flex-col justify-between h-full">
        <div>
          {/* Header Badges */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/30">
              {paper.source_type || 'Peer-Reviewed Manuscript'}
            </span>
            {paper.publication_year && (
              <span className="text-xs text-slate-400 font-mono flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" /> {paper.publication_year}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-serif text-base font-bold text-white leading-snug mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            {paper.title}
          </h3>

          {/* Authors */}
          {paper.authors && (
            <p className="text-xs text-slate-400 mb-3 flex items-center truncate">
              <User className="w-3.5 h-3.5 mr-1.5 flex-shrink-0 text-slate-400" />
              <span className="truncate">{paper.authors}</span>
            </p>
          )}

          {/* Abstract */}
          {paper.abstract && (
            <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
              {paper.abstract}
            </p>
          )}

          {/* Paper Analysis Summary */}
          {paper.analysis && (
            <div className="p-3.5 rounded-2xl bg-academic-900/80 border border-white/10 mb-4 text-xs space-y-2">
              {paper.analysis.methodology && (
                <p className="text-slate-300 flex items-start space-x-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-blue-300">Methodology: </strong>
                    {paper.analysis.methodology}
                  </span>
                </p>
              )}
              {paper.analysis.problem_statement && (
                <p className="text-slate-400 flex items-start space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-slate-200">Core Problem: </strong>
                    {paper.analysis.problem_statement}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
          {paper.url ? (
            <a
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="flex items-center space-x-1.5 text-blue-400 hover:underline font-semibold"
            >
              <span>View DOI / Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-slate-400 font-medium">Local Manuscript</span>
          )}

          {onAnalyze && (
            <button
              onClick={() => {
                soundFx.playScan();
                onAnalyze(paper.id);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Audit Gaps</span>
            </button>
          )}
        </div>
      </div>
    </Card3D>
  );
};
