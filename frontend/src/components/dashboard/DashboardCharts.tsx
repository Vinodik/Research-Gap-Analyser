import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Card3D } from '../3d/Card3D';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';

interface DashboardChartsProps {
  severityData: Array<{ severity: string; count: number; color: string }>;
  gapTypesData: Array<{ name: string; count: number }>;
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ severityData, gapTypesData }) => {
  // Cohesive Blue-Cyan Academic Theme Palettes
  const barColors: Record<string, string> = {
    Critical: '#2563eb', // Deep Royal Blue
    High: '#38bdf8',     // Electric Sky Blue
    Medium: '#60a5fa',   // Bright Cyan Blue
    Low: '#818cf8',      // Soft Indigo Blue
  };

  const pieColors = ['#2563eb', '#38bdf8', '#60a5fa', '#818cf8', '#0284c7', '#06b6d4', '#4f46e5'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
      {/* Gap Severity Distribution Chart */}
      <Card3D intensity={5} soundOnHover={false}>
        <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/80 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Research Limitation Severity Breakdown
                </h3>
                <p className="text-[11px] text-slate-400">
                  Critical, High, Medium, Low severity across audited papers
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 shadow-sm">
              Heuristic Audit
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  opacity={0.6}
                  vertical={false}
                />
                <XAxis dataKey="severity" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(59, 130, 246, 0.12)' }}
                  contentStyle={{
                    backgroundColor: '#0c162c',
                    borderColor: '#3b82f6',
                    borderRadius: '14px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '8px 14px',
                  }}
                  itemStyle={{ color: '#ffffff', fontWeight: 700 }}
                  labelStyle={{ color: '#38bdf8', fontWeight: 700 }}
                />
                <Bar dataKey="count" radius={[6, 6, 2, 2]}>
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={barColors[entry.severity] || '#2563eb'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card3D>

      {/* Gap Types & Domain Breakdown Chart */}
      <Card3D intensity={5} soundOnHover={false}>
        <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/80 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold">
                <PieIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Research Domain & Methodology Distribution
                </h3>
                <p className="text-[11px] text-slate-400">
                  Methodological, Empirical, Evaluation, and Architectural
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 shadow-sm">
              Taxonomy
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gapTypesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="count"
                  stroke="#070d1b"
                  strokeWidth={2}
                >
                  {gapTypesData.map((_, index) => (
                    <Cell
                      key={`pie-cell-${index}`}
                      fill={pieColors[index % pieColors.length]}
                      className="transition-transform hover:scale-105 duration-200 cursor-pointer"
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0c162c',
                    borderColor: '#3b82f6',
                    borderRadius: '14px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '8px 14px',
                  }}
                  itemStyle={{ color: '#ffffff', fontWeight: 700 }}
                  labelStyle={{ color: '#38bdf8', fontWeight: 700 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card3D>
    </div>
  );
};
