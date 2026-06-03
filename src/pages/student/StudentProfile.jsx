import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';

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

  return (
    <main className="student-dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2>Student Dashboard</h2>
        </div>

        <nav className="sidebar-nav">
          <Link to="/student-dashboard" className="sidebar-link">Dashboard</Link>
          <button type="button" className="sidebar-link">Daily Diary</button>
          <button type="button" className="sidebar-link">Announcement</button>
        </nav>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
            <p className="text-sm text-slate-600 mt-1">
              View and manage your student account information.
            </p>
          </div>
          <div className="header-actions">
            <button type="button" className="profile-pill">
              <span className="profile-icon">👤</span>
              <span>{user?.name?.split(' ')[0] || 'Profile'}</span>
            </button>
            <button type="button" className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-3">Account details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-lg p-4">
                <p className="text-slate-500 text-sm">Name</p>
                <p className="font-medium mt-1">{user?.name || 'Not available'}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-4">
                <p className="text-slate-500 text-sm">Email</p>
                <p className="font-medium mt-1">{user?.email || 'Not available'}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-4">
                <p className="text-slate-500 text-sm">Role</p>
                <p className="font-medium mt-1">{user?.role || 'Student'}</p>
              </div>
              <div className="border border-slate-200 rounded-lg p-4">
                <p className="text-slate-500 text-sm">Status</p>
                <span className="inline-flex mt-1 px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="font-semibold mb-4">Profile actions</h2>
              <div className="space-y-3">
                <Link to="/student-dashboard" className="sidebar-link w-full inline-flex justify-center">
                  Back to Dashboard
                </Link>
                <button
                  type="button"
                  className="logout-button w-full"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="font-semibold mb-4">Profile summary</h2>
              <p className="text-slate-600 leading-7">
                Keep your profile up to date and use this page to review your account information and sign out of the student portal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
