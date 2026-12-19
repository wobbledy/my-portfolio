import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa6';

// A round button in the corner that shows up once you've scrolled a screen down
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > window.innerHeight);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a href="#about" className={`back-to-top ${visible ? 'back-to-top--visible' : ''}`} aria-label="Back to top">
      <FaArrowUp />
    </a>
  );
}
