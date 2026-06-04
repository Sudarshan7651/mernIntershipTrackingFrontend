import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllColleges, registerUser } from '../../services/authService';
import { AuthLayout } from '../../components/layout';
import { Button, Alert } from '../../components/common';
import { FormInput, FormSelect } from '../../components/forms';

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

  const collegeOptions = colleges.map((college) => ({
    value: college._id,
    label: `${college.name} (${college.code})`
  }));

  return (
    <AuthLayout
      title="Create account"
      subtitle="Register as a student to get started."
    >
      <div>
        {error && <Alert type="error" title="Error" children={error} />}
        
        <form onSubmit={handleSubmit} className="flex flex-column gap-md">
          <FormInput
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <FormInput
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormInput
            label="PRN (Student Registration Number)"
            type="text"
            placeholder="Enter your PRN"
            value={prn}
            onChange={(e) => setPrn(e.target.value)}
            required
          />

          <FormSelect
            label="College"
            placeholder="Select your college"
            options={collegeOptions}
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
            required
          />

          <FormInput
            label="Password"
            type="password"
            placeholder="Create a password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          <Button 
            type="submit"
            variant="primary"
            className="btn-block"
            disabled={loading}
          >
            {loading ? 'Creating account…' : 'Sign up'}
          </Button>
        </form>

        <div className="text-center mt-lg">
          <p className="text-sm text-muted">
            Already have an account? <Link to="/login">Log in here</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
