import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="page-shell">
      <section className="auth-card">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/login" className="link-button">
          Back to login
        </Link>
      </section>
    </main>
  );
}
