import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { chatService } from '../../services/chatService';
import { Conversation } from '../../types';
import { soundFx } from '../../utils/soundFx';
import {
  LayoutDashboard,
  Search,
  FolderKanban,
  BarChart3,
  Settings,
  Trash2,
  ChevronLeft,
  ChevronRight,
  BookMarked,
  Sparkles,
  Shield,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [collapsed, setCollapsed] = useState<boolean>(false);

  useEffect(() => {
    loadConversations();
  }, [location.pathname]);

  const loadConversations = async () => {
    try {
      const data = await chatService.getConversations();
      setConversations(data);
    } catch (err) {
      console.error('Failed to load chats:', err);
    }
  };

  const handleNewChat = async () => {
    soundFx.playClick();
    try {
      const newConv = await chatService.createConversation('New Research Consultation');
      navigate(`/chat/${newConv.id}`);
    } catch (err) {
      console.error('Failed to create new chat:', err);
    }
  };

  const handleDeleteChat = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    e.preventDefault();
    soundFx.playClick();
    try {
      await chatService.deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (location.pathname.includes(id)) {
        navigate('/chat');
      }
    } catch (err) {
      console.error('Failed to delete chat:', err);
    }
  };

  // Sleek, Essential Core Navigation
  const navItems = [
    { label: t.dashboard, icon: LayoutDashboard, path: '/dashboard' },
    { label: t.researchGaps, icon: BarChart3, path: '/research' },
    { label: t.paperSearch, icon: Search, path: '/papers/search' },
    { label: t.reports, icon: BookMarked, path: '/reports' },
    { label: t.projects, icon: FolderKanban, path: '/projects' },
    { label: t.settings, icon: Settings, path: '/settings' },
    ...(user?.is_admin ? [{ label: 'Admin Portal', icon: Shield, path: '/admin' }] : []),
  ];

  return (
    <aside
      className={`h-[calc(100vh-4rem)] bg-academic-950/90 backdrop-blur-2xl border-r border-white/10 flex flex-col transition-all duration-300 relative z-30 shadow-2xl ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse Toggle */}
      <button
        onClick={() => {
          soundFx.playClick();
          setCollapsed(!collapsed);
        }}
        className="absolute -right-3 top-5 w-6 h-6 rounded-full bg-academic-900 border border-white/20 text-slate-300 flex items-center justify-center hover:bg-blue-600 hover:text-white shadow-md z-40 transition-all hover:scale-105"
        title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* New Consultation CTA Button */}
      <div className="p-3">
        <button
          onClick={handleNewChat}
          onMouseEnter={() => soundFx.playHover()}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] border border-white/10 ${
            collapsed ? 'px-2' : ''
          }`}
        >
          <Sparkles className="w-4 h-4 flex-shrink-0 animate-pulse" />
          {!collapsed && <span>{t.newChat}</span>}
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="px-3 py-2 space-y-1.5 border-b border-white/10">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => soundFx.playClick()}
              onMouseEnter={() => soundFx.playHover()}
              className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
              title={item.label}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-blue-400'}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries List */}
      {!collapsed && (
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
              {t.recentConversations} ({conversations.length})
            </span>
          </div>
          {conversations.length === 0 ? (
            <p className="text-xs text-slate-500 px-2 italic">No past consultations.</p>
          ) : (
            conversations.slice(0, 6).map((conv) => {
              const isActive = location.pathname.includes(conv.id);
              return (
                <Link
                  key={conv.id}
                  to={`/chat/${conv.id}`}
                  onClick={() => soundFx.playClick()}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="truncate pr-2">{conv.title}</span>
                  <button
                    onClick={(e) => handleDeleteChat(e, conv.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-400 rounded transition-all"
                    title="Delete consultation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </Link>
              );
            })
          )}
        </div>
      )}
    </aside>
  );
};
