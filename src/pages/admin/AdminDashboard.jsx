import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addCollege, deleteCollege, logoutUser } from '../../services/authService';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';
import { FormInput, FormSelect } from '../../components/forms';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collegeForm, setCollegeForm] = useState({ name: '', email: '', password: '', code: '', location: '' });
  const [collegeId, setCollegeId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.warn('Logout failed', error);
    }
    logout();
    navigate('/login');
  };

  const handleAddCollege = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');
    try {
      const response = await addCollege(collegeForm);
      setMessage(response.message || 'College added successfully');
      setCollegeForm({ name: '', email: '', password: '', code: '', location: '' });
    } catch (err) {
      setError(err.message || 'Failed to add college');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollege = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');
    try {
      const response = await deleteCollege(collegeId);
      setMessage(response.message || 'College deleted successfully');
      setCollegeId('');
    } catch (err) {
      setError(err.message || 'Failed to delete college');
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'colleges', label: '🏫 Colleges', icon: '🏫' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
  ];

  const sidebar = (
    <DashboardSidebar
      items={sidebarItems}
      activeItem="colleges"
      onItemClick={() => {}}
      brandName="Admin Panel"
      brandSubtitle="System Management"
      footer={
        <Button
          variant="danger"
          className="btn-block"
          onClick={handleLogout}
        >
          🚪 Logout
        </Button>
      }
    />
  );

  const header = (
    <DashboardHeader
      title="College Management"
      subtitle="Add and manage colleges in the system"
      userInfo={{
        name: user?.name || 'Admin',
        role: 'Administrator',
        avatar: '⚙️'
      }}
    />
  );

  return (
    <DashboardLayout sidebar={sidebar} header={header}>
      {error && <Alert type="error" title="Error" children={error} />}
      {message && <Alert type="success" title="Success" children={message} />}

      <div className="grid-2">
        {/* Add College Form */}
        <Card header={<h3 style={{ margin: 0 }}>➕ Add College</h3>}>
          <form onSubmit={handleAddCollege} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
            <FormInput
              label="College Name"
              type="text"
              placeholder="Enter college name"
              value={collegeForm.name}
              onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })}
              required
            />
            <FormInput
              label="College Email"
              type="email"
              placeholder="Enter college email"
              value={collegeForm.email}
              onChange={(e) => setCollegeForm({ ...collegeForm, email: e.target.value })}
              required
            />
            <FormInput
              label="College Code"
              type="text"
              placeholder="Enter college code"
              value={collegeForm.code}
              onChange={(e) => setCollegeForm({ ...collegeForm, code: e.target.value })}
              required
            />
            <FormInput
              label="Location"
              type="text"
              placeholder="Enter college location"
              value={collegeForm.location}
              onChange={(e) => setCollegeForm({ ...collegeForm, location: e.target.value })}
              required
            />
            <FormInput
              label="Password"
              type="password"
              placeholder="Set a password"
              value={collegeForm.password}
              onChange={(e) => setCollegeForm({ ...collegeForm, password: e.target.value })}
              required
            />
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Adding...' : '➕ Add College'}
            </Button>
          </form>
        </Card>

        {/* Delete College Form */}
        <Card header={<h3 style={{ margin: 0 }}>🗑️ Delete College</h3>}>
          <form onSubmit={handleDeleteCollege} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
            <FormInput
              label="College ID"
              type="text"
              placeholder="Enter college ID to delete"
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              required
            />
            <p className="text-secondary" style={{ fontSize: 'var(--font-size-sm)', marginTop: '0' }}>
              ⚠️ This action cannot be undone. Please enter the college ID carefully.
            </p>
            <Button type="submit" variant="danger" disabled={loading}>
              {loading ? 'Deleting...' : '🗑️ Delete College'}
            </Button>
          </form>
        </Card>
      </div>

      {/* Info Card */}
      <Card header={<h3 style={{ margin: 0 }}>ℹ️ Information</h3>}>
        <p className="text-secondary">
          Use this panel to manage colleges in the system. You can add new colleges or remove existing ones. Each college will have its own login credentials and can manage its departments and teachers.
        </p>
      </Card>
    </DashboardLayout>
  );
};

export default AdminDashboard;