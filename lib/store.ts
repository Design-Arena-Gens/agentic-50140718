import { create } from 'zustand';

export interface Mode {
  id: string;
  name: string;
  icon: string;
  description: string;
  systemPrompt: string;
  color: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface AppState {
  currentMode: Mode;
  modes: Mode[];
  messages: Message[];
  isRecording: boolean;
  isProcessing: boolean;
  apiKey: string;

  setCurrentMode: (mode: Mode) => void;
  addMode: (mode: Mode) => void;
  updateMode: (id: string, updates: Partial<Mode>) => void;
  deleteMode: (id: string) => void;
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  setIsRecording: (isRecording: boolean) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  setApiKey: (apiKey: string) => void;
}

const defaultModes: Mode[] = [
  {
    id: 'general',
    name: 'General Assistant',
    icon: '🤖',
    description: 'General purpose AI assistant',
    systemPrompt: 'You are a helpful AI assistant. Provide clear, concise, and accurate responses.',
    color: '#0ea5e9'
  },
  {
    id: 'creative',
    name: 'Creative Writer',
    icon: '✍️',
    description: 'Creative writing and storytelling',
    systemPrompt: 'You are a creative writing assistant. Help with stories, poems, and creative content.',
    color: '#8b5cf6'
  },
  {
    id: 'coder',
    name: 'Code Assistant',
    icon: '💻',
    description: 'Programming and technical help',
    systemPrompt: 'You are a programming expert. Help with code, debugging, and technical solutions.',
    color: '#10b981'
  },
  {
    id: 'teacher',
    name: 'Teacher',
    icon: '📚',
    description: 'Educational explanations',
    systemPrompt: 'You are an educational assistant. Explain concepts clearly and help with learning.',
    color: '#f59e0b'
  },
  {
    id: 'agentic',
    name: 'Agentic Designer',
    icon: '🎨',
    description: 'Self-improving system designer',
    systemPrompt: 'You are an agentic AI that can analyze the current system and suggest improvements, new modes, features, and integrations. Provide detailed JSON specifications for new capabilities.',
    color: '#ec4899'
  }
];

export const useAppStore = create<AppState>((set) => ({
  currentMode: defaultModes[0],
  modes: defaultModes,
  messages: [],
  isRecording: false,
  isProcessing: false,
  apiKey: '',

  setCurrentMode: (mode) => set({ currentMode: mode }),

  addMode: (mode) => set((state) => ({
    modes: [...state.modes, mode]
  })),

  updateMode: (id, updates) => set((state) => ({
    modes: state.modes.map(mode =>
      mode.id === id ? { ...mode, ...updates } : mode
    )
  })),

  deleteMode: (id) => set((state) => ({
    modes: state.modes.filter(mode => mode.id !== id)
  })),

  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),

  clearMessages: () => set({ messages: [] }),

  setIsRecording: (isRecording) => set({ isRecording }),

  setIsProcessing: (isProcessing) => set({ isProcessing }),

  setApiKey: (apiKey) => set({ apiKey })
}));
