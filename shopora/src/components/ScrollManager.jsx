import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scrolls to the top (or to #section) on navigation. Back/forward and filter changes are left alone.
function ScrollManager() {
  const { key, hash, state } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // 'default' is the first page load; later POPs are Back/Forward, which the browser restores.
    if (navigationType === 'POP' && key !== 'default') return;
    if (state?.keepScroll) return;

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [key, hash, state, navigationType]);

  return null;
}

export default ScrollManager;
