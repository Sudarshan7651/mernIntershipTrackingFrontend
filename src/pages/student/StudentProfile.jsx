import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button } from '../../components/common';

export default function StudentProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.warn('Logout failed', error);
    }
    logout();
    navigate('/login');
  };

  const sidebarItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'profile', label: '👤 My Profile', icon: '👤' },
    { id: 'diary', label: '📖 Daily Diary', icon: '📖' },
    { id: 'announcements', label: '📢 Announcements', icon: '📢' },
  ];

  const handleSidebarClick = (id) => {
    if (id === 'dashboard') navigate('/student-dashboard');
    // Other navigation can be added later
  };

  const sidebar = (
    <DashboardSidebar
      items={sidebarItems}
      activeItem="profile"
      onItemClick={handleSidebarClick}
      brandName="Student Portal"
      brandSubtitle="Internship Management"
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
      title="Student Profile"
      subtitle="View and manage your account information"
      userInfo={{
        name: user?.name || 'Student',
        role: user?.role || 'Student',
        avatar: '👨‍🎓'
      }}
    />
  );

  return (
    <DashboardLayout sidebar={sidebar} header={header}>
      {/* Hero Profile Card */}
      <Card className="profile-hero">
        <div className="flex flex-column flex-center gap-lg">
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: 'var(--radius-full)',
            background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            color: 'white'
          }}>
            👨‍🎓
          </div>
          <div className="text-center">
            <h2 className="text-center" style={{ marginBottom: 'var(--spacing-sm)' }}>
              {user?.name || 'Student'}
            </h2>
            <p className="text-muted" style={{ marginBottom: 'var(--spacing-lg)' }}>
              {user?.email || 'No Email'}
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
              <span className="badge badge-primary">{user?.role || 'Student'}</span>
              <span className="badge badge-success">Active</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Information Grid */}
      <div className="grid-2">
        <Card header={<h3 style={{ margin: 0 }}>Full Name</h3>}>
          <p className="text-primary" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
            {user?.name || 'Not Available'}
          </p>
        </Card>

        <Card header={<h3 style={{ margin: 0 }}>Email Address</h3>}>
          <p className="text-primary" style={{ fontSize: '1.125rem', fontWeight: '600', wordBreak: 'break-all' }}>
            {user?.email || 'Not Available'}
          </p>
        </Card>

        <Card header={<h3 style={{ margin: 0 }}>Account Role</h3>}>
          <p className="text-primary" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
            {user?.role || 'Student'}
          </p>
        </Card>

        <Card header={<h3 style={{ margin: 0 }}>Account Status</h3>}>
          <span className="badge badge-success">Active</span>
        </Card>
      </div>

      {/* Action Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>🏠</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Back to Dashboard</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            Return to your internship dashboard and continue your work.
          </p>
          <Link to="/student-dashboard">
            <Button variant="primary">
              Open Dashboard →
            </Button>
          </Link>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>📝</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Edit Information</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            Update your personal information and account details.
          </p>
          <Button variant="secondary" disabled>
            Coming Soon
          </Button>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>🚪</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Logout</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            Securely sign out from your student account.
          </p>
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </Card>
      </div>

      {/* Summary Card */}
      <Card header={<h3 style={{ margin: 0 }}>Profile Information</h3>}>
        <p>
          This profile contains your registered student information. Keep your details updated to ensure smooth internship tracking, communication, and report submissions.
        </p>
      </Card>
    </DashboardLayout>
  );
}
