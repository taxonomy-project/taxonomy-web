import { it, expect } from 'vitest';
import { createSessionStore, timeoutMs } from './session';
function setup() {
  const map = new Map<string, string>();
  const storage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
  let time = 0;
  const a = createSessionStore(
    () => storage,
    () => 'survey',
    () => time,
  );
  const b = createSessionStore(
    () => storage,
    () => 'direct',
    () => time,
  );
  return {
    a,
    b,
    advance: (ms: number) => {
      time += ms;
    },
  };
}
it('shares visitor, session, initial source and journey across tabs and cart edits', () => {
  const { a, b } = setup(),
    p = crypto.randomUUID(),
    q = crypto.randomUUID();
  const first = a.touch(p);
  expect(b.touch(q)).toEqual(first);
  expect(a.touch().source).toBe('survey');
  b.finish(first.attemptId!);
  const next = a.touch(q);
  expect(next.sessionId).toBe(first.sessionId);
  expect(next.attemptId).not.toBe(first.attemptId);
  b.finish(first.attemptId!);
  expect(a.touch(p)).toEqual(next);
});
it('extends activity across tabs and expires at exactly 30 idle minutes', () => {
  const { a, b, advance } = setup();
  const initial = a.touch(crypto.randomUUID());
  advance(timeoutMs - 1);
  expect(b.touch().sessionId).toBe(initial.sessionId);
  advance(timeoutMs - 1);
  expect(a.touch().sessionId).toBe(initial.sessionId);
  advance(timeoutMs);
  const next = b.touch();
  expect(next.visitorId).toBe(initial.visitorId);
  expect(next.sessionId).not.toBe(initial.sessionId);
  expect(next.source).toBe('direct');
  expect(next.attemptId).toBeUndefined();
  expect(a.touch()).toEqual(next);
});
it('retains a session when storage is blocked', () => {
  const a = createSessionStore(
    () => {
      throw Error('blocked');
    },
    () => 'direct',
  );
  expect(a.touch().sessionId).toBe(a.touch().sessionId);
});
