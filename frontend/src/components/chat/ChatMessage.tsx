import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '../../types';
import { Bot, User, Copy, Check, Volume2, VolumeX, Sparkles, GraduationCap } from 'lucide-react';
import { soundFx } from '../../utils/soundFx';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleSpeech = () => {
    soundFx.playClick();
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(message.content);
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        setSpeaking(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert('Text-to-speech is not supported in this browser.');
    }
  };

  return (
    <div className={`flex w-full space-x-3 my-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-9 h-9 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 text-white shadow-sm">
          <GraduationCap className="w-5 h-5" />
        </div>
      )}

      <div
        className={`max-w-[85%] md:max-w-[78%] rounded-3xl px-5 py-4 text-sm shadow-sm transition-all ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-none'
            : 'academic-card text-slate-800 dark:text-slate-100 border rounded-tl-none'
        }`}
      >
        {!isUser ? (
          <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-sm leading-relaxed font-sans">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap leading-relaxed font-medium">{message.content}</p>
        )}

        {/* AI Action Toolbar */}
        {!isUser && (
          <div className="mt-3.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="text-[10px] font-mono font-semibold flex items-center">
              <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400 mr-1.5" />
              <span>ResearchGap Literature Intelligence</span>
            </span>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="p-1.5 hover:text-blue-600 dark:hover:text-white rounded-lg transition-colors"
                title="Copy response"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={handleToggleSpeech}
                className={`p-1.5 rounded-lg transition-colors ${
                  speaking ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/40 animate-pulse' : 'hover:text-blue-600 dark:hover:text-white'
                }`}
                title={speaking ? 'Stop Speech' : 'Listen with Speech Synthesis'}
              >
                {speaking ? <VolumeX className="w-3.5 h-3.5 text-blue-600" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-9 h-9 rounded-2xl bg-slate-200 dark:bg-academic-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center flex-shrink-0 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-sm">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};
