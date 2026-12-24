import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { chatService } from '../services/chatService';
import { Conversation, Message } from '../types';
import { ChatMessage } from '../components/chat/ChatMessage';
import { ChatComposer } from '../components/chat/ChatComposer';
import { useLanguage } from '../context/LanguageContext';
import { Gyroscope3D } from '../components/3d/Gyroscope3D';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';
import { Loader2, GraduationCap } from 'lucide-react';

export const ChatPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [streamingText, setStreamingText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id) {
      loadConversationDetail(id);
    } else {
      setConversation(null);
      setMessages([]);
    }
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversationDetail = async (convId: string) => {
    try {
      const data = await chatService.getConversation(convId);
      setConversation(data);
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Failed to load conversation:', err);
    }
  };

  const handleSendMessage = async (text: string, attachments: string[]) => {
    // 1. Append temporary user message to UI
    const tempUserMsg: Message = {
      id: `temp_user_${Date.now()}`,
      conversation_id: id || '',
      role: 'user',
      content: text,
      language: language,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    setIsGenerating(true);
    setStreamingText('');

    let currentConvId = id;

    try {
      await chatService.sendMessageStream(
        text,
        currentConvId,
        language,
        attachments,
        undefined,
        (chunk) => {
          setStreamingText((prev) => prev + chunk);
        },
        (meta) => {
          if (!currentConvId && meta.conversation_id) {
            currentConvId = meta.conversation_id;
            navigate(`/chat/${meta.conversation_id}`, { replace: true });
          }
        },
        (msgId) => {
          setIsGenerating(false);
          setStreamingText('');
          soundFx.playSuccess();
          if (currentConvId) {
            loadConversationDetail(currentConvId);
          }
        }
      );
    } catch (err) {
      console.error('Error in chat stream:', err);
      setIsGenerating(false);
      setStreamingText('');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6.5rem)] max-w-5xl mx-auto academic-card rounded-3xl border border-white/10 bg-academic-950/90 shadow-2xl overflow-hidden relative z-10">
      {/* Top HUD Header Info */}
      <div className="px-6 py-3.5 border-b border-white/10 flex items-center justify-between bg-academic-900/80">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <h2 className="text-sm font-bold text-white truncate max-w-md">
              {conversation ? conversation.title : 'New Scholarly Consultation'}
            </h2>
            <p className="text-[10px] text-slate-300 font-medium">
              Literature Review & Gap Synthesis Engine
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="hidden sm:inline-flex items-center space-x-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300">
            <GraduationCap className="w-3.5 h-3.5 mr-1 text-blue-400" />
            <span>Gemini 3.8 Scholar</span>
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {messages.length === 0 && !isGenerating ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6">
            <div className="relative">
              <Gyroscope3D size={84} color="#3b82f6" speed={1.0} />
            </div>

            <div className="max-w-md space-y-2">
              <h3 className="font-serif text-xl font-black text-white">
                Academic Research Copilot
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Interrogate published literature limitations, extract unresolved methodology gaps, correlate multi-paper datasets, or generate publication-ready abstracts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
              <Card3D intensity={5}>
                <div
                  onClick={() =>
                    handleSendMessage('Audit key methodology limitations across all uploaded papers.', [])
                  }
                  className="p-4 rounded-2xl bg-academic-900/90 hover:bg-academic-850 border border-blue-500/30 hover:border-blue-400 text-left cursor-pointer transition-all shadow-lg shadow-blue-950/20 group"
                >
                  <p className="text-xs font-bold text-white mb-1 group-hover:text-blue-300">Methodology Audit</p>
                  <p className="text-[11px] text-slate-300">Extract recurring architectural bottlenecks</p>
                </div>
              </Card3D>

              <Card3D intensity={5}>
                <div
                  onClick={() =>
                    handleSendMessage('Formulate a novel V2 proposal addressing cross-modal deepfake generalization.', [])
                  }
                  className="p-4 rounded-2xl bg-academic-900/90 hover:bg-academic-850 border border-blue-500/30 hover:border-blue-400 text-left cursor-pointer transition-all shadow-lg shadow-blue-950/20 group"
                >
                  <p className="text-xs font-bold text-white mb-1 group-hover:text-blue-300">Synthesize V2 Solution</p>
                  <p className="text-[11px] text-slate-300">Draft publishable novelty thesis</p>
                </div>
              </Card3D>
            </div>
          </div>
        ) : (
          messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)
        )}

        {/* Live Streaming AI Message */}
        {isGenerating && (
          <div className="flex w-full space-x-3 my-4 justify-start">
            <div className="w-9 h-9 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 text-white shadow-md">
              <GraduationCap className="w-5 h-5 animate-pulse" />
            </div>

            <div className="max-w-[85%] md:max-w-[78%] academic-card text-white border border-white/10 rounded-3xl rounded-tl-none px-5 py-4 text-sm shadow-xl bg-academic-900/90">
              {streamingText ? (
                <div className="prose prose-invert max-w-none text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                  {streamingText}
                  <span className="inline-block w-2 h-4 bg-blue-400 ml-1.5 animate-pulse rounded-sm" />
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-xs text-blue-400 font-medium py-1">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                  <span>ResearchGap AI is auditing literature & formulating response...</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Composer */}
      <ChatComposer onSendMessage={handleSendMessage} disabled={isGenerating} />
    </div>
  );
};
