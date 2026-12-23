import type { ChatSession, Message } from '../types';

export const SESSIONS_KEY = 'chat_sessions';

const isMessage = (m: unknown): m is Message => {
  const x = m as Partial<Message> | null;
  return !!x && typeof x.id === 'string' && typeof x.text === 'string' && (x.role === 'user' || x.role === 'model');
};

/** Reads stored chats, dropping malformed entries instead of crashing the UI. */
export function loadSessions(storage: Pick<Storage, 'getItem'> = localStorage): ChatSession[] {
  try {
    const data: unknown = JSON.parse(storage.getItem(SESSIONS_KEY) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter((s): s is ChatSession => !!s && typeof s.id === 'string' && Array.isArray(s.messages))
      .map((s) => ({ ...s, messages: s.messages.filter(isMessage) }));
  } catch {
    return [];
  }
}
