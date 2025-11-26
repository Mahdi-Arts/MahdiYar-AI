
export type AppView = 'chat' | 'proposal' | 'profile';

export type ChatMode = 'fast' | 'research' | 'deep';

export interface Source {
  title: string;
  uri: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  sources?: Source[];
  isError?: boolean;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: number;
  preview?: string;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}

export interface VoiceSettings {
  name: string;
  speed: number;
}
