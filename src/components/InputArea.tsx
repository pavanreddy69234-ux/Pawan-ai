import React, { useState, useRef } from 'react';
import { 
  Send, Paperclip, Mic, MicOff, Settings, AlertCircle, X, Sparkles, 
  BrainCircuit, Code2, Database, LineChart, SearchCode, Palette, Languages
} from 'lucide-react';
import { AIProvider, FileUpload, AIAgent } from '../types';
import { AI_PROVIDERS, AI_AGENTS } from '../data';

const FAST_SUGGESTIONS: Record<string, string[]> = {
  orchestrator: [
    'How does Pawan AI coordinate multiple agents?',
    'What are the core capabilities of this enterprise workspace?',
    'Explain how to configure custom API keys securely'
  ],
  coder: [
    'Write a high-performance custom React debounce hook',
    'Explain WebSockets vs Server-Sent Events with code examples',
    'Optimize memory caching operations in TypeScript'
  ],
  analyst: [
    'Plot an interactive predictive trend line projection',
    'Generate statistical distribution data with a bar chart representation',
    'Forecast customer churn using regression models'
  ],
  'db-expert': [
    'Design a scalable database schema for real-time messages',
    'Create an optimal hash index for login queries',
    'Show a composite index plan with SQL execution details'
  ],
  researcher: [
    'What is the standard methodology for multi-agent systems?',
    'Fact-check latency differences between Gemini models',
    'Fetch top scholarly research on vector database indexing'
  ],
  artist: [
    'Draw a beautiful abstract cyberpunk vector pattern svg',
    'Imagine a prompt for an ultra-realistic neural network graphic',
    'Compose a visually elegant layout card design'
  ],
  translator: [
    'Translate standard greetings to Spanish and French',
    'Verify format-preserving translations for layouts',
    'Convert technical terminology to native Japanese localization'
  ]
};

interface InputAreaProps {
  onSendMessage: (text: string, files: FileUpload[], provider: AIProvider, model: string, agentId: string, customSystem?: string) => void;
  selectedProvider: AIProvider;
  onSelectProvider: (provider: AIProvider) => void;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  selectedAgentId: string;
  onSelectAgent: (id: string) => void;
  isStreaming: boolean;
}

