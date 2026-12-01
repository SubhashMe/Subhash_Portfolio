import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <div className="footer-links">
          <Link to="/">Overview</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
