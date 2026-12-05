import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label || 'Home';

  return (
    <header className="floating-nav-wrap">
      <div className="floating-nav">
        <a href="#home" className="nav-brand" onClick={handleNavClick}>
          <span className="brand-code">&lt;SM/&gt;</span>
        </a>

        <span className="mobile-active-section" aria-live="polite">
          {activeLabel}
        </span>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="drawer-backdrop"
          onClick={handleNavClick}
          aria-hidden="true"
        />
      )}

      <nav className={`nav-drawer ${menuOpen ? 'open' : ''}`} aria-label="Primary">
        <div className="drawer-header">
          <span className="brand-code">&lt;SM/&gt;</span>
          <span className="brand-text">Subhash Meravi</span>
        </div>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
