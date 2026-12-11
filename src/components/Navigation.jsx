import { useEffect, useState } from 'react';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('about');

  // When the page scrolls, highlight the last section whose top has passed the header
  useEffect(() => {
    function handleScroll() {
      let current = 'about';
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top < 150) {
          current = section.id;
        }
      }
      setActiveSection(current);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav aria-label="Sections">
      <ul className="nav">
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className={activeSection === section.id ? 'active' : ''}>
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
