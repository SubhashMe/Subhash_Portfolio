import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Code2, Download, FolderGit2, Mail } from 'lucide-react';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import SkillGroup from '../components/SkillGroup';
import ProjectCard from '../components/ProjectCard';
import { EmptyState } from '../components/StateFeedback';

export default function HomePage({ searchQuery, onClearSearch }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 250),
      setTimeout(() => setStep(2), 650),
      setTimeout(() => setStep(3), 1050),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const filteredSkills = query
    ? SKILLS.map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.toLowerCase().includes(query) ||
            group.category.toLowerCase().includes(query)
        ),
      })).filter((group) => group.items.length > 0)
    : SKILLS;

  const filteredProjects = query
    ? PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.stack.some((t) => t.toLowerCase().includes(query))
      )
    : PROJECTS;

  return (
    <div className="container">
      <section className="hero-terminal-section">
        <div className="terminal-window" aria-label="Developer terminal">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="terminal-title">&gt;_ subhash@portfolio:~$</span>
          </div>

          <div className="terminal-body">
            <p className="term-cmd">$ whoami</p>
            {step >= 1 && <p className="term-out term-reveal">&gt; {PROFILE.name}</p>}

            {step >= 1 && <p className="term-cmd term-reveal">$ cat role.txt</p>}
            {step >= 2 && <p className="term-out term-reveal">&gt; {PROFILE.role}</p>}

            {step >= 2 && <p className="term-cmd term-reveal">$ ls skills/</p>}
            {step >= 3 && (
              <p className="term-out term-reveal">
                &gt; React.js Next.js Node.js Express.js PostgreSQL
                <span className="term-cursor">_</span>
              </p>
            )}
          </div>
        </div>

        <h1 className="hero-gradient-title">&lt;Developer/&gt;</h1>
        <p className="hero-tagline">
          Crafting digital experiences with cutting-edge technology
        </p>

        <div className="hero-actions-center">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-glow"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-glow"
          >
            <LinkedInIcon size={16} />
            LinkedIn
          </a>
          <Link to="/contact" className="btn btn-outline-glow">
            <Mail size={16} />
            Contact
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-outline-glow"
          >
            <Download size={16} />
            Resume
          </button>
        </div>

        <a href="#skills-section" className="scroll-indicator" aria-label="Scroll to skills">
          <ChevronDown size={22} />
        </a>
      </section>

      <section id="skills-section" className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Code2 size={22} />
            Technical Skills
          </h2>
        </div>

        {filteredSkills.length > 0 ? (
          <div className="skills-grid">
            {filteredSkills.map((group) => (
              <SkillGroup key={group.category} category={group.category} items={group.items} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching skills"
            description={`No skills matched "${searchQuery}".`}
            onReset={onClearSearch}
          />
        )}
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <FolderGit2 size={22} />
            Featured Projects
          </h2>
          <Link to="/projects" className="section-link">
            All Projects <ArrowRight size={15} />
          </Link>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching projects"
            description={`No projects matched "${searchQuery}".`}
            onReset={onClearSearch}
          />
        )}
      </section>
    </div>
  );
}
