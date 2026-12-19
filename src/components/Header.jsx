import { useEffect, useState } from 'react';
import { FaBars, FaXmark, FaMoon, FaSun } from 'react-icons/fa6';
import Navigation from './Navigation';
import useTheme from '../hooks/useTheme';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();

  // Add a shadow once the page moves, and fill the bar along the top as you read
  useEffect(() => {
    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the phone menu with Escape
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${menuOpen ? 'site-header--open' : ''}`}>
      <div className="container site-header__inner">
        <a className="wordmark" href="#about" onClick={() => setMenuOpen(false)}>
          <span className="wordmark__mark">ZL</span>
          Zach Leone
        </a>

        <Navigation onNavigate={() => setMenuOpen(false)} />

        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
