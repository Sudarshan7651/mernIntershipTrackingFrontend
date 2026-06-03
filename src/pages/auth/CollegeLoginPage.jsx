import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginCollege } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

export default function CollegeLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await loginCollege(email, password);
      auth.login(response.data);
      navigate('/college-dashboard');
    } catch (err) {
      setError(err.message || 'College login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="auth-card max-w-4xl rounded-3xl p-8 shadow-2xl md:p-10 grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-200">College Access</p>
          <h1 className="text-4xl font-bold text-white">College Login</h1>
          <p className="text-slate-300">Sign in using the college account created by the admin.</p>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-200">Manage departments, HOD assignments, and quick college operations.</div>
        </div>
        <div>
          {error && <div className="error-box">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <h2 className="text-2xl font-semibold text-white">Sign in</h2>
            <label>
              College Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label>
              Password
              <input type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            </label>
            <button type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Login as College'}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
