import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();
  const [message, setMessage] = useState(location.state?.successMessage || '');

  useEffect(() => {
    if (!message) return;

    const timer = window.setTimeout(() => setMessage(''), 4000);
    return () => window.clearTimeout(timer);
  }, [message]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const response = await loginUser(email, password);
      auth.login(response.data);
      if (response.data.role === 'teacher') {
        navigate('/teacher-dashboard');
        return;
      } else if (response.data.role === 'college') {
        navigate('/college-dashboard');
        return;
      } else if (response.data.role === 'student') {
        navigate('/student-dashboard');
        return;
      } else if (response.data.role === 'admin') {
        navigate('/admin-dashboard');
        return;
      }

    } catch (err) {
      setError(err.message);
      setMessage('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="auth-card max-w-5xl grid gap-8 rounded-3xl p-8 shadow-2xl md:grid-cols-2 md:p-10 items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-200">Internship Tracking</p>
          <h1 className="text-4xl font-bold text-white">Welcome back</h1>
          <p className="text-slate-300">Sign in as a student, teacher, or college account to continue.</p>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-200">
            Fast access, role-based dashboards, and secure approvals.
          </div>
        </div>

        <div>
          {error && <div className="error-box">{error}</div>}
          {message && <div className="success-box">{message}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <h2 className="mb-2 text-2xl font-semibold text-white">Login</h2>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError('');
                  setMessage('');
                }}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError('');
                  setMessage('');
                }}
                required
              />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>
          <p className="form-footer text-sm">
            New here? <Link to="/signup" className="text-sky-300 hover:text-sky-200">Create an account</Link>
            <br />
            College account? <Link to="/college-login" className="text-sky-300 hover:text-sky-200">Login here</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
