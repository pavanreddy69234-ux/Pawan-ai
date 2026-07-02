import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Server, Users, Award, TrendingUp, AlertTriangle, 
  Terminal, RefreshCw, Layers, DollarSign, Database, PlayCircle
} from 'lucide-react';
import { AdminAnalytics } from '../types';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

interface AdminPanelProps {
  analytics: AdminAnalytics | null;
  onRefresh: () => void;
  onFlushLogs: () => void;
}

const COLORS = ['#8b5cf6', '#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];

export default function AdminPanel({ analytics, onRefresh, onFlushLogs }: AdminPanelProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  if (!analytics) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
          <RefreshCw className="animate-spin text-purple-600 mb-2 mx-auto" size={24} />
          <p className="text-xs text-slate-500">Retrieving security parameters...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 space-y-6 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Server className="text-purple-600" size={20} />
            <span>Pawan AI Orchestration Control Center</span>
          </h2>
          <p className="text-xs text-slate-500">Live API performance metrics, system logs, and models telemetry</p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="p-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 flex items-center gap-1.5 text-xs font-semibold shadow-xs disabled:opacity-50 transition-all"
        >
          <RefreshCw size={13} className={isRefreshing ? 'animate-spin' : ''} />
          <span>Sync Handshake</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Sandboxes</span>
            <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400"><Users size={14} /></span>
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">{analytics.totalUsers}</div>
          <p className="text-[10px] text-slate-400 mt-1">Single Admin Session active</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Conversations</span>
            <span className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"><Layers size={14} /></span>
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">{analytics.totalChats}</div>
          <p className="text-[10px] text-slate-400 mt-1">Multi-agent history stored</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Aggregated Tokens</span>
            <span className="p-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400"><TrendingUp size={14} /></span>
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">{(analytics.totalTokensUsed / 1000).toFixed(1)}k</div>
          <p className="text-[10px] text-slate-400 mt-1">Prompt + response tokens</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Billing Handshake</span>
            <span className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400"><DollarSign size={14} /></span>
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">Unlimited</div>
          <p className="text-[10px] text-slate-400 mt-1">Enterprise Service Tier</p>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Model Token Allocation Pie Chart */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1">Model Distribution Share</h3>
            <p className="text-[10px] text-slate-400">Total volume allocated across multiple providers</p>
          </div>
          <div className="h-48 w-full my-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.modelDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {analytics.modelDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '6px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 justify-center">
            {analytics.modelDistribution.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-[9px] font-mono text-slate-500 truncate w-20 text-left">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Latency Metrics Area Chart */}
        <div className="lg:col-span-2 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1">API Handshake Latency</h3>
            <p className="text-[10px] text-slate-400">Round-trip response time metrics in milliseconds (ms)</p>
          </div>
          <div className="h-56 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.latencyTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '6px' }} />
                <Line type="monotone" dataKey="latency" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Latency (ms)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Audit System Logs Console */}
      <div className="p-5 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-lg flex flex-col h-96">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <Terminal size={15} className="text-purple-400" />
            <span className="text-xs font-bold font-mono uppercase tracking-wider">System Handshake Logs</span>
          </div>
          <button 
            onClick={onFlushLogs}
            className="text-[10px] font-mono font-bold text-slate-400 hover:text-red-400 transition-colors"
          >
            Flush Console
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[10px] leading-relaxed scrollbar-thin scrollbar-thumb-slate-800 pr-2">
          {analytics.logs.map((log) => (
            <div key={log.id} className="flex gap-2 text-left py-0.5 hover:bg-slate-800/30 px-1.5 rounded transition-colors">
              <span className="text-slate-500 select-none">[{log.timestamp.split('T')[1].substring(0, 8)}]</span>
              <span className={`font-bold select-none ${
                log.level === 'error' ? 'text-red-400' :
                log.level === 'warn' ? 'text-amber-400' : 'text-purple-400'
              }`}>
                [{log.level.toUpperCase()}]
              </span>
              <span className="text-blue-300 font-bold select-none">[{log.module}]</span>
              <span className="text-slate-300 flex-1 break-all">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
