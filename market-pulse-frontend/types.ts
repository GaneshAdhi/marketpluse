export type View = 'dashboard' | 'trading' | 'crm' | 'tasks' | 'ai' | 'settings';

export interface PriceData {
  time: number;
  price: number;
}

export interface RsiData {
    time: number;
    value: number;
}

export interface VolumeData {
    time: number;
    volume: number;
}

export interface MacdPoint {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  priceHistory: PriceData[];
  rsiHistory: RsiData[];
  volumeHistory: VolumeData[];
  macdHistory: MacdPoint[];
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  currentRsi: number;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Interaction {
  id: string;
  type: 'Email' | 'Call' | 'Meeting';
  summary: string;
  date: string;
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'Lead' | 'Contact' | 'Client';
  tasks: Task[];
  interactions: Interaction[];
}

export interface Alert {
  id: string;
  assetName: string;
  condition: 'Overbought' | 'Oversold';
  rsiValue: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface ToastContextType {
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: number) => void;
}

export interface AppContextType {
  currentView: View;
  setCurrentView: (view: View) => void;
  assets: Asset[];
  contacts: Contact[];
  alerts: Alert[];
  selectedAssetId: string;
  setSelectedAssetId: (id: string) => void;
  toggleTaskCompletion: (contactId: string, taskId: string) => void;
  addTask: (contactId: string, taskText: string) => void;
  editTask: (contactId: string, taskId: string, newText: string) => void;
  deleteTask: (contactId: string, taskId: string) => void;
  clearAlerts: () => void;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export interface EmailDraft {
    recipientName: string;
    body: string;
}

export interface ChatMessage {
    id: number;
    sender: 'user' | 'ai' | 'system';
    text?: string;
    emailDraft?: EmailDraft;
}