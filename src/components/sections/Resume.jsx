import { useState } from 'react';
import { experience, skills, education } from '../../data/resume';

// Long jobs show this many points until you click "Show all"
const POINTS_SHOWN = 4;

function Job({ job }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = job.points.length > POINTS_SHOWN;
  const points = expanded ? job.points : job.points.slice(0, POINTS_SHOWN);

  return (
    <li className="job reveal">
      <div className="job__header">
        <h3>{job.role}</h3>
        <span className="dates">{job.dates}</span>
      </div>
      <p className="job__company">
        {job.company} · {job.location}
      </p>
      {job.note && <p className="job__note">{job.note}</p>}
      <ul className="job__points">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {hasMore && (
        <button type="button" className="text-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : `Show all ${job.points.length}`}
        </button>
      )}
    </li>
  );
}

export default function Resume() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <h2 className="section__title reveal">Experience</h2>

        <ol className="timeline">
          {experience.map((job) => (
            <Job key={job.company} job={job} />
          ))}
        </ol>

        <div className="resume-columns">
          <div className="reveal">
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
          <div className="reveal">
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
