import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useBackground } from '../../context/BackgroundContext';
import { LanguageCode } from '../../types';
import {
  Globe,
  LogOut,
  Database,
  ShieldCheck,
  Image as ImageIcon,
  Check,
  ChevronDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Gyroscope3D } from '../3d/Gyroscope3D';
import { soundFx } from '../../utils/soundFx';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { currentPreset, setPresetById, presets } = useBackground();
  const [bgMenuOpen, setBgMenuOpen] = useState(false);
  const bgMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (bgMenuRef.current && !bgMenuRef.current.contains(e.target as Node)) {
        setBgMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    soundFx.playClick();
    setLanguage(e.target.value as LanguageCode);
  };

  return (
    <header className="h-16 border-b border-white/[0.08] bg-[#070c18]/85 backdrop-blur-xl px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 shadow-xl transition-all">
      {/* Brand & Academic Insignia */}
      <div className="flex items-center space-x-3.5">
        <Link
          to="/dashboard"
          onClick={() => soundFx.playClick()}
          className="flex items-center space-x-3 group"
        >
          <div className="relative flex items-center justify-center">
            <Gyroscope3D size={38} color="#3b82f6" speed={1.0} />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="font-serif font-black text-lg tracking-tight text-white">
                ResearchGap <span className="text-blue-400 font-sans font-black">AI</span>
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30 uppercase tracking-wider">
                SCHOLAR PRO
              </span>
            </div>
            <div className="flex items-center space-x-2 text-[10px] text-slate-400">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              <span>Scientific Literature Gap & Peer-Review Auditor</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Center Academic Telemetry Badge */}
      <div className="hidden lg:flex items-center space-x-4 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-slate-300 backdrop-blur-md">
        <div className="flex items-center space-x-1.5 text-blue-400 font-bold">
          <Database className="w-3.5 h-3.5" />
          <span>arXiv & CrossRef Synced</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Peer-Review Matrix: Active</span>
        </div>
      </div>

      {/* Right Controls: Wallpaper Atmosphere, Language, Profile */}
      <div className="flex items-center space-x-2.5">
        {/* Research Wallpaper Atmosphere Switcher */}
        <div className="relative" ref={bgMenuRef}>
          <button
            onClick={() => {
              soundFx.playClick();
              setBgMenuOpen(!bgMenuOpen);
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-white/[0.1] bg-white/[0.05] hover:bg-white/[0.08] text-xs font-semibold text-slate-200 hover:border-blue-500/50 transition-all shadow-sm"
            title="Switch Research Photographic Atmosphere"
          >
            <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline-block max-w-[120px] truncate">{currentPreset.name}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* Background Wallpaper Dropdown Popover */}
          {bgMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#090f1e]/95 border border-white/[0.12] shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-2xl">
              <div className="px-2.5 py-1.5 mb-1.5 border-b border-white/[0.08]">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Select Visual Atmosphere
                </span>
              </div>

              <div className="space-y-1.5">
                {presets.map((preset) => {
                  const isSelected = preset.id === currentPreset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        soundFx.playSuccess();
                        setPresetById(preset.id);
                        setBgMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-2.5 p-2 rounded-xl text-left transition-all ${
                        isSelected
                          ? 'bg-blue-600/20 border border-blue-500/40 text-white'
                          : 'hover:bg-white/[0.06] border border-transparent text-slate-300'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="w-10 h-10 rounded-lg object-cover border border-white/10 flex-shrink-0"
                      />
                      <div className="flex-1 truncate">
                        <p className="text-xs font-bold text-white truncate">
                          {preset.name}
                        </p>
                        <span className="text-[10px] font-mono text-blue-400 font-semibold">
                          {preset.category}
                        </span>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Academic Language Selector */}
        <div className="relative flex items-center bg-white/[0.05] border border-white/[0.08] rounded-xl px-2.5 py-1.5 text-xs text-slate-200 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
          <select
            value={language}
            onChange={handleLanguageChange}
            className="bg-transparent outline-none cursor-pointer font-semibold text-slate-200"
          >
            <option value="en" className="bg-[#090f1e] text-white">English</option>
            <option value="kn" className="bg-[#090f1e] text-white">ಕನ್ನಡ (KN)</option>
            <option value="hi" className="bg-[#090f1e] text-white">हिंदी (HI)</option>
            <option value="te" className="bg-[#090f1e] text-white">తెలుగు (TE)</option>
            <option value="ta" className="bg-[#090f1e] text-white">தமிழ் (TA)</option>
            <option value="ml" className="bg-[#090f1e] text-white">മലയാളം (ML)</option>
          </select>
        </div>

        {/* Scholar User Profile */}
        {user && (
          <div className="flex items-center space-x-2 pl-2 border-l border-white/10">
            <Link
              to="/profile"
              onClick={() => soundFx.playClick()}
              className="flex items-center space-x-2.5 p-1 rounded-xl hover:bg-white/[0.06] transition-all group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-white text-xs shadow-md">
                {user.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden xl:block text-left">
                <span className="block text-xs font-bold text-slate-200 group-hover:text-blue-400">
                  {user.full_name}
                </span>
                <span className="block text-[10px] text-slate-400">Scholar #9104</span>
              </div>
            </Link>

            <button
              onClick={() => {
                soundFx.playClick();
                logout();
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
