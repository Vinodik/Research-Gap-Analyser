import React from 'react';
import { Sparkles, FileText, Cpu, CheckCircle } from 'lucide-react';

interface LaserScanner3DProps {
  fileName?: string;
  isScanning?: boolean;
  statusText?: string;
}

export const LaserScanner3D: React.FC<LaserScanner3DProps> = ({
  fileName = 'Research_Paper.pdf',
  isScanning = true,
  statusText = 'Analyzing methodology, datasets, and limitations...',
}) => {
  return (
    <div className="relative w-full rounded-2xl border border-brand-500/30 bg-surface-950/80 backdrop-blur-md p-6 overflow-hidden">
      {/* 3D Perspective Hologram Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(99, 102, 241, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          transform: 'perspective(400px) rotateX(45deg)',
          transformOrigin: 'top center',
        }}
      />

      {/* Sweeping Laser Line Animation */}
      {isScanning && (
        <div
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-laser-sweep z-10 pointer-events-none"
          style={{
            animation: 'laserSweep 2.2s ease-in-out infinite alternate',
          }}
        />
      )}

      {/* Hologram Card Display */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="relative w-14 h-16 rounded-xl bg-surface-900 border border-brand-500/40 flex items-center justify-center shadow-lg shadow-brand-500/20 group">
            <FileText className="w-7 h-7 text-brand-400" />
            {isScanning && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-black text-white">{fileName}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                PDF Document
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
              <span>{statusText}</span>
            </p>
          </div>
        </div>

        {/* Live Signal Telemetry */}
        <div className="flex items-center space-x-3 text-xs bg-surface-900/80 px-4 py-2 rounded-xl border border-slate-800">
          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Neural Core</div>
            <div className="font-mono text-cyan-400 font-bold text-xs">ONLINE (98.4%)</div>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Extraction</div>
            <div className="font-mono text-emerald-400 font-bold text-xs">V2 SYNC</div>
          </div>
        </div>
      </div>
    </div>
  );
};

