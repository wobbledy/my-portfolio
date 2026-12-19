import { useEffect, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import profilePic from '../../imgs/profile.webp';
import projects from '../../data/projects';

// The line above the headline types out each of these in turn
const roles = ['Systems administrator', 'Full-stack developer', 'PowerShell scripter', 'Home lab tinkerer'];

const stats = [
  { value: '7+', label: 'years in IT' },
  { value: '300+', label: 'endpoints supported' },
  { value: projects.length, label: 'projects below' },
];

export default function About() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  // Type the role one letter at a time, wait, delete it, then move to the next one
  useEffect(() => {
    // Just show the first role for visitors who have reduced motion turned on
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const role = roles[roleIndex];
    let delay = deleting ? 40 : 90;
    if (!deleting && typed === role) {
      delay = 2200;
    }

    const timer = setTimeout(() => {
      if (!deleting && typed === role) {
        setDeleting(true);
      } else if (deleting && typed === '') {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      } else {
        setTyped(deleting ? role.slice(0, typed.length - 1) : role.slice(0, typed.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  return (
    <section id="about" className="hero">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__text">
          <p className="status">
            <span className="status__dot" /> Open to systems administrator roles
          </p>

          <p className="typed" aria-label={roles.join(', ')}>
            <span aria-hidden="true">
              {'> '}
              {typed}
              <span className="typed__cursor" />
            </span>
          </p>

          <h1>
            Hi, I’m Zach. I keep <span className="highlight">infrastructure running</span>, and I build things for
            the web.
          </h1>

          <p className="lede">
            I have 7+ years in IT, from the help desk through Tier 3 escalations. Right now I support 300+ endpoints
            onsite at a battery manufacturer for Outsource Solutions Group, working across Active Directory, Microsoft
            365, hybrid Entra ID, patching, and the network.
          </p>
          <p>
            I also write code. I finished the University of Arizona’s full-stack web development program in 2023 and
            I’m working toward a B.S. in Computer Science at Lewis University. The projects below come from that
            program. These days I mostly build tools for my own home lab and script away the repetitive parts of IT
            work.
          </p>

          <div className="actions">
            <a className="button" href="#projects">
              See my projects <FaArrowRight />
            </a>
            <a className="button button--outline" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero__photo-wrap">
          <img className="hero__photo" src={profilePic} alt="Zach Leone" width="800" height="800" />
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
