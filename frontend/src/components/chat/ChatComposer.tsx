import React, { useState, useRef } from 'react';
import { Paperclip, Mic, Send, X, FileText, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { VoiceInputModal } from './VoiceInputModal';
import { paperService } from '../../services/paperService';
import { UploadedFile } from '../../types';
import { soundFx } from '../../utils/soundFx';

interface ChatComposerProps {
  onSendMessage: (text: string, attachmentIds: string[]) => void;
  disabled?: boolean;
}

export const ChatComposer: React.FC<ChatComposerProps> = ({ onSendMessage, disabled }) => {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickPrompts = [
    'Audit recurring methodological limitations in uploaded papers',
    'Formulate a high-impact V2 research proposal addressing dataset bias',
    'Synthesize cross-paper baseline accuracy vs latency trade-offs',
  ];

  const handleSend = () => {
    if ((input.trim() || attachments.length > 0) && !disabled) {
      soundFx.playSuccess();
      onSendMessage(
        input.trim(),
        attachments.map((a) => a.id)
      );
      setInput('');
      setAttachments([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      soundFx.playScan();
      try {
        const uploaded = await paperService.uploadFile(file);
        setAttachments((prev) => [...prev, uploaded]);
        soundFx.playSuccess();
      } catch (err: any) {
        alert(err?.response?.data?.detail || 'File upload failed');
      } finally {
        setUploading(false);
      }
    }
  };

  const removeAttachment = (id: string) => {
    soundFx.playClick();
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 pb-3 space-y-2">
      {/* Quick Prompt Pills */}
      {attachments.length === 0 && !input && (
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 px-1">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundFx.playClick();
                setInput(prompt);
              }}
              className="text-[11px] font-medium text-slate-200 hover:text-white bg-academic-900/90 hover:bg-academic-850 border border-blue-500/30 hover:border-blue-400 px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-all shadow-md shadow-blue-950/20 flex items-center space-x-1.5"
            >
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>
      )}

      {/* Attached Files List */}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 px-2">
          {attachments.map((file) => (
            <div
              key={file.id}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-xs text-blue-300 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span className="truncate max-w-[160px] font-medium">{file.original_filename}</span>
              <button
                onClick={() => removeAttachment(file.id)}
                className="hover:text-rose-400 p-0.5 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main Input Bar */}
      <div className="academic-card rounded-3xl p-3 border border-white/10 bg-academic-950/90 shadow-2xl focus-within:border-blue-500 transition-all">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Inquire on methodology, request limitation extraction, or formulate novel thesis..."
          rows={1}
          className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-400 outline-none resize-none min-h-[44px] max-h-[160px]"
        />

        <div className="flex items-center justify-between pt-2 px-2 border-t border-white/10">
          <div className="flex items-center space-x-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
              accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg,.webp"
            />
            <button
              onClick={() => {
                soundFx.playClick();
                fileInputRef.current?.click();
              }}
              disabled={uploading}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              title="Attach PDF manuscript or document"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setVoiceModalOpen(true);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              title="Voice Input (Speech Recognition)"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSend}
              disabled={(!input.trim() && attachments.length === 0) || disabled}
              className="flex items-center space-x-1.5 py-2.5 px-5 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-bold text-xs shadow-lg shadow-blue-600/25 transition-all hover:scale-105 active:scale-95"
            >
              <span>Consult Copilot</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <VoiceInputModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onTextRecognized={(text) => setInput((prev) => (prev ? `${prev} ${text}` : text))}
      />
    </div>
  );
};
