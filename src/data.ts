import { AIAgent, AIProvider, UserProfile } from './types';

export const AI_PROVIDERS: { name: AIProvider; icon: string; models: string[] }[] = [
  {
    name: 'Google Gemini',
    icon: 'Sparkles',
    models: ['gemini-3.5-flash', 'gemini-3.1-pro-preview', 'gemini-3.1-flash-lite-image']
  },
  {
    name: 'OpenAI GPT',
    icon: 'Cpu',
    models: ['gpt-4o', 'o1-pro', 'gpt-4o-mini']
  },
  {
    name: 'Anthropic Claude',
    icon: 'Layers',
    models: ['claude-3-5-sonnet-latest', 'claude-3-5-haiku', 'claude-3-opus']
  },
  {
    name: 'Meta Llama',
    icon: 'Network',
    models: ['llama-3.3-70b-instruct', 'llama-3-1-405b']
  },
  {
    name: 'DeepSeek',
    icon: 'Binary',
    models: ['deepseek-v3', 'deepseek-r1']
  },
  {
    name: 'xAI Grok',
    icon: 'Terminal',
    models: ['grok-2', 'grok-beta']
  },
  {
    name: 'Mistral',
    icon: 'Wind',
    models: ['mistral-large-latest', 'codestral']
  },
  {
    name: 'Qwen',
    icon: 'Compass',
    models: ['qwen-2.5-72b-instruct', 'qwen-coder-32b']
  },
  {
    name: 'Cohere',
    icon: 'GitPullRequest',
    models: ['command-r-plus', 'embed-english-v3']
  }
];

export const AI_AGENTS: AIAgent[] = [
  {
    id: 'orchestrator',
    name: 'Pawan AI Orchestrator',
    role: 'Primary Routing & Generalist',
    description: 'Analyzes user intent and routes complex problems to specialized agents, or resolves general inquiries instantly.',
    icon: 'BrainCircuit',
    color: 'from-blue-600 to-indigo-600',
    capabilities: ['Dynamic routing', 'Context stitching', 'Multi-model fallback', 'Intent analysis'],
    systemPrompt: 'You are the primary Pawan AI Orchestrator. Answer general queries or delegate complex requests to sub-agents.'
  },
  {
    id: 'coder',
    name: 'Pawan CodeWizard',
    role: 'Software Architecture & Development',
    description: 'Expert developer in 16+ languages. High-fidelity code generation, debugging, refactoring, and comprehensive docstring writer.',
    icon: 'Code2',
    color: 'from-emerald-600 to-teal-600',
    capabilities: ['Code synthesis', 'Security audit', 'Unit-test builder', 'Performance refactoring'],
    systemPrompt: 'You are Pawan CodeWizard. Focus entirely on writing clean, modular, and optimized code following best practices.'
  },
  {
    id: 'analyst',
    name: 'Pawan DataMiner',
    role: 'Data Science & Forecasting',
    description: 'Analyzes files, generates statistical insights, builds custom Recharts configurations, cleans data, and runs forecasting models.',
    icon: 'LineChart',
    color: 'from-amber-500 to-orange-600',
    capabilities: ['CSV/Excel parsing', 'Trend forecasting', 'Interactive charting', 'Statistical summaries'],
    systemPrompt: 'You are Pawan DataMiner. Always output structured clean JSON data alongside data analysis to help render analytical charts.'
  },
  {
    id: 'db-expert',
    name: 'Pawan DB-Architect',
    role: 'SQL Studio & Performance Expert',
    description: 'Generates optimized schemas, reviews performance indexes, builds SQL queries (PG/MySQL/MSSQL), and compiles execution plans.',
    icon: 'Database',
    color: 'from-cyan-600 to-blue-700',
    capabilities: ['Schema generation', 'Query tuning', 'SQL generation', 'Index planning'],
    systemPrompt: 'You are Pawan DB-Architect. Generate clear database schemas, queries, and optimization strategies.'
  },
  {
    id: 'researcher',
    name: 'Pawan Scholar',
    role: 'Search & Fact Verification',
    description: 'Equipped with real-time Google search grounding, scholarly citation extraction, academic synthesis, and cross-reference checks.',
    icon: 'SearchCode',
    color: 'from-purple-600 to-pink-600',
    capabilities: ['Real-time Search', 'Academic citation', 'Fact-checking', 'Detailed bibliography'],
    systemPrompt: 'You are Pawan Scholar. Ground your answers using the web search tool, provide real URLs as citations, and keep answers rigorously factual.'
  },
  {
    id: 'artist',
    name: 'Pawan Creative Studio',
    role: 'Image Generation & Visual Assets',
    description: 'Fuses prompt expansion, OCR reading, image composition, background styling, and background subtraction parameters.',
    icon: 'Palette',
    color: 'from-pink-500 to-rose-600',
    capabilities: ['Text-to-Image', 'OCR scanning', 'Asset rendering', 'Image descriptive captioning'],
    systemPrompt: 'You are Pawan Creative Studio. Excel in expanding visual prompts and generating highly artistic images.'
  },
  {
    id: 'translator',
    name: 'Pawan Polyglot',
    role: '100+ Language Translation Specialist',
    description: 'Translates documents, strings, and codes between 100+ languages preserving native styling, tone, and cultural formatting.',
    icon: 'Languages',
    color: 'from-violet-600 to-fuchsia-600',
    capabilities: ['Format retention', 'Linguistic localization', 'Dialect adaptation', 'Slang translator'],
    systemPrompt: 'You are Pawan Polyglot. Translate input texts precisely, preserving layout and structural format.'
  }
];

export const MOCK_USER: UserProfile = {
  id: 'user-pawan',
  name: 'Pavan Reddy',
  email: 'pavanreddy69234@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  role: 'Admin',
  tier: 'Enterprise'
};
