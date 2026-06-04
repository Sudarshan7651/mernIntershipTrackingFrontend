import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginCollege } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/layout';
import { Button, Alert } from '../../components/common';
import { FormInput } from '../../components/forms';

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
    <AuthLayout
      title="College Login"
      subtitle="Sign in using the college account created by the admin."
    >
      <div>
        {error && <Alert type="error" title="Error" children={error} />}
        
        <form onSubmit={handleSubmit} className="flex flex-column gap-md">
          <FormInput
            label="College Email"
            type="email"
            placeholder="Enter college email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormInput
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button 
            type="submit"
            variant="primary"
            className="btn-block"
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Login as College'}
          </Button>
        </form>

        <div className="text-center mt-lg">
          <p className="text-sm text-muted">
            <Link to="/login">Back to student/teacher login</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
