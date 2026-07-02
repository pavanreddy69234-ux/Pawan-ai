import React, { useState } from 'react';
import { 
  Sparkles, Plus, Pin, Trash2, Search, Settings, Sun, Moon, 
  ChevronRight, BrainCircuit, Shield, LogOut, Code2, 
  Database, LineChart, SearchCode, Palette, Languages, Menu, X
} from 'lucide-react';
import { ChatSession, UserProfile } from '../types';
import { AI_PROVIDERS, MOCK_USER } from '../data';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: (agentId?: string) => void;
  onDeleteSession: (id: string) => void;
  onTogglePin: (id: string) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  activeTab: 'chat' | 'admin';
  onChangeTab: (tab: 'chat' | 'admin') => void;
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export default function Sidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onTogglePin,
  darkMode,
  onToggleTheme,
  activeTab,
  onChangeTab,
  user,
  onUpdateUser
}: SidebarProps) {
  const [search, setSearch] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [customKey, setCustomKey] = useState(user.apiKeyCustom || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredSessions = sessions.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    (s.messages && s.messages.some(m => m.content.toLowerCase().includes(search.toLowerCase())))
  );

  const pinnedSessions = filteredSessions.filter(s => s.pinned);
  const recentSessions = filteredSessions.filter(s => !s.pinned);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      apiKeyCustom: customKey
    });
    setShowSettings(false);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 flex flex-col bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out
        md:translate-x-0 md:relative md:flex
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 flex items-center justify-center shadow-md">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Pawan AI</h1>
              <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 tracking-wider uppercase font-semibold">Agent Hub</span>
            </div>
          </div>

          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Action Controls */}
        <div className="p-4 flex flex-col gap-2">
          <button
            onClick={() => {
              onNewChat();
              setMobileOpen(false);
            }}
            className="w-full h-11 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-medium text-sm shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/25 hover:opacity-95 transition-all glow-btn"
          >
            <Plus size={16} />
            <span>New Session</span>
          </button>

          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 gap-1 bg-slate-200/60 dark:bg-slate-800/60 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => {
                onChangeTab('chat');
                setMobileOpen(false);
              }}
              className={`py-1.5 rounded-lg text-center transition-all ${activeTab === 'chat' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}
            >
              Workspace
            </button>
            <button
              onClick={() => {
                onChangeTab('admin');
                setMobileOpen(false);
              }}
              className={`py-1.5 rounded-lg text-center transition-all ${activeTab === 'admin' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}
            >
              Admin Stats
            </button>
          </div>
        </div>

        {/* Search History */}
        <div className="px-4 mb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={15} />
            <input
              type="text"
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-4 bg-slate-200/50 dark:bg-slate-800/50 border-0 focus:ring-1 focus:ring-indigo-500 rounded-lg text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all"
            />
          </div>
        </div>

        {/* Conversational Sessions List */}
        <div className="flex-1 overflow-y-auto px-2 space-y-4">
          {/* Pinned Chats */}
          {pinnedSessions.length > 0 && (
            <div>
              <div className="px-3 mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Pinned</div>
              <div className="space-y-0.5">
                {pinnedSessions.map(session => (
                  <SessionItem 
                    key={session.id}
                    session={session}
                    active={session.id === activeSessionId}
                    onSelect={() => {
                      onSelectSession(session.id);
                      setMobileOpen(false);
                    }}
                    onDelete={() => onDeleteSession(session.id)}
                    onTogglePin={() => onTogglePin(session.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Recent Chats */}
          <div>
            <div className="px-3 mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Recent Conversations</div>
            {recentSessions.length === 0 && pinnedSessions.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-400 dark:text-slate-500 italic">No sessions found</div>
            ) : (
              <div className="space-y-0.5">
                {recentSessions.map(session => (
                  <SessionItem 
                    key={session.id}
                    session={session}
                    active={session.id === activeSessionId}
                    onSelect={() => {
                      onSelectSession(session.id);
                      setMobileOpen(false);
                    }}
                    onDelete={() => onDeleteSession(session.id)}
                    onTogglePin={() => onTogglePin(session.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* User Card & Settings */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 object-cover"
              />
              <div className="text-left">
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate w-36">{user.name}</div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-medium bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded">
                    {user.tier}
                  </span>
                  <span className="text-[10px] text-slate-500 truncate w-16">{user.role}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowSettings(true)}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transform scale-100 transition-transform">
            <div className="p-5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">API Settings & Encryption</h3>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-slate-400 hover:text-slate-500"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveSettings} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Custom Provider API Key (Optional)
                </label>
                <input
                  type="password"
                  placeholder="Bearer sk-..."
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all"
                />
                <p className="mt-1.5 text-[10px] text-slate-400 leading-relaxed">
                  Pawan AI manages sandbox pipelines securely. Providing a custom key routes request packages through your account thresholds. All keys are encrypted in client-side storage.
                </p>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

interface SessionItemProps {
  key?: string;
  session: ChatSession;
  active: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
}

function SessionItem({ session, active, onSelect, onDelete, onTogglePin }: SessionItemProps) {
  const getAgentIcon = (id: string) => {
    switch (id) {
      case 'coder': return <Code2 size={13} />;
      case 'db-expert': return <Database size={13} />;
      case 'analyst': return <LineChart size={13} />;
      case 'researcher': return <SearchCode size={13} />;
      case 'artist': return <Palette size={13} />;
      case 'translator': return <Languages size={13} />;
      default: return <BrainCircuit size={13} />;
    }
  };

  return (
    <div 
      className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${
        active 
          ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className={`p-1 rounded-md ${active ? 'bg-indigo-100 dark:bg-indigo-900/50' : 'bg-slate-200/50 dark:bg-slate-800'}`}>
          {getAgentIcon(session.agentId)}
        </span>
        <span className="truncate w-40 text-left">{session.title}</span>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePin();
          }}
          className={`p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 ${session.pinned ? 'text-amber-500' : 'text-slate-400'}`}
          title={session.pinned ? 'Unpin' : 'Pin'}
        >
          <Pin size={12} className={session.pinned ? 'fill-amber-500' : ''} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="p-1 rounded hover:bg-red-500/15 hover:text-red-500 text-slate-400 transition-colors"
          title="Delete session"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}
