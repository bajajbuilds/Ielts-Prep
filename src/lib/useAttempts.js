import { useEffect, useState } from 'react';
import { attempts, onAttempt, onMerge } from './store.js';

/** The saved results, kept up to date when a test is saved here or arrives from the account. */
export function useAttempts() {
  const [list, set] = useState(attempts);
  useEffect(() => { const f = () => set(attempts()); f(); const a = onAttempt(f), b = onMerge(f); return () => { a(); b(); }; }, []);
  return list;
}
