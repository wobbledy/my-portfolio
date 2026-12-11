import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { links } from '../../data/links';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2 className="section__title">
          Get in touch
        </h2>
        <p className="section__intro">
          I’m looking for a systems administrator role where I can own and improve infrastructure. Email is the fastest
          way to reach me.
        </p>
        <a className="button contact__email" href={`mailto:${links.email}`}>
          <FaEnvelope /> {links.email}
        </a>
        <div className="contact__links">
          <a href={links.linkedin}>
            <FaLinkedin /> LinkedIn
          </a>
          <a href={links.github}>
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
