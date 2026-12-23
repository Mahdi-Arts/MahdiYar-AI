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

/** A new chat has an ID before its first message is persisted. Keep that ID stable. */
export function resolveSession(sessions: ChatSession[], activeId: string | null) {
  const saved = activeId
    ? sessions.find(session => session.id === activeId)
    : sessions.reduce<ChatSession | undefined>((latest, session) =>
        !latest || session.lastUpdated > latest.lastUpdated ? session : latest, undefined);
  return {
    id: saved?.id || activeId || Date.now().toString(),
    messages: saved?.messages,
  };
}
