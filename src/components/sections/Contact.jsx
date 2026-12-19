import { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaRegCopy, FaCheck } from 'react-icons/fa6';
import { links } from '../../data/links';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // Copy the email address, and show a check mark for a couple of seconds
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact reveal">
          <h2 className="section__title">Get in touch</h2>
          <p className="section__intro">
            I’m looking for a systems administrator role where I can own and improve infrastructure. Email is the fastest
            way to reach me.
          </p>

          <div className="contact__email">
            <a className="button" href={`mailto:${links.email}`}>
              <FaEnvelope /> {links.email}
            </a>
            <button type="button" className="icon-button icon-button--outline" onClick={copyEmail} aria-label="Copy email address">
              {copied ? <FaCheck /> : <FaRegCopy />}
            </button>
            <span className={`toast ${copied ? 'toast--visible' : ''}`} role="status">
              {copied ? 'Copied!' : ''}
            </span>
          </div>

          <div className="contact__links">
            <a href={links.linkedin}>
              <FaLinkedin /> LinkedIn
            </a>
            <a href={links.github}>
              <FaGithub /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
