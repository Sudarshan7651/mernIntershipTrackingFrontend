import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button } from '../../components/common';

export default function TeacherDashboard() {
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
    { id: 'approvals', label: '✅ students', icon: '✅' },
    { id: 'students', label: '👥 Students', icon: '👥' },
    { id: 'reports', label: '📄 Reports', icon: '📄' },
  ];

  const handleSidebarClick = (id) => {
    // Navigation can be added later
  };

  const sidebar = (
    <DashboardSidebar
      items={sidebarItems}
      activeItem="dashboard"
      onItemClick={handleSidebarClick}
      brandName="Teacher Portal"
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
      title={`Welcome, ${user?.name || 'Teacher'}`}
      subtitle="Manage student approvals and internship activity"
      userInfo={{
        name: user?.name || 'Teacher',
        role: 'Teacher',
        avatar: '👨‍🏫'
      }}
    />
  );

  return (
    <DashboardLayout sidebar={sidebar} header={header}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--spacing-lg)' }}>
        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>⏳</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Pending Approvals</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            Students awaiting your approval for internship applications
          </p>
          <Button variant="primary" disabled>
            View Pending (Coming Soon)
          </Button>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>📅</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Upcoming Reviews</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            Scheduled internship reviews and check-ins
          </p>
          <Button variant="primary" disabled>
            View Reviews (Coming Soon)
          </Button>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>📊</div>
          <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Statistics</h3>
          <p className="text-secondary" style={{ marginBottom: 'var(--spacing-lg)' }}>
            View overall internship statistics and reports
          </p>
          <Button variant="primary" disabled>
            View Stats (Coming Soon)
          </Button>
        </Card>
      </div>
    </DashboardLayout>
  );
}
