import { useEffect, useState } from 'react';

// Light or dark. Starts from the visitor's last choice, or their device setting
// if they haven't picked one. index.html sets the same value before React loads
// so the page doesn't flash the wrong colors.
function getStartingTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function useTheme() {
  const [theme, setTheme] = useState(getStartingTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    setTheme(next);
  }

  return [theme, toggleTheme];
}
