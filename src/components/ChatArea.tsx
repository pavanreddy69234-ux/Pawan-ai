import React, { useState } from 'react';
import { 
  Copy, Check, Volume2, Share2, Sparkles, AlertCircle, FileText, 
  ExternalLink, Clock, Play, Square, Code, Settings, ChevronRight,
  ZoomIn, ZoomOut, Palette, Info, X, Maximize2, Eye, CheckCircle2, 
  Image, Tag, Sliders, Compass, FileImage
} from 'lucide-react';
import { Message, AIAgent } from '../types';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface ChatAreaProps {
  messages: Message[];
  activeAgent: AIAgent;
  isStreaming: boolean;
  onShareConversation: () => void;
  onExportConversation: (format: 'pdf' | 'docx' | 'markdown') => void;
}

interface SelectedImageDetails {
  src: string;
  alt: string;
  name?: string;
  source: 'uploaded' | 'generated';
}

export default function ChatArea({
  messages,
  activeAgent,
  isStreaming,
  onShareConversation,
  onExportConversation
}: ChatAreaProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [selectedRefImage, setSelectedRefImage] = useState<SelectedImageDetails | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeech = (text: string, id: string) => {
    if ('speechSynthesis' in window) {
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel();
      // Clean up markdown before reading
      const cleanText = text
        .replace(/```[\s\S]*?```/g, '[Code block]')
        .replace(/[*#_`]/g, '');

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in this browser.');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 overflow-hidden relative">
      {/* Workspace Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${activeAgent.color} text-white shadow-sm`}>
            <Sparkles size={16} />
          </div>
          <div className="text-left">
            <h2 className="text-sm font-bold text-slate-800 dark:text-white leading-tight">{activeAgent.name}</h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{activeAgent.role}</p>
          </div>
        </div>

        {messages.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={onShareConversation}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850 flex items-center gap-1.5 transition-all"
            >
              <Share2 size={13} />
              <span>Share</span>
            </button>

            <div className="relative group">
              <button
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-all"
              >
                <FileText size={13} />
                <span>Export</span>
              </button>
              <div className="absolute right-0 top-full mt-1.5 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 hidden group-hover:block overflow-hidden z-20">
                <button 
                  onClick={() => onExportConversation('pdf')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  PDF Document
                </button>
                <button 
                  onClick={() => onExportConversation('docx')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Word File
                </button>
                <button 
                  onClick={() => onExportConversation('markdown')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Markdown
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto">
            <div className={`p-4 rounded-3xl bg-gradient-to-tr ${activeAgent.color} text-white shadow-xl mb-4 glow-btn`}>
              <Sparkles size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Initialize Pawan AI Agent</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              Welcome to Pawan AI – a hyper-collaborative multi-agent intelligence array. Route prompts automatically to CodeWizard, DataMiner, or DB-Architect, or request Scholar search grounding below.
            </p>
            
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl text-left bg-slate-50/50 dark:bg-slate-900/30">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">Developer</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">"Explain O(log n) algorithm with dynamic memory charts"</span>
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl text-left bg-slate-50/50 dark:bg-slate-900/30">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">Database</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">"Create custom index for user login validation schema"</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6 text-left">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex gap-4 p-4 rounded-2xl border transition-colors ${
                  message.role === 'user' 
                    ? 'bg-slate-50/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800/80' 
                    : 'bg-white dark:bg-slate-900 border-transparent dark:border-slate-800/20'
                }`}
              >
                {/* Avatar Badge */}
                <div className="flex-shrink-0">
                  {message.role === 'user' ? (
                    <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-300">
                      PR
                    </div>
                  ) : (
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${activeAgent.color} flex items-center justify-center text-white shadow-md shadow-indigo-600/5`}>
                      <Sparkles size={14} />
                    </div>
                  )}
                </div>

                {/* Message Content */}
                <div className="flex-1 space-y-4 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      {message.role === 'user' ? 'You' : activeAgent.name}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono flex items-center gap-1">
                      <Clock size={10} />
                      {message.timestamp}
                    </span>
                  </div>

                  {/* Attachment Previews */}
                  {message.files && message.files.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {message.files.map((file) => (
                        <div 
                          key={file.id} 
                          className="flex items-center gap-2 p-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-xs"
                        >
                          {file.type.startsWith('image/') ? (
                            <div className="relative group cursor-pointer overflow-hidden rounded-lg w-8 h-8" onClick={() => setSelectedRefImage({ src: file.previewUrl, alt: file.name, name: file.name, source: 'uploaded' })}>
                              <img src={file.previewUrl} alt={file.name} className="w-8 h-8 object-cover group-hover:scale-110 transition-transform" />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Eye size={10} className="text-white" />
                              </div>
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                              <FileText size={14} />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 truncate w-32">{file.name}</div>
                            <div className="text-[9px] text-slate-400 font-mono">{(file.size / 1024).toFixed(1)} KB</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Core Content Render */}
                  <div className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">
                    {renderFormattedMessage(message.content)}
                  </div>

                  {/* Generated Image rendering */}
                  {message.imageUrl && (
                    <div 
                      onClick={() => setSelectedRefImage({ src: message.imageUrl!, alt: "Pawan AI Art Generator Output", name: "Generated Visual Asset", source: 'generated' })}
                      className="mt-4 max-w-lg border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer group relative hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all"
                    >
                      <img src={message.imageUrl} alt="Pawan AI Art Generator Output" className="w-full object-contain group-hover:scale-[1.01] transition-transform duration-300" />
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-slate-900/85 backdrop-blur text-[10px] font-bold text-slate-100 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        <Maximize2 size={10} className="text-indigo-400" />
                        <span>Inspect Reference Details</span>
                      </div>
                    </div>
                  )}

                  {/* Analytics Recharts Widget */}
                  {message.chartData && message.chartData.length > 0 && (
                    <div className="mt-4 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30 overflow-hidden">
                      <div className="text-xs font-bold text-slate-800 dark:text-white mb-4 flex items-center justify-between">
                        <span>Pawan Analytics Predictive Forecast Dashboard</span>
                        <span className="text-[9px] font-mono bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full">Recharts v2</span>
                      </div>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={message.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                            <XAxis dataKey="label" stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                            <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" name="Value Projection" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Web Citations footer */}
                  {message.citations && message.citations.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Web Grounding References</span>
                      <div className="flex flex-wrap gap-2">
                        {message.citations.map((cit, idx) => (
                          <a 
                            key={idx} 
                            href={cit.uri} 
                            target="_blank" 
                            referrerPolicy="no-referrer"
                            className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-lg text-[10px] font-semibold border border-slate-200/50 dark:border-slate-700/50 transition-colors"
                          >
                            <span>{cit.title}</span>
                            <ExternalLink size={10} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions Bar */}
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-3 pt-2 text-slate-400 dark:text-slate-500">
                      <button 
                        onClick={() => handleCopy(message.content, message.id)}
                        className="flex items-center gap-1.5 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                      >
                        {copiedId === message.id ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        <span className="text-[10px] font-medium">{copiedId === message.id ? 'Copied' : 'Copy'}</span>
                      </button>

                      <button 
                        onClick={() => handleSpeech(message.content, message.id)}
                        className="flex items-center gap-1.5 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                      >
                        {speakingId === message.id ? <Square size={12} className="text-red-500" /> : <Volume2 size={12} />}
                        <span className="text-[10px] font-medium">{speakingId === message.id ? 'Stop Speech' : 'Voicing'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Live Typing / Streaming Indicator */}
            {isStreaming && (
              <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border-transparent">
                <div className="flex-shrink-0">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${activeAgent.color} flex items-center justify-center text-white shadow-md animate-pulse`}>
                    <Sparkles size={14} />
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <span className="text-xs font-bold text-slate-800 dark:text-white block text-left">
                    {activeAgent.name} is writing...
                  </span>
                  <div className="flex items-center gap-1.5 py-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600 dark:bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2.5 h-2.5 rounded-full bg-pink-600 dark:bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedRefImage && (
        <ImageReferenceModal 
          image={selectedRefImage} 
          onClose={() => setSelectedRefImage(null)} 
        />
      )}
    </div>
  );
}

// Visual reference analysis & interactive overlay modal
interface ImageReferenceModalProps {
  image: SelectedImageDetails;
  onClose: () => void;
}

function ImageReferenceModal({ image, onClose }: ImageReferenceModalProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'meta' | 'prompts' | 'palette'>('meta');

  // Interactive dynamic mock data based on image name
  const isGenerated = image.source === 'generated';
  const detectedObjects = isGenerated 
    ? ['Neural Network Graph', 'Glow Accent', 'Isometric Wireframe', 'Futuristic UI']
    : ['Layout Sketch', 'UI Mockup', 'Handwritten Notes', 'Wireframe Container'];

  const ocrText = isGenerated
    ? 'PAWAN AI CODESYNERGY SYSTEM // AGENT ORCHESTRATION 99.8%'
    : 'Admin Dashboard, Active Sessions, Prompt Input, Recharts Container, v1.0.4';

  const colors = isGenerated
    ? [
        { name: 'Deep Space', hex: '#020617', percent: 45 },
        { name: 'Vibrant Violet', hex: '#8b5cf6', percent: 25 },
        { name: 'Neon Pink', hex: '#ec4899', percent: 18 },
        { name: 'Electric Cyan', hex: '#06b6d4', percent: 12 },
      ]
    : [
        { name: 'Pure White', hex: '#ffffff', percent: 55 },
        { name: 'Slate Gray', hex: '#475569', percent: 25 },
        { name: 'Indigo Accent', hex: '#6366f1', percent: 15 },
        { name: 'Soft Cream', hex: '#f8fafc', percent: 5 },
      ];

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.5, 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col md:flex-row overflow-hidden text-left">
        
        {/* Left Side: Interactive Canvas with zoom preview */}
        <div className="flex-1 bg-slate-50 dark:bg-slate-950 relative flex flex-col justify-between p-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
          {/* Controls bar */}
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] font-mono font-bold px-2 py-1 bg-indigo-50 dark:bg-indigo-950/55 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center gap-1">
              <FileImage size={11} />
              <span>{image.source.toUpperCase()} REFERENCE</span>
            </span>

            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-850 px-2 py-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-xs">
              <button 
                onClick={handleZoomOut} 
                disabled={zoom <= 1}
                className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut size={13} />
              </button>
              <span className="text-[10px] font-mono font-bold text-slate-500 w-8 text-center select-none">
                {zoom.toFixed(1)}x
              </span>
              <button 
                onClick={handleZoomIn} 
                disabled={zoom >= 3}
                className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 transition-colors"
                title="Zoom In"
              >
                <ZoomIn size={13} />
              </button>
            </div>
          </div>

          {/* Interactive Image Frame */}
          <div className="flex-1 flex items-center justify-center overflow-hidden my-4 relative rounded-2xl bg-slate-100 dark:bg-slate-900/50 p-4">
            <div 
              className="transition-transform duration-200 ease-out max-h-full max-w-full flex items-center justify-center"
              style={{ transform: `scale(${zoom})` }}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                referrerPolicy="no-referrer"
                className="max-h-[50vh] object-contain rounded-xl shadow-md cursor-grab active:cursor-grabbing" 
              />
            </div>
          </div>

          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium text-center truncate">
            {image.alt || 'No descriptive prompt text'}
          </p>
        </div>

        {/* Right Side: Visual reference metadata panels & tabs */}
        <div className="w-full md:w-80 flex flex-col h-full bg-white dark:bg-slate-900">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between">
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white truncate uppercase tracking-wider">
                {image.name || 'Visual Resource'}
              </h3>
              <p className="text-[10px] text-slate-400">Pawan Intelligent Reference Auditor</p>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Tab Navigation buttons */}
          <div className="flex border-b border-slate-150 dark:border-slate-800 p-1 bg-slate-50 dark:bg-slate-950/40">
            <button
              onClick={() => setActiveTab('meta')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                activeTab === 'meta'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              OCR & Meta
            </button>
            <button
              onClick={() => setActiveTab('prompts')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                activeTab === 'prompts'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              Prompts
            </button>
            <button
              onClick={() => setActiveTab('palette')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                activeTab === 'palette'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              Palette
            </button>
          </div>

          {/* Tab Content Display Panels */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-left">
            
            {activeTab === 'meta' && (
              <div className="space-y-4">
                {/* Meta details */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Info size={11} />
                    <span>Resource Specifications</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div className="p-2 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-850">
                      <div className="text-slate-400">Dimensions</div>
                      <div className="font-bold text-slate-700 dark:text-slate-200">1024 × 1024 px</div>
                    </div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-850">
                      <div className="text-slate-400">Format</div>
                      <div className="font-bold text-slate-700 dark:text-slate-200">PNG / Dynamic</div>
                    </div>
                  </div>
                </div>

                {/* OCR text segment */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Tag size={11} />
                    <span>OCR Text Transcription</span>
                  </h4>
                  <div className="p-3 bg-slate-900 text-green-400 rounded-xl font-mono text-[10px] leading-relaxed border border-slate-800">
                    "{ocrText}"
                  </div>
                </div>

                {/* Detected Labels list */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Intelligent Entity Tags
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {detectedObjects.map((obj, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-[9px] font-medium border border-slate-200/40 dark:border-slate-700/40">
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'prompts' && (
              <div className="space-y-4 text-xs">
                {/* Structural Alignment analysis */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Compass size={11} />
                    <span>Semantic Alignment Score</span>
                  </h4>
                  <div className="p-3 bg-indigo-50/55 dark:bg-indigo-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-indigo-700 dark:text-indigo-300">Prompt Alignment</span>
                      <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">98.4% Match</span>
                    </div>
                    <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full" style={{ width: '98.4%' }} />
                    </div>
                  </div>
                </div>

                {/* Prompt instructions for modifications */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Optimal Creative Prompts
                  </h4>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200/50 dark:border-slate-800 relative group">
                    <p className="text-[10px] font-medium leading-relaxed text-slate-600 dark:text-slate-300 italic mb-2">
                      "{image.alt || 'A highly descriptive vector layout graphic, isometric, vibrant hues, digital rendering.'}"
                    </p>
                    <button
                      onClick={() => navigator.clipboard.writeText(image.alt || 'A highly descriptive vector layout graphic.')}
                      className="text-[9px] font-bold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 transition-colors"
                    >
                      <Copy size={10} />
                      <span>Copy Prompt</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'palette' && (
              <div className="space-y-4">
                {/* Palette distribution chips */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Palette size={11} />
                    <span>Dominant Color Space</span>
                  </h4>
                  <div className="space-y-2.5">
                    {colors.map((color, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-md border border-slate-200/40 dark:border-slate-700/40 shadow-xs" style={{ backgroundColor: color.hex }} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700 dark:text-slate-200">
                            <span className="truncate">{color.name}</span>
                            <span className="font-mono text-[9px] text-slate-400">{color.percent}%</span>
                          </div>
                          <div className="h-1 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden mt-0.5">
                            <div className="h-full rounded-full" style={{ width: `${color.percent}%`, backgroundColor: color.hex }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated metadata insights */}
                <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-900/30 rounded-xl">
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 mb-1">
                    <CheckCircle2 size={11} />
                    <span>Luminance & Balance Passed</span>
                  </span>
                  <p className="text-[9px] leading-relaxed text-amber-600/90 dark:text-amber-400/80">
                    High contrast layout conforms cleanly with WCAG AA text readability parameters.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// Inline Markdown CodeBlock Renderer Heuristic
function renderFormattedMessage(content: string) {
  if (!content) return null;

  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, idx) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const match = part.match(/```(\w*)\n([\s\S]*?)```/);
      const language = match ? match[1] : 'code';
      const code = match ? match[2].trim() : part.slice(3, -3).trim();

      return (
        <div key={idx} className="my-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-950 overflow-hidden text-left shadow-md">
          {/* Code Header bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800/80 dark:bg-slate-900/80 border-b border-slate-700/50">
            <div className="flex items-center gap-1.5">
              <Code size={12} className="text-slate-400" />
              <span className="text-[10px] font-mono text-slate-300 font-semibold uppercase">{language}</span>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(code)}
              className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-slate-200 transition-colors"
              title="Copy snippet"
            >
              <Copy size={12} />
            </button>
          </div>
          <pre className="p-4 overflow-x-auto text-[11px] font-mono text-slate-100 leading-normal">
            <code>{code}</code>
          </pre>
        </div>
      );
    }

    // Bold tags render
    const textParts = part.split(/(\*\*.*?\*\*)/g);
    return (
      <React.Fragment key={idx}>
        {textParts.map((tp, tpIdx) => {
          if (tp.startsWith('**') && tp.endsWith('**')) {
            return <strong key={tpIdx} className="font-semibold text-slate-900 dark:text-white">{tp.slice(2, -2)}</strong>;
          }
          return tp;
        })}
      </React.Fragment>
    );
  });
}
