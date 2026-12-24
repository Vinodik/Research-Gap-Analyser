import React, { useEffect, useState } from 'react';
import { adminService } from '../services/adminService';
import { Card3D } from '../components/3d/Card3D';
import { soundFx } from '../utils/soundFx';
import {
  ShieldCheck,
  Users,
  MessageSquare,
  FileText,
  Database,
  Trash2,
  Loader2,
  Search,
  CheckCircle2,
  Layers,
  Activity,
  Shield,
  Radio,
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'chats' | 'database'>('overview');
  const [overview, setOverview] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [chats, setChats] = useState<any[]>([]);
  const [dbView, setDbView] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChat, setSelectedChat] = useState<any>(null);

  useEffect(() => {
    loadAdminData();
    // Real-time polling for user activity & online status every 10s
    const timer = setInterval(() => {
      adminService.getAllUsers().then(setUsers).catch(() => {});
      adminService.getOverview().then(setOverview).catch(() => {});
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [ovData, usersData, chatsData, dbData] = await Promise.all([
        adminService.getOverview(),
        adminService.getAllUsers(),
        adminService.getAllChats(),
        adminService.getDatabaseView(),
      ]);
      setOverview(ovData);
      setUsers(usersData);
      setChats(chatsData);
      setDbView(dbData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, email: string) => {
    if (!window.confirm(`Are you sure you want to delete user account "${email}"? This action is permanent.`)) {
      return;
    }
    soundFx.playClick();
    try {
      await adminService.deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      soundFx.playSuccess();
    } catch (err: any) {
      alert(err?.response?.data?.detail || 'Failed to delete user.');
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-7 relative z-10 font-sans">
      {/* Admin Operations Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono font-bold mb-2">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>SUPER ADMIN OPERATIONAL PORTAL</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-black text-white flex items-center space-x-2.5">
            <Shield className="w-7 h-7 text-blue-400" />
            <span>ResearchGap AI Administration & Database Vault</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            Monitor registered scholars, active online sessions, user AI conversation logs, and inspect live SQLite database tables.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-academic-950/90 border border-white/10 rounded-2xl p-1.5 text-xs shadow-2xl backdrop-blur-xl">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('overview');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('users');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Users ({users.length})</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('chats');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'chats'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>User Chats ({chats.length})</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('database');
            }}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'database'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Database className="w-4 h-4 text-cyan-400" />
            <span>SQLite Database</span>
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-16 text-blue-400 text-xs font-bold space-x-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Fetching system metrics and database records...</span>
        </div>
      )}

      {/* TAB 1: OVERVIEW METRICS */}
      {activeTab === 'overview' && !loading && overview && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card3D intensity={5}>
              <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Registered Scholars</p>
                  <h3 className="text-2xl md:text-3xl font-serif font-black text-white mt-1">{overview.total_users}</h3>
                  <span className="text-[10px] text-emerald-400 font-semibold flex items-center mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                    {overview.online_users} Online Now
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Users className="w-6 h-6" />
                </div>
              </div>
            </Card3D>

            <Card3D intensity={5}>
              <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Indexed Papers</p>
                  <h3 className="text-2xl md:text-3xl font-serif font-black text-blue-400 mt-1">{overview.total_papers}</h3>
                  <span className="text-[10px] text-blue-400 font-semibold flex items-center mt-1">
                    <FileText className="w-3 h-3 mr-1" /> {overview.total_files} Storage Files
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <FileText className="w-6 h-6" />
                </div>
              </div>
            </Card3D>

            <Card3D intensity={5}>
              <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">AI Consultations</p>
                  <h3 className="text-2xl md:text-3xl font-serif font-black text-indigo-400 mt-1">{overview.total_chats}</h3>
                  <span className="text-[10px] text-indigo-400 font-semibold flex items-center mt-1">
                    <MessageSquare className="w-3 h-3 mr-1" /> {overview.total_messages} Total Messages
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <MessageSquare className="w-6 h-6" />
                </div>
              </div>
            </Card3D>

            <Card3D intensity={5}>
              <div className="academic-card p-5 rounded-2xl border border-white/10 bg-academic-950/80 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Research Gaps</p>
                  <h3 className="text-2xl md:text-3xl font-serif font-black text-rose-400 mt-1">{overview.total_gaps}</h3>
                  <span className="text-[10px] text-amber-400 font-semibold flex items-center mt-1">
                    <Layers className="w-3 h-3 mr-1" /> {overview.total_clusters} Clusters
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <Layers className="w-6 h-6" />
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      )}

      {/* TAB 2: REGISTERED USERS WITH ONLINE STATUS */}
      {activeTab === 'users' && !loading && (
        <div className="space-y-4">
          <div className="flex items-center justify-between academic-card p-4 rounded-2xl border border-white/10 bg-academic-950/80">
            <div className="relative w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search user name or email..."
                className="w-full glass-input rounded-xl pl-9 pr-3 py-2 text-xs"
              />
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
              <span className="flex items-center text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                {users.filter((u) => u.is_online).length} Online Now
              </span>
              <span>&bull;</span>
              <span>Total: {users.length} Users</span>
            </div>
          </div>

          <div className="academic-card rounded-3xl border border-white/10 overflow-hidden bg-academic-950/90 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-academic-900 border-b border-white/10 text-slate-400 uppercase font-mono font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">Scholar User</th>
                    <th className="p-4">Online Status</th>
                    <th className="p-4">Role & Institution</th>
                    <th className="p-4">Registered Date</th>
                    <th className="p-4 text-center">Papers</th>
                    <th className="p-4 text-center">Gaps</th>
                    <th className="p-4 text-center">Chats</th>
                    <th className="p-4 text-center">Admin Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-200">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-semibold">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <div className="w-9 h-9 rounded-full bg-blue-600/30 border border-blue-500/40 text-blue-300 flex items-center justify-center font-bold">
                              {u.full_name?.charAt(0).toUpperCase()}
                            </div>
                            {u.is_online && (
                              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-academic-950 shadow-[0_0_8px_#34d399]" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-white flex items-center space-x-1.5">
                              <span>{u.full_name}</span>
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono">{u.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* ONLINE STATUS BADGE */}
                      <td className="p-4">
                        {u.is_online ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center w-fit shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                            ONLINE NOW
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700 text-[10px] font-mono font-semibold flex items-center w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mr-1.5" />
                            {u.status_text}
                          </span>
                        )}
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-slate-200">{u.role}</p>
                        <p className="text-[10px] text-slate-400">{u.institution}</p>
                      </td>
                      <td className="p-4 font-mono text-slate-400">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-center font-bold text-blue-400">{u.papers_count}</td>
                      <td className="p-4 text-center font-bold text-rose-400">{u.gaps_count}</td>
                      <td className="p-4 text-center font-bold text-indigo-400">{u.chats_count}</td>
                      <td className="p-4 text-center">
                        {u.is_admin ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-mono font-bold">SUPER ADMIN</span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold">SCHOLAR</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        {!u.is_admin && (
                          <button
                            onClick={() => handleDeleteUser(u.id, u.email)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                            title="Delete User Account"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: USER CHATS */}
      {activeTab === 'chats' && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat List */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 px-1">
              Active User Conversations ({chats.length})
            </h3>
            {chats.map((c) => (
              <div
                key={c.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedChat(c);
                }}
                className={`academic-card p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedChat?.id === c.id
                    ? 'border-blue-500 bg-blue-600/20 shadow-lg shadow-blue-500/20'
                    : 'border-white/10 hover:border-white/20 bg-academic-950/80'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300">
                    {c.user_email}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {new Date(c.updated_at).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white truncate mt-1">{c.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1">{c.messages_count} Messages exchanged</p>
              </div>
            ))}
          </div>

          {/* Messages Viewer */}
          <div className="lg:col-span-2">
            {selectedChat ? (
              <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/90 space-y-4 shadow-2xl">
                <div className="border-b border-white/10 pb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">{selectedChat.title}</h3>
                    <p className="text-xs text-blue-400 font-mono mt-0.5">
                      User: {selectedChat.user_name} ({selectedChat.user_email})
                    </p>
                  </div>
                </div>

                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {selectedChat.messages.map((m: any) => (
                    <div
                      key={m.id}
                      className={`p-3.5 rounded-2xl text-xs space-y-1 ${
                        m.role === 'user'
                          ? 'bg-blue-600/20 border border-blue-500/30 text-white ml-8'
                          : 'bg-academic-900 border border-white/10 text-slate-200 mr-8'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                        <span className="uppercase">{m.role}</span>
                        <span>{new Date(m.created_at).toLocaleTimeString()}</span>
                      </div>
                      <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="academic-card p-16 rounded-3xl border border-white/10 bg-academic-950/80 text-center text-slate-400 text-xs">
                Select a user consultation thread from the list to inspect exchanged AI messages.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: SQLITE DATABASE INSPECTOR */}
      {activeTab === 'database' && !loading && dbView && (
        <div className="space-y-6">
          <div className="academic-card p-6 rounded-3xl border border-white/10 bg-academic-950/90 shadow-2xl space-y-5">
            <div className="flex items-center space-x-2 border-b border-white/10 pb-4">
              <Database className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Live SQLite Database Table Vault</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Users Table</p>
                <p className="text-xl font-bold text-white mt-1">{dbView.users.length}</p>
              </div>
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Papers Table</p>
                <p className="text-xl font-bold text-blue-400 mt-1">{dbView.papers.length}</p>
              </div>
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Gaps Table</p>
                <p className="text-xl font-bold text-rose-400 mt-1">{dbView.gaps.length}</p>
              </div>
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Chats Table</p>
                <p className="text-xl font-bold text-indigo-400 mt-1">{dbView.chats.length}</p>
              </div>
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Reports Table</p>
                <p className="text-xl font-bold text-emerald-400 mt-1">{dbView.reports.length}</p>
              </div>
              <div className="p-3 rounded-2xl bg-academic-900 border border-white/10 text-center">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Files Table</p>
                <p className="text-xl font-bold text-amber-400 mt-1">{dbView.files.length}</p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-mono font-bold uppercase text-slate-400">Raw Database Record Stream</h4>
              <div className="bg-[#050914] p-4 rounded-2xl border border-white/10 font-mono text-[11px] text-cyan-300 max-h-96 overflow-y-auto leading-relaxed shadow-inner">
                <pre>{JSON.stringify(dbView, null, 2)}</pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
