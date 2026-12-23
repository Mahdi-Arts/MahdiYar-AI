import { describe, expect, it } from 'vitest';
import { loadSessions, resolveSession } from './storage';

const from = (value: string | null) => loadSessions({ getItem: () => value });

describe('loadSessions', () => {
  it.each([null, '{bad', '{}', 'null'])('returns an empty list for %s', (value) => {
    expect(from(value)).toEqual([]);
  });
  it('drops malformed sessions and messages', () => {
    const ok = { id: '1', role: 'user', text: 'سلام', timestamp: 1 };
    const result = from(JSON.stringify([null, { id: 2 }, { id: 'a', messages: [ok, null, { id: 'x' }] }]));
    expect(result).toHaveLength(1);
    expect(result[0]?.messages).toEqual([ok]);
  });
});

describe('resolveSession', () => {
  const earlier = { id: 'a', title: 'A', lastUpdated: 1, messages: [] };
  const latest = { id: 'b', title: 'B', lastUpdated: 2, messages: [] };

  it('keeps an unsaved chat stable even with empty or corrupt history', () => {
    const first = resolveSession([], null);
    expect(first.id).toBeTruthy();
    expect(resolveSession(from('{bad'), 'unsaved')).toEqual({ id: 'unsaved', messages: undefined });
  });

  it('resumes the latest chat unless another session was selected', () => {
    expect(resolveSession([earlier, latest], null).id).toBe('b');
    expect(resolveSession([earlier, latest], 'a').id).toBe('a');
    expect(resolveSession([latest], 'new').messages).toBeUndefined();
  });
});
