import { useEffect, useState } from 'react';

// useState that is saved to localStorage and restored after a page refresh.
export function useLocalStorage(key, isValidItem) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved.filter(isValidItem) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the app still works for this visit.
    }
  }, [key, value]);

  // Keep several open tabs in step with each other.
  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== key) return;
      try {
        const next = JSON.parse(event.newValue);
        setValue((current) =>
          JSON.stringify(current) === event.newValue || !Array.isArray(next)
            ? current
            : next.filter(isValidItem),
        );
      } catch {
        // Ignore unreadable data written by something else.
      }
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, isValidItem]);

  return [value, setValue];
}
