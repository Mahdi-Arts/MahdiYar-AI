import { describe, expect, it } from 'vitest';
import { loadSessions } from './storage';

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
