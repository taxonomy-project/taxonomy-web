import {
  analyticsIdentity,
  classifyTraffic,
  type AnalyticsIdentity,
} from '@taxonomy/shared';
import { z } from 'zod';

export const timeoutMs = 30 * 60 * 1000;
const key = 'taxonomy.session.v2';
const visitorKey = 'taxonomy.visitor';
const schema = analyticsIdentity.extend({
  last: z.number(),
  attemptId: z.uuid().optional(),
  first: z.uuid().optional(),
});
type Session = z.infer<typeof schema>;
type Store = Pick<Storage, 'getItem' | 'setItem'>;
export function createSessionStore(
  store: () => Store,
  source: () => AnalyticsIdentity['source'],
  now = Date.now,
) {
  let memory: Session | undefined;
  let restricted = false;
  function read() {
    try {
      if (restricted) return { visitorId: memory?.visitorId, session: memory };
      const storage = store();
      const raw = storage.getItem(key);
      const visitor = analyticsIdentity.shape.visitorId.safeParse(
        storage.getItem(visitorKey),
      );
      const value = schema.safeParse(raw ? JSON.parse(raw) : null);
      return {
        visitorId: visitor.data,
        session:
          value.data?.visitorId === visitor.data ? value.data : undefined,
      };
    } catch {
      return { visitorId: memory?.visitorId, session: memory };
    }
  }
  function save(session: Session) {
    memory = session;
    try {
      store().setItem(visitorKey, session.visitorId);
      store().setItem(key, JSON.stringify(session));
    } catch {
      restricted = true;
    }
  }
  function touch(product?: string) {
    const time = now();
    const { visitorId, session } = read();
    const s: Session =
      session && time >= session.last && time - session.last < timeoutMs
        ? session
        : {
            visitorId: visitorId ?? crypto.randomUUID(),
            sessionId: crypto.randomUUID(),
            source: source(),
            last: time,
          };
    s.last = time;
    if (product && !s.attemptId) {
      s.attemptId = crypto.randomUUID();
      s.first = product;
    }
    save(s);
    return s;
  }
  function finish(id: string) {
    const { session } = read();
    if (session?.attemptId === id) {
      delete session.attemptId;
      delete session.first;
      save(session);
    }
  }
  return { touch, finish };
}
const shared = createSessionStore(
  () => localStorage,
  () =>
    classifyTraffic(
      new URLSearchParams(location.search).get('utm_campaign'),
      document.referrer,
      location.origin,
    ),
);
async function exclusive<T>(fn: () => T): Promise<T> {
  if (typeof navigator !== 'undefined' && navigator.locks) {
    try {
      return await navigator.locks.request(
        'taxonomy.session',
        { signal: AbortSignal.timeout(300) },
        fn,
      );
    } catch {
      /* Lock API may be disabled. */
    }
  }
  return fn();
}
export function identityOf({
  visitorId,
  sessionId,
  source,
}: Session): AnalyticsIdentity {
  return { visitorId, sessionId, source };
}
export function getIdentity() {
  return identityOf(shared.touch());
}
export function sharedSession(product?: string) {
  return exclusive(() => shared.touch(product));
}
export function finishJourney(id: string) {
  return exclusive(() => shared.finish(id));
}