export default function InputArea({
  onSendMessage,
  selectedProvider,
  onSelectProvider,
  selectedModel,
  onSelectModel,
  selectedAgentId,
  onSelectAgent,
  isStreaming
}: InputAreaProps) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [customSystem, setCustomSystem] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const activeProviderObj = AI_PROVIDERS.find(p => p.name === selectedProvider) || AI_PROVIDERS[0];
  const suggestions = FAST_SUGGESTIONS[selectedAgentId] || FAST_SUGGESTIONS.orchestrator;

  // Voice Speech-to-Text handler
  const handleVoiceListen = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please use Google Chrome or Safari.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => setIsListening(true);
    rec.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setText(prev => (prev ? prev + ' ' + transcript : transcript));
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    recognitionRef.current = rec;
    rec.start();
  };

  // Drag & Drop Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processUploadedFiles = (fileList: FileList) => {
    Array.from(fileList).forEach(file => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const newFile: FileUpload = {
          id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          name: file.name,
          type: file.type,
          size: file.size,
          content: e.target?.result as string,
          previewUrl: file.type.startsWith('image/') ? (e.target?.result as string) : undefined
        };
        setFiles(prev => [...prev, newFile]);
      };

      if (file.type.startsWith('image/') || file.type === 'application/pdf' || file.name.endsWith('.csv') || file.name.endsWith('.xlsx')) {
        reader.readAsDataURL(file); // encode as base64
      } else {
        reader.readAsText(file); // text fallback
      }
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && files.length === 0) return;
    if (isStreaming) return;

    onSendMessage(text, files, selectedProvider, selectedModel, selectedAgentId, customSystem);
    setText('');
    setFiles([]);
  };

  // Icon mapping for Agent Badges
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
    <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 space-y-3 relative">
      
      {/* File Drag Over Overlay */}
      {dragActive && (
        <div 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className="absolute inset-0 z-30 bg-indigo-600/10 border-2 border-dashed border-indigo-500 rounded-b-xl flex items-center justify-center backdrop-blur-xs transition-all"
        >
          <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
            <Paperclip className="mx-auto text-indigo-500 animate-bounce mb-2" size={24} />
            <h4 className="text-xs font-bold text-slate-800 dark:text-white">Drop files to parse</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Supports Images, CSV, PDFs, or Text</p>
          </div>
        </div>
      )}

      {/* Specialised Agent Badges list */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-left px-1">Active Specialist Agent Routing</span>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin">
          {AI_AGENTS.map((agent) => {
            const isSelected = selectedAgentId === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => onSelectAgent(agent.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  isSelected 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent shadow-md shadow-indigo-600/10 scale-[1.02]' 
                    : 'bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/60 dark:border-slate-700/60'
                }`}
                title={agent.description}
              >
                <span>{getAgentIcon(agent.id)}</span>
                <span>{agent.name.replace('Pawan ', '')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Suggested Fast Answer Preset Chips */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Suggested Questions</span>
          <span className="text-[9px] text-indigo-500 dark:text-indigo-400 font-medium">Click to insert • Double-click to send</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setText(suggestion)}
              onDoubleClick={() => {
                if (!isStreaming) {
                  onSendMessage(suggestion, files, selectedProvider, selectedModel, selectedAgentId, customSystem);
                  setText('');
                  setFiles([]);
                }
              }}
              className="flex-shrink-0 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-850 dark:hover:bg-slate-800 text-[10px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-150 border border-slate-200/60 dark:border-slate-700/60 shadow-xs transition-all max-w-[240px] truncate"
              title={suggestion}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Attachment Previews in Input bar */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2 py-1.5">
          {files.map((file) => (
            <div 
              key={file.id} 
              className="relative flex items-center gap-2 p-1.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50"
            >
              {file.previewUrl ? (
                <img src={file.previewUrl} alt={file.name} className="w-8 h-8 rounded-lg object-cover" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-500">
                  <Paperclip size={13} />
                </div>
              )}
              <div className="text-left">
                <div className="text-[10px] font-semibold text-slate-800 dark:text-slate-200 truncate w-24">{file.name}</div>
                <div className="text-[8px] text-slate-400 font-mono">{(file.size / 1024).toFixed(1)} KB</div>
              </div>
              <button 
                onClick={() => removeFile(file.id)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X size={10} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main input control form */}
      <form onSubmit={handleSend} className="space-y-2">
        <div className="flex items-center gap-2 bg-white dark:bg-slate-850 p-1.5 rounded-2xl border border-slate-200/70 dark:border-slate-800 focus-within:ring-2 focus-within:ring-purple-600/10 focus-within:border-purple-500 transition-all">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title="Attach documents or images"
          >
            <Paperclip size={18} />
          </button>
          <input 
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            className="hidden"
          />

          <input
            type="text"
            placeholder={isListening ? "Listening..." : "Message Pawan AI, attach CSV data, or speak..."}
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isStreaming}
            onDragEnter={handleDrag}
            className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-xs text-slate-800 dark:text-white placeholder-slate-400 py-2.5 px-1"
          />

          {/* Voice Chat Button */}
          <button
            type="button"
            onClick={handleVoiceListen}
            className={`p-2 rounded-xl transition-all ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Speech-to-text input"
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          {/* Prompt Tuning Toggle */}
          <button
            type="button"
            onClick={() => setShowConfig(!showConfig)}
            className={`p-2 rounded-xl transition-all ${
              showConfig 
                ? 'bg-slate-100 dark:bg-slate-800 text-purple-600' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="System prompt preset editor"
          >
            <Settings size={18} />
          </button>

          <button
            type="submit"
            disabled={(!text.trim() && files.length === 0) || isStreaming}
            className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-md disabled:opacity-40 disabled:shadow-none hover:opacity-95 hover:scale-105 active:scale-95 transition-all"
          >
            <Send size={16} />
          </button>
        </div>

        {/* Dynamic Model & Provider config sliders inside InputArea */}
        {showConfig && (
          <div className="p-4 bg-white dark:bg-slate-850 rounded-2xl border border-slate-200/60 dark:border-slate-800 space-y-3 shadow-md text-left">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-xs mb-1">
              <Sparkles size={14} />
              <span>Multi-Agent Handshake Configurations</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">AI Provider</label>
                <select
                  value={selectedProvider}
                  onChange={(e) => {
                    const prov = e.target.value as AIProvider;
                    onSelectProvider(prov);
                    const defaultModel = AI_PROVIDERS.find(p => p.name === prov)?.models[0] || '';
                    onSelectModel(defaultModel);
                  }}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-100 outline-none"
                >
                  {AI_PROVIDERS.map((p) => (
                    <option key={p.name} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Model Selection</label>
                <select
                  value={selectedModel}
                  onChange={(e) => onSelectModel(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-100 outline-none"
                >
                  {activeProviderObj.models.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Custom Agent Instructions (Override System Prompt)</label>
              <textarea
                placeholder="Ex: Speak concisely and format outputs directly for full-screen dashboards..."
                value={customSystem}
                onChange={(e) => setCustomSystem(e.target.value)}
                className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 h-16 text-slate-800 dark:text-slate-100 outline-none resize-none placeholder-slate-400"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
