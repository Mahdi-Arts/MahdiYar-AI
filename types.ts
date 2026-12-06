
export type AppView = 'chat' | 'proposal' | 'profile' | 'preview';

export type ChatMode = 'fast' | 'product' | 'project' | 'religious';

export interface Source {
  title: string;
  uri: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // Base64 string for image attachment
  sources?: Source[];
  diagnosticId?: string;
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
