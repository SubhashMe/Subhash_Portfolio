import { useEffect, useState } from 'react';
import { FolderGit2, Search } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import { EmptyState, LoadingState } from '../components/StateFeedback';

const CATEGORIES = ['All', 'Full-Stack', 'React', 'Frontend'];

export default function ProjectsPage({ searchQuery, onSearchChange }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  const query = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesQuery =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.category.toLowerCase().includes(query) ||
      project.stack.some((tech) => tech.toLowerCase().includes(query)) ||
      project.highlights.some((h) => h.toLowerCase().includes(query));

    return matchesCategory && matchesQuery;
  });

  const handleReset = () => {
    setSelectedCategory('All');
    onSearchChange('');
  };

  return (
    <div className="container page-container">
      <div className="page-header">
        <h1 className="page-title">
          <FolderGit2 size={26} />
          Projects
        </h1>
        <p className="page-subtitle">
          Production web applications built with React.js, Next.js, and modern web technologies.
        </p>
      </div>

      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="inline-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by name or tech..."
            aria-label="Filter projects by name or technology"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingState message="Filtering projects..." />
      ) : filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No projects found"
          description="No projects matched your current search or category filter."
          onReset={handleReset}
        />
      )}
    </div>
  );
}
