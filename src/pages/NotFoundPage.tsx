import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="not-found page-shell">
      <span className="eyebrow">404</span>
      <h1>Page not found.</h1>
      <p>This link doesn’t exist or was moved when the site was updated.</p>
      <Link className="button button--primary" to="/">Back to home</Link>
    </div>
  );
}