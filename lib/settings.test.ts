import { afterEach, describe, expect, it, vi } from 'vitest';
import { readJson, writeItem } from './storage';

afterEach(() => vi.unstubAllGlobals());
const stub = (value: string) => vi.stubGlobal('localStorage', { getItem: () => value, setItem: () => { throw new Error('quota'); } });

describe('settings storage', () => {
  const fallback = { name: 'Kore', speed: 1 };
  it.each(['{bad', 'null', '[]', '5'])('falls back for %s', (value) => {
    stub(value);
    expect(readJson('k', fallback)).toEqual(fallback);
  });
  it('ignores fields with the wrong type', () => {
    stub('{"name":"A","speed":"fast"}');
    expect(readJson('k', fallback)).toEqual({ name: 'A', speed: 1 });
  });
  it('does not throw when the write fails', () => {
    stub('');
    expect(() => writeItem('k', 'v')).not.toThrow();
  });
});
