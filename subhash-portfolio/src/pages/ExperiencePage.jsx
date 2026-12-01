import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function ExperiencePage() {
  return (
    <div className="container page-container">
      <div className="page-header">
        <h1 className="page-title">
          <Briefcase size={26} />
          Experience &amp; Credentials
        </h1>
        <p className="page-subtitle">
          Professional internship experience, academic background, and verified certifications.
        </p>
      </div>

      <section className="section">
        <h2 className="section-title">
          <Briefcase size={22} />
          Work Experience
        </h2>
        <div className="stack-list">
          {EXPERIENCE.map((exp) => (
            <div key={exp.role + exp.company} className="exp-card">
              <div className="exp-header">
                <div>
                  <span className="exp-role">{exp.role}</span>{' '}
                  <span className="exp-company">| {exp.company}</span>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              <ul className="bullet-list">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="two-col">
          <div>
            <h2 className="section-title">
              <GraduationCap size={22} />
              Education
            </h2>
            <div className="info-card">
              <p className="edu-degree">{EDUCATION.degree}</p>
              <p className="edu-school">{EDUCATION.institution}</p>
              <p className="edu-year">Graduated {EDUCATION.year}</p>
            </div>
          </div>

          <div>
            <h2 className="section-title">
              <Award size={22} />
              Certifications
            </h2>
            <div className="info-card cert-list">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="cert-item">
                  <div>
                    <p className="cert-name">{cert.name}</p>
                    <p className="cert-issuer">{cert.issuer}</p>
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link"
                  >
                    <ExternalLink size={14} />
                    Verify
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
