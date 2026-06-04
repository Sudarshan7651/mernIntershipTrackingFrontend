import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/layout';
import { Button, Alert } from '../../components/common';
import { FormInput } from '../../components/forms';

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
      const user = response.data.user;
      auth.login(user);
      if (user.role === 'teacher') {
        navigate('/teacher-dashboard');
        return;
      } else if (user.role === 'college') {
        navigate('/college-dashboard');
        return;
      } else if (user.role === 'student') {
        navigate('/student-dashboard');
        return;
      } else if (user.role === 'admin') {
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
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in as a student, teacher, or college account to continue."
    >
      <div>
        {error && <Alert type="error" title="Error" children={error} />}
        {message && <Alert type="success" title="Success" children={message} />}
        
        <form onSubmit={handleSubmit} className="flex flex-column gap-md">
          <FormInput
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
              setMessage('');
            }}
            required
          />
          
          <FormInput
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
              setMessage('');
            }}
            required
          />
          
          <Button 
            type="submit" 
            variant="primary"
            className="btn-block"
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Login'}
          </Button>
        </form>
        
        <div className="text-center mt-lg">
          <p className="text-sm text-muted mb-md">
            New here? <Link to="/signup">Create an account</Link>
          </p>
          <p className="text-sm text-muted">
            College admin? <Link to="/college-login">Login as college</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
