import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from './Icons';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div>
        <div className="project-header">
          <div>
            <span className="project-category">{project.category}</span>
            <h3 className="project-title">{project.title}</h3>
          </div>
          <div className="project-links">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label={`Live demo of ${project.title}`}
            >
              <ExternalLink size={14} />
              Live
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label={`GitHub repository of ${project.title}`}
            >
              <GitHubIcon size={14} />
              Code
            </a>
          </div>
        </div>

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <ul className="bullet-list">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
