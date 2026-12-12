import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { links } from '../data/links';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} Zach Leone · Naperville, IL</p>
        <div className="social">
          <a href={links.github} aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={links.linkedin} aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href={`mailto:${links.email}`} aria-label="Email">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}
