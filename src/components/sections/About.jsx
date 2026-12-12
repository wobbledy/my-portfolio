import profilePic from '../../imgs/profile.webp';

export default function About() {
  return (
    <section id="about" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Systems administrator · Full-stack developer</p>
          <h1>Hi, I’m Zach. I keep infrastructure running, and I build things for the web.</h1>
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
              See my projects
            </a>
            <a className="button button--outline" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <img className="hero__photo" src={profilePic} alt="Zach Leone" />
      </div>
    </section>
  );
}
