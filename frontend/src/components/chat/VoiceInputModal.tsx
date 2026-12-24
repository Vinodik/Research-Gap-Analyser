import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Radio } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface VoiceInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTextRecognized: (text: string) => void;
}

export const VoiceInputModal: React.FC<VoiceInputModalProps> = ({ isOpen, onClose, onTextRecognized }) => {
  const { t, language } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;

      // Set recognition language mapping
      const langMap: Record<string, string> = {
        en: 'en-US',
        kn: 'kn-IN',
        hi: 'hi-IN',
        te: 'te-IN',
        ta: 'ta-IN',
        ml: 'ml-IN'
      };
      rec.lang = langMap[language] || 'en-US';

      rec.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      rec.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, [language, isOpen]);

  if (!isOpen) return null;

  const toggleListening = () => {
    if (!recognition) {
      alert('Speech recognition is not supported in your browser. Please try Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      recognition.start();
      setIsListening(true);
    }
  };

  const handleSend = () => {
    if (transcript.trim()) {
      onTextRecognized(transcript);
      if (recognition && isListening) {
        recognition.stop();
      }
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 border border-slate-700 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
          <Radio className="w-5 h-5 text-brand-400 animate-pulse" />
          <span>{t.voiceInput} ({language.toUpperCase()})</span>
        </h3>

        <div className="flex flex-col items-center justify-center py-6">
          <button
            onClick={toggleListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? 'bg-rose-600 animate-ping shadow-lg shadow-rose-500/50'
                : 'bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/30'
            }`}
          >
            {isListening ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
          </button>
          <p className="mt-4 text-xs font-medium text-slate-300">
            {isListening ? t.listening : 'Click microphone to start speaking'}
          </p>
        </div>

        {/* Live Transcript Box */}
        <div className="bg-surface-950/80 rounded-xl p-3 border border-slate-800 min-h-[80px] max-h-[150px] overflow-y-auto mb-4 text-sm text-slate-200">
          {transcript || <span className="text-slate-600 italic">Recognized speech will appear here...</span>}
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-xl bg-surface-800 hover:bg-surface-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={!transcript.trim()}
            className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs transition-colors shadow-md"
          >
            Insert Text
          </button>
        </div>
      </div>
    </div>
  );
};
