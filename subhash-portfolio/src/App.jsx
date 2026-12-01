import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import { GitHubIcon, LinkedInIcon } from './components/Icons';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from './data/portfolioData';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    color: 'cyan',
    icon: Globe,
    items: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML5', level: 96 },
      { name: 'CSS3', level: 92 },
    ],
  },
  {
    title: 'Backend',
    color: 'pink',
    icon: Server,
    items: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 86 },
      { name: 'REST APIs', level: 92 },
      { name: 'JavaScript (ES6+)', level: 94 },
    ],
  },
  {
    title: 'Databases',
    color: 'green',
    icon: Database,
    items: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'SQL', level: 86 },
      { name: 'Database Design', level: 84 },
    ],
  },
  {
    title: 'Dev Tools',
    color: 'amber',
    icon: Wrench,
    items: [
      { name: 'Git', level: 92 },
      { name: 'GitHub', level: 92 },
      { name: 'Postman', level: 90 },
      { name: 'Vercel', level: 90 },
      { name: 'VS Code', level: 95 },
    ],
  },
  {
    title: 'Others',
    color: 'purple',
    icon: Layers,
    items: [
      { name: 'Full-Stack Development', level: 92 },
      { name: 'Responsive Web Design', level: 95 },
      { name: 'Authentication Flows', level: 88 },
      { name: 'API Integration', level: 90 },
    ],
  },
];

const TERMINAL_LINES = [
  { type: 'cmd', text: '$ whoami' },
  { type: 'out', text: '> Subhash Meravi' },
  { type: 'cmd', text: '$ cat role.txt' },
  { type: 'out', text: '> Full-Stack Software Developer' },
  { type: 'cmd', text: '$ ls skills/' },
  { type: 'out', text: '> React.js Next.js Node.js Express.js PostgreSQL' },
  { type: 'cmd', text: '$ status' },
  { type: 'out', text: '> Ready for new challenges ✨' },
];

const TOTAL_CHARS = TERMINAL_LINES.reduce((sum, l) => sum + l.text.length, 0);

