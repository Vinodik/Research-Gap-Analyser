import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { reportService } from '../services/reportService';
import { GeneratedReport } from '../types';
import { BookMarked, Plus, Download, FileText, Loader2, Calendar, Sparkles, Printer, FileCheck } from 'lucide-react';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<GeneratedReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [selectedReport, setSelectedReport] = useState<GeneratedReport | null>(null);

  const [title, setTitle] = useState('');
  const [reportType, setReportType] = useState('gap_analysis');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    try {
      const data = await reportService.getReports();
      setReports(data);
      if (data.length > 0) setSelectedReport(data[0]);
    } catch (err) {
      console.error('Failed to load reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    soundFx.playScan();
    setGenerating(true);
    try {
      const newReport = await reportService.generateReport(title, reportType);
      setTitle('');
      setReports((prev) => [newReport, ...prev]);
      setSelectedReport(newReport);
      soundFx.playSuccess();
    } catch (err) {
      alert('Failed to generate report');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-black text-slate-900 dark:text-white flex items-center space-x-2.5">
            <BookMarked className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            <span>Literature Syntheses & Academic Reports</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Generate and export formal peer-review literature reviews, taxonomy comparison matrices, and gap analysis papers in PDF format.
          </p>
        </div>
      </div>

      {/* Generator Form Banner */}
      <Card3D intensity={4} soundOnHover={false}>
        <div className="academic-card p-6 md:p-7 rounded-3xl border shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Synthesize Publication-Grade Academic Literature Review
            </h3>
          </div>

          <form onSubmit={handleGenerateReport} className="flex flex-col md:flex-row items-center gap-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Report Title e.g. Systematic Literature Review on Deepfake Forensics & Neural Bottlenecks"
              className="flex-1 glass-input rounded-2xl px-4 py-3 text-xs w-full shadow-sm"
            />

            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="glass-input rounded-2xl px-4 py-3 text-xs bg-white dark:bg-academic-850 outline-none w-full md:w-auto cursor-pointer shadow-sm font-semibold"
            >
              <option value="gap_analysis">Comprehensive Gap Analysis Report</option>
              <option value="literature_review">Systematic Literature Review</option>
              <option value="paper_comparison">Methodology Comparison Matrix</option>
            </select>

            <button
              type="submit"
              disabled={generating}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2 w-full md:w-auto justify-center flex-shrink-0"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              <span>{generating ? 'Drafting Report...' : 'Synthesize PDF Report'}</span>
            </button>
          </form>
        </div>
      </Card3D>

      {/* Main Grid: Report List + Preview Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
            Synthesized Reviews ({reports.length})
          </h3>
          {loading ? (
            <div className="text-xs text-blue-600 dark:text-blue-400 py-6 flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading saved reports...</span>
            </div>
          ) : reports.length === 0 ? (
            <p className="text-xs text-slate-400 italic p-3">No reports generated yet.</p>
          ) : (
            reports.map((report) => (
              <Card3D
                key={report.id}
                intensity={5}
                soundOnHover={true}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedReport(report);
                }}
              >
                <div
                  className={`academic-card p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedReport?.id === report.id
                      ? 'border-blue-600 dark:border-blue-500 bg-blue-50/50 dark:bg-academic-800'
                      : 'hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                      {report.report_type.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />{' '}
                      {new Date(report.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {report.report_title}
                  </h4>
                </div>
              </Card3D>
            ))
          )}
        </div>

        {/* Right Preview */}
        <div className="lg:col-span-2">
          {selectedReport ? (
            <div className="academic-card p-6 md:p-8 rounded-3xl border space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-5 gap-3">
                <div>
                  <h2 className="font-serif text-xl font-black text-slate-900 dark:text-white leading-tight">
                    {selectedReport.report_title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Format: {selectedReport.report_type.replace('_', ' ').toUpperCase()} &bull; Date: {new Date(selectedReport.created_at).toLocaleString()}
                  </p>
                </div>

                {selectedReport.id && (
                  <a
                    href={`/api/reports/${selectedReport.id}/download-pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playSuccess()}
                    className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center space-x-2 transition-all hover:scale-105"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                )}
              </div>

              <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-sans">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {selectedReport.content_markdown}
                </ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="academic-card p-16 rounded-3xl border text-center text-slate-400 text-xs">
              Select a literature synthesis from the list to preview its structured academic contents.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
