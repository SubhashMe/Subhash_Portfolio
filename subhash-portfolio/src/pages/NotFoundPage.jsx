import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="container page-container">
      <div className="state-box">
        <h1 className="page-title">404 — Page Not Found</h1>
        <p className="state-desc">The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          Back to Overview
        </Link>
      </div>
    </div>
  );
}
