import { useNavigate } from 'react-router-dom';
import { Card, Button } from '../../components/common';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--info-color) 100%)',
      padding: 'var(--spacing-lg)'
    }}>
      <Card style={{
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center',
        boxShadow: 'var(--shadow-xl)'
      }}>
        <div style={{ padding: 'var(--spacing-3xl) var(--spacing-lg)' }}>
          <h1 style={{
            fontSize: 'var(--font-size-4xl)',
            margin: 0,
            color: 'var(--primary-color)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            🚫 404
          </h1>
          <h2 style={{
            fontSize: 'var(--font-size-2xl)',
            margin: 0,
            marginBottom: 'var(--spacing-md)',
            color: 'var(--text-primary)'
          }}>
            Page Not Found
          </h2>
          <p style={{
            fontSize: 'var(--font-size-lg)',
            color: 'var(--text-secondary)',
            marginBottom: 'var(--spacing-2xl)'
          }}>
            The page you are looking for does not exist or may have been moved.
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="primary"
              onClick={() => navigate('/')}
            >
              🏠 Go Home
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate(-1)}
            >
              ← Go Back
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
