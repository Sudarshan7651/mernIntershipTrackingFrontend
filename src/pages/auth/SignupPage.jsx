import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllColleges, registerUser } from '../../services/authService';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [colleges, setColleges] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [prn, setPrn] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadColleges = async () => {
      try {
        const response = await getAllColleges();
        setColleges(response.data || []);
      } catch (err) {
        setError(err.message || 'Failed to load colleges');
      }
    };

    loadColleges();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await registerUser(name, email, password, collegeId, prn);
      setError('');
      navigate('/login', {
        state: { successMessage: 'User registered successfully, wait for approval' },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="auth-card">
        <h1>Create account</h1>
        <p>Register as a student or teacher account.</p>
        {error && <div className="error-box">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            PRN
            <input
              type="text"
              value={prn}
              onChange={(event) => setPrn(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </label>
          <label>
            College
            <select
              value={collegeId}
              onChange={(event) => setCollegeId(event.target.value)}
              required
            >
              <option value="">Select your college</option>
              {colleges.map((college) => (
                <option key={college._id} value={college._id}>
                  {college.name} ({college.code})
                </option>
              ))}
            </select>
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Sign up'}
          </button>
        </form>
        <p className="form-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}
