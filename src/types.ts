export interface FileUpload {
  id: string;
  name: string;
  type: string;
  size: number;
  content?: string; // base64 or text content
  previewUrl?: string;
}

export interface Citation {
  title: string;
  uri: string;
  snippet?: string;
}

export interface CodeBlock {
  language: string;
  code: string;
  explanation?: string;
  optimized?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  agentId?: string; // which sub-agent responded
  files?: FileUpload[];
  codeBlock?: CodeBlock;
  chartData?: any[]; // for data analytics charts
  chartConfig?: {
    type: 'bar' | 'line' | 'pie' | 'area';
    xAxis: string;
    yAxis: string;
    title: string;
  };
  citations?: Citation[];
  audioUrl?: string;
  imageUrl?: string;
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  pinned: boolean;
  systemPrompt?: string;
  messages: Message[];
  createdAt: string;
  summary?: string;
  provider: AIProvider;
  model: string;
  agentId: string; // current default agent
}

export type AIProvider = 
  | 'Google Gemini' 
  | 'OpenAI GPT' 
  | 'Anthropic Claude' 
  | 'Meta Llama' 
  | 'Mistral' 
  | 'xAI Grok' 
  | 'DeepSeek' 
  | 'Qwen' 
  | 'Cohere';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Admin' | 'Developer' | 'User';
  tier: 'Free' | 'Pro' | 'Enterprise';
  apiKeyCustom?: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  color: string;
  systemPrompt: string;
  capabilities: string[];
}

export interface AdminLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  module: string;
}

export interface AdminAnalytics {
  totalUsers: number;
  totalTokensUsed: number;
  totalChats: number;
  activeAgents: number;
  modelDistribution: { name: string; value: number }[];
  latencyTrend: { time: string; latency: number }[];
  errorRate: number;
  logs: AdminLog[];
}
