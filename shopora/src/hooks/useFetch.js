import { useEffect, useState } from 'react';
import { getCached, getResource } from '../services/api';

// Fetches one API path and reports loading, data and error, with a retry function.
export function useFetch(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const key = `${path}#${attempt}`;

  useEffect(() => {
    // Ignore the response if the user has already moved to another page or filter.
    let ignore = false;

    async function load() {
      try {
        const data = await getResource(path);
        if (!ignore) setResult({ key, data, error: null });
      } catch (error) {
        if (!ignore) setResult({ key, data: null, error });
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [path, key]);

  const cached = getCached(path);
  const isCurrent = result.key === key;
  const retry = () => setAttempt((count) => count + 1);

  if (cached !== undefined) return { data: cached, error: null, loading: false, retry };

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    loading: !isCurrent,
    retry,
  };
}
