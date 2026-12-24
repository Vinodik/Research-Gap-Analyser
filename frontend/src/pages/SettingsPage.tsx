import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { authService } from '../services/authService';
import { Settings, Globe, Volume2, Bot, Save, CheckCircle2, Sliders } from 'lucide-react';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';

export const SettingsPage: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const [responseStyle, setResponseStyle] = useState<'concise' | 'balanced' | 'detailed' | 'academic'>('academic');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [autoRead, setAutoRead] = useState(false);
  const [soundMuted, setSoundMuted] = useState(soundFx.isMuted());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadPrefs();
  }, []);

  const loadPrefs = async () => {
    try {
      const prefs = await authService.getPreferences();
      if (prefs) {
        setResponseStyle(prefs.response_style || 'academic');
        setVoiceEnabled(prefs.voice_enabled ?? true);
        setAutoRead(prefs.auto_read ?? false);
      }
    } catch (err) {
      console.error('Failed to load preferences:', err);
    }
  };

  const handleSave = async () => {
    soundFx.playScan();
    try {
      await authService.updatePreferences({
        language,
        theme: 'dark',
        response_style: responseStyle,
        voice_enabled: voiceEnabled,
        auto_read: autoRead,
      });
      setSaved(true);
      soundFx.playSuccess();
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Failed to save settings');
    }
  };

  const handleToggleSound = () => {
    const muted = soundFx.toggleMute();
    setSoundMuted(muted);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 relative z-10">
      <Card3D intensity={3} soundOnHover={false}>
        <div className="academic-card p-6 md:p-8 rounded-3xl border border-white/10 bg-academic-950/80 backdrop-blur-xl space-y-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-bold text-slate-100 flex items-center space-x-2">
                  <span>Portal Preferences & AI Reasoning Parameters</span>
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">Customize synthesis depth, reasoning parameters, and audio feedback</p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 font-semibold">
              Scholar v1.0
            </span>
          </div>

          {saved && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0" />
              <span className="font-bold">Preferences saved successfully.</span>
            </div>
          )}

          {/* AI Response Style */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center">
              <Bot className="w-4 h-4 text-blue-400 mr-2" /> Academic Synthesis Reasoning Depth
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { id: 'academic', label: 'Academic', desc: 'Peer-reviewed prose' },
                { id: 'detailed', label: 'Detailed', desc: 'In-depth methodology' },
                { id: 'balanced', label: 'Balanced', desc: 'Standard research mix' },
                { id: 'concise', label: 'Concise', desc: 'Direct brief answers' },
              ].map((style) => {
                const isSelected = responseStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setResponseStyle(style.id as any);
                    }}
                    className={`p-4 rounded-2xl text-left transition-all ${
                      isSelected
                        ? 'bg-blue-600/20 border-2 border-blue-500 shadow-lg shadow-blue-500/20 text-white'
                        : 'bg-academic-900/80 hover:bg-academic-850 border border-white/10 hover:border-blue-500/40 text-slate-200'
                    }`}
                  >
                    <p className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-100'}`}>
                      {style.label}
                    </p>
                    <p className={`text-[11px] mt-1 ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>
                      {style.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio Feedback */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center">
              <Volume2 className="w-4 h-4 text-cyan-400 mr-2" /> Micro-Interaction Audio Cues
            </label>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-academic-900/80 border border-white/10">
              <div>
                <p className="text-xs font-bold text-slate-100">Synthesized Scientific UI Feedback</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Play subtle ambient chimes on node selection & scan</p>
              </div>
              <button
                type="button"
                onClick={handleToggleSound}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                  !soundMuted
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-white/10'
                }`}
              >
                {!soundMuted ? 'Enabled' : 'Muted'}
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4 flex justify-end">
            <button
              onClick={handleSave}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Scholar Configuration</span>
            </button>
          </div>
        </div>
      </Card3D>
    </div>
  );
};
