import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { paperService } from '../services/paperService';
import { PaperCard } from '../components/papers/PaperCard';
import { LaserScanner3D } from '../components/3d/LaserScanner3D';
import { Card3D } from '../components/3d/Card3D';
import { ResearchPaper, UploadedFile } from '../types';
import { soundFx } from '../utils/soundFx';
import {
  FileText,
  Search,
  Upload,
  Loader2,
  BookOpen,
  UploadCloud,
} from 'lucide-react';

export const PapersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [activeTab, setActiveTab] = useState<'uploaded' | 'search'>(initialQuery ? 'search' : 'uploaded');
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [currentFileName, setCurrentFileName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    loadUploadedPapers();
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, []);

  const loadUploadedPapers = async () => {
    setLoading(true);
    try {
      const paperList = await paperService.getUserPapers();
      const fileList = await paperService.getUserFiles();
      setPapers(paperList || []);
      setFiles(fileList || []);
    } catch (err) {
      console.error('Failed to load papers:', err);
      setPapers([]);
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (q: string) => {
    if (!q.trim()) return;
    soundFx.playScan();
    setLoading(true);
    try {
      const data = await paperService.searchPapers(q);
      setSearchResults(data?.papers || []);
      soundFx.playSuccess();
    } catch (err) {
      console.error('Failed to search papers:', err);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    setCurrentFileName(file.name);
    setUploading(true);
    soundFx.playScan();
    try {
      await paperService.uploadFile(file);
      soundFx.playSuccess();
      loadUploadedPapers();
    } catch (err: any) {
      alert(err?.response?.data?.detail || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-black text-white flex items-center space-x-2.5">
            <BookOpen className="w-7 h-7 text-blue-400" />
            <span>Literature & Peer-Reviewed Repository</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            Upload scientific manuscripts (PDF/DOCX) or query global digital libraries (arXiv, CrossRef, PubMed) for heuristic limitation parsing.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 cursor-pointer flex items-center space-x-2 transition-all hover:scale-105 active:scale-95">
            <Upload className="w-4 h-4" />
            <span>{uploading ? 'Parsing Manuscript...' : 'Upload Scientific PDF'}</span>
            <input
              type="file"
              onChange={handleFileChange}
              disabled={uploading}
              accept=".pdf,.docx,.doc,.txt"
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Laser Scanner Active Indicator */}
      {uploading && (
        <div className="animate-in fade-in duration-200">
          <LaserScanner3D
            fileName={currentFileName}
            isScanning={true}
            statusText="Extracting scientific problem statement, benchmark datasets, limitations, and future directions..."
          />
        </div>
      )}

      {/* Academic Manuscript Dropzone */}
      {!uploading && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`relative rounded-3xl border-2 border-dashed p-8 transition-all text-center bg-academic-950/80 backdrop-blur-xl shadow-2xl ${
            isDragOver
              ? 'border-blue-400 bg-blue-600/20 scale-[1.01]'
              : 'border-blue-500/30 hover:border-blue-400 hover:bg-academic-900/90'
          }`}
        >
          <div className="max-w-md mx-auto space-y-2">
            <UploadCloud className={`w-10 h-10 mx-auto transition-transform ${isDragOver ? 'scale-125 text-blue-300' : 'text-blue-400'}`} />
            <p className="text-sm font-bold text-white">Drag & drop scientific publications or PDFs directly here</p>
            <p className="text-xs text-slate-300">PDF, DOCX, TXT format supported with automatic methodology limitation extraction</p>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-white/10 space-x-8 text-xs font-bold">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('uploaded');
          }}
          className={`pb-3 border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'uploaded'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Audited Manuscripts ({papers.length})</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('search');
          }}
          className={`pb-3 border-b-2 transition-all flex items-center space-x-2 ${
            activeTab === 'search'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Global Scientific Literature Search</span>
        </button>
      </div>

      {/* Tab: Uploaded Manuscripts */}
      {activeTab === 'uploaded' && (
        <div>
          {loading ? (
            <div className="flex items-center justify-center py-16 text-blue-400 text-xs font-bold space-x-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Accessing scholarly paper library...</span>
            </div>
          ) : papers.length === 0 ? (
            <Card3D intensity={4}>
              <div className="academic-card p-12 rounded-3xl border border-white/10 bg-academic-950/80 text-center max-w-lg mx-auto space-y-3">
                <FileText className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-base font-bold text-white">No research manuscripts uploaded yet</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Upload your scientific papers to extract problem statements, methodology, benchmark datasets, and limitations mapped onto the 3D knowledge network.
                </p>
              </div>
            </Card3D>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {papers.map((paper) => (
                <PaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Search Literature */}
      {activeTab === 'search' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(searchQuery);
            }}
            className="flex items-center space-x-3 max-w-2xl"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topic or DOI e.g. Diffusion Forensics, Multi-modal LLMs..."
                className="w-full glass-input rounded-2xl pl-11 pr-4 py-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all flex items-center space-x-1.5 hover:scale-105 active:scale-95"
            >
              Search
            </button>
          </form>

          {loading ? (
            <div className="flex items-center justify-center py-16 text-blue-400 text-xs font-bold space-x-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Querying arXiv, CrossRef, and semantic scientific metadata...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {searchResults.map((paper, idx) => (
                <PaperCard key={idx} paper={paper} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
