import { useEffect } from 'react';

// Links like href="#projects" scroll to the section without adding #projects to
// the address bar. Otherwise a refresh (or the browser remembering where you
// were) would open the page partway down instead of at the top.
export default function useInPageLinks() {
  useEffect(() => {
    history.scrollRestoration = 'manual';
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    function handleClick(event) {
      const link = event.target.closest('a[href^="#"]');
      // The skip link keeps the normal behavior so keyboard focus moves too
      if (!link || link.classList.contains('skip-link')) {
        return;
      }

      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
}