const PROJECT_BAR_COLORS = ['blue', 'pink', 'green'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [typedChars, setTypedChars] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= TOTAL_CHARS) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 28);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                entry.target.classList.add('in-view');
              });
            });
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.stack.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `New Portfolio Contact from ${form.name.trim()}`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message.');
      }

      setFormSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch {
      setFormError('Could not send message right now. Please try again or email directly.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="app-shell">
      <AnimatedBackground />
      <Navbar activeSection={activeSection} />

      <main className="container">
        {/* HOME / HERO */}
        <section id="home" className="hero-terminal-section in-view">
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots" aria-hidden="true">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="terminal-title">&gt;_ subhash@portfolio:~$</span>
            </div>

            <div className="terminal-body">
              {(() => {
                let remaining = typedChars;
                return TERMINAL_LINES.map((line, index) => {
                  if (remaining <= 0) return null;
                  const visibleText = line.text.slice(0, remaining);
                  remaining -= line.text.length;
                  const isCurrentLine = remaining <= 0;
                  return (
                    <p
                      key={index}
                      className={line.type === 'cmd' ? 'term-cmd' : 'term-out'}
                    >
                      {visibleText}
                      {isCurrentLine && <span className="term-cursor">_</span>}
                    </p>
                  );
                });
              })()}
            </div>
          </div>

          <h1 className="hero-gradient-title">&lt;Developer/&gt;</h1>
          <p className="hero-tagline">
            Crafting digital experiences with cutting-edge technology
          </p>

          <div className="hero-actions-center">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-outline-glow">
              <GitHubIcon size={16} />
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-glow">
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
            <a href="#contact" className="btn btn-outline-glow">
              <Mail size={16} />
              Contact
            </a>
            <button type="button" onClick={() => window.print()} className="btn btn-outline-glow">
              <Download size={16} />
              Resume
            </button>
          </div>

          <a href="#about" className="scroll-indicator" aria-label="Scroll to About">
            <ChevronDown size={22} />
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="page-section reveal-section">
          <h2 className="section-heading">&lt;About/&gt;</h2>

          <div className="about-grid">
            <div className="glass-card about-main-card">
              <div className="about-card-head">
                <div className="icon-box cyan">
                  <Terminal size={20} />
                </div>
                <div>
                  <h3>{PROFILE.role}</h3>
                  <p className="accent-sub">Full-Stack Builder &amp; Problem Solver</p>
                </div>
              </div>
              <p className="about-bio">{PROFILE.summary}</p>

              <div className="stats-grid">
                <div className="stat-box">
                  <GraduationCap size={18} className="stat-icon amber" />
                  <strong>B.Tech IT</strong>
                  <span>RGPV 2025</span>
                </div>
                <div className="stat-box">
                  <Code2 size={18} className="stat-icon green" />
                  <strong>3+ Live</strong>
                  <span>Projects</span>
                </div>
                <div className="stat-box">
                  <Layers size={18} className="stat-icon cyan" />
                  <strong>Full-Stack</strong>
                  <span>React &amp; Node</span>
                </div>
                <div className="stat-box">
                  <Database size={18} className="stat-icon purple" />
                  <strong>PostgreSQL</strong>
                  <span>REST APIs</span>
                </div>
              </div>
            </div>

            <div className="about-side-cards">
              <div className="glass-card side-mini-card">
                <h4>Current Focus</h4>
                <div className="pill-row">
                  <span className="pill">Full-Stack Web Apps</span>
                  <span className="pill">RESTful APIs</span>
                  <span className="pill">Responsive UI</span>
                </div>
              </div>
              <div className="glass-card side-mini-card">
                <h4>Expertise</h4>
                <div className="pill-row">
                  <span className="pill">Frontend Architecture</span>
                  <span className="pill">Database Queries</span>
                  <span className="pill">Vercel Deployment</span>
                </div>
              </div>
              <div className="glass-card side-mini-card">
                <h4>Technologies</h4>
                <div className="pill-row">
                  <span className="pill">React.js</span>
                  <span className="pill">Next.js</span>
                  <span className="pill">Node.js</span>
                  <span className="pill">PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="page-section reveal-section">
          <h2 className="section-heading">&lt;Skills/&gt;</h2>

          <div className="skills-cards-grid">
            {SKILL_CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              return (
                <div key={cat.title} className="glass-card skill-progress-card">
                  <div className="skill-card-head">
                    <div className={`icon-box ${cat.color}`}>
                      <IconComp size={18} />
                    </div>
                    <h3>{cat.title}</h3>
                  </div>

                  <div className="skill-bars">
                    {cat.items.map((skill) => (
                      <div key={skill.name} className="skill-bar-item">
                        <div className="skill-bar-label">
                          <span>{skill.name}</span>
                          <span className="skill-pct">{skill.level}%</span>
                        </div>
                        <div className="skill-track">
                          <div
                            className={`skill-fill ${cat.color}`}
                            style={{ '--target-width': `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="page-section reveal-section">
          <h2 className="section-heading">&lt;Experience/&gt;</h2>

          <div className="timeline">
            {EXPERIENCE.map((exp) => (
              <div key={exp.role} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="glass-card exp-timeline-card">
                  <div className="exp-top">
                    <div>
                      <h3>{exp.role}</h3>
                      <p className="exp-comp">{exp.company}</p>
                    </div>
                    <div className="exp-meta">
                      <span>
                        <Calendar size={14} /> {exp.period}
                      </span>
                      <span>
                        <MapPin size={14} /> {PROFILE.location}
                      </span>
                    </div>
                  </div>

                  <p className="sub-label">Key Achievements:</p>
                  <ul className="arrow-list">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <p className="sub-label">Technologies:</p>
                  <div className="pill-row">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="glass-card exp-timeline-card">
                <div className="exp-top">
                  <div>
                    <h3>{EDUCATION.degree}</h3>
                    <p className="exp-comp">{EDUCATION.institution}</p>
                  </div>
                  <div className="exp-meta">
                    <span>
                      <GraduationCap size={14} /> {EDUCATION.year}
                    </span>
                  </div>
                </div>

                <p className="sub-label">Certifications:</p>
                <div className="cert-inline-list">
                  {CERTIFICATIONS.map((c) => (
                    <a
                      key={c.name}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="pill pill-link"
                    >
                      <Award size={13} />
                      {c.name} — {c.issuer}
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="page-section reveal-section">
          <h2 className="section-heading">&lt;Projects/&gt;</h2>

          <div className="filter-bar">
            <div className="filter-tabs">
              {['All', 'Full-Stack', 'React', 'Frontend'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="inline-search">
              <Search size={15} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
              />
            </div>
          </div>

          <div className="projects-cards-grid">
            {filteredProjects.map((project, idx) => {
              const barColor = PROJECT_BAR_COLORS[idx % PROJECT_BAR_COLORS.length];
              return (
                <article key={project.id} className="glass-card project-showcase-card">
                  <div className="proj-head">
                    <div className="proj-title-wrap">
                      <FolderGit2 size={18} className="accent-icon" />
                      <h3>{project.title}</h3>
                    </div>
                    <span className="live-badge">Live</span>
                  </div>

                  <div className="proj-progress">
                    <div className="skill-bar-label">
                      <span>Progress</span>
                      <span className="skill-pct">100%</span>
                    </div>
                    <div className="skill-track">
                      <div className={`skill-fill ${barColor}`} style={{ '--target-width': '100%' }} />
                    </div>
                  </div>

                  <p className="sub-label">Features:</p>
                  <ul className="arrow-list">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="proj-footer">
                    <div className="pill-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="proj-btns">
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-mini">
                        View Live <ExternalLink size={13} />
                      </a>
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-mini">
                        Code <GitHubIcon size={13} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="page-section reveal-section">
          <h2 className="section-heading">&lt;Contact/&gt;</h2>

          <div className="glass-card contact-split-card">
            <div className="contact-left">
              <h3>Let&apos;s Connect</h3>
              <p className="contact-desc">
                Ready to build something amazing together? I&apos;m always interested in new
                opportunities and exciting projects.
              </p>

              <div className="contact-links-list">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PROFILE.email
                  )}&cc=${encodeURIComponent(PROFILE.email)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-row"
                >
                  <span className="icon-box-sm cyan">
                    <Mail size={16} />
                  </span>
                  <span>{PROFILE.email}</span>
                </a>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-row">
                  <span className="icon-box-sm cyan">
                    <Phone size={16} />
                  </span>
                  <span>{PROFILE.phone}</span>
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="contact-row">
                  <span className="icon-box-sm purple">
                    <GitHubIcon size={16} />
                  </span>
                  <span>github.com/SubhashMe</span>
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-row">
                  <span className="icon-box-sm green">
                    <LinkedInIcon size={16} />
                  </span>
                  <span>linkedin.com/in/subhash-meravi-766409216</span>
                </a>
              </div>
            </div>

            <div className="contact-right">
              {formSuccess ? (
                <div className="success-box">
                  <CheckCircle2 size={28} />
                  <p>Email client opened! Thank you for reaching out.</p>
                  <button
                    type="button"
                    className="btn btn-outline-glow"
                    onClick={() => setFormSuccess(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="dark-form" onSubmit={handleContactSubmit} noValidate>
                  {formError && <p className="form-err-msg">{formError}</p>}
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                  <textarea
                    rows="4"
                    name="message"
                    placeholder="Your Message *"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                  <button type="submit" className="btn-gradient-submit" disabled={isSending}>
                    <Send size={16} />
                    {isSending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Crafted with React.js, Vite, and Modern Design.</p>
          <div className="footer-icons">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon size={16} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={16} />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                PROFILE.email
              )}&cc=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
