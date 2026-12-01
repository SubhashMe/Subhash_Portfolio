import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ message = 'Loading content...' }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <Loader2 size={28} className="spin-icon" />
      <p className="state-title">{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="state-box state-error" role="alert">
      <AlertTriangle size={28} />
      <p className="state-title">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'No matching results',
  description = 'Try adjusting your search or filter criteria.',
  onReset,
}) {
  return (
    <div className="state-box">
      <Inbox size={28} />
      <p className="state-title">{title}</p>
      <p className="state-desc">{description}</p>
      {onReset && (
        <button type="button" className="btn btn-secondary" onClick={onReset}>
          Clear Filters
        </button>
      )}
    </div>
  );
}
