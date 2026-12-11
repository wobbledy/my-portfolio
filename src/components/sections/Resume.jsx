import { experience, skills, education } from '../../data/resume';

export default function Resume() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <h2 className="section__title">
          Experience
        </h2>

        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company} className="job">
              <div className="job__header">
                <h3>{job.role}</h3>
                <span className="dates">{job.dates}</span>
              </div>
              <p className="job__company">
                {job.company} · {job.location}
              </p>
              {job.note && <p className="job__note">{job.note}</p>}
              <ul className="job__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="resume-columns">
          <div>
            <h3 className="subheading">Skills</h3>
            <dl className="skills">
              {skills.map(({ group, items }) => (
                <div key={group} className="skills__group">
                  <dt>{group}</dt>
                  <dd>
                    <ul className="tags">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="subheading">Education</h3>
            <ul className="education">
              {education.map((entry) => (
                <li key={entry.school}>
                  <strong>{entry.school}</strong>
                  <span>{entry.detail}</span>
                  <span className="dates">{entry.dates}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
