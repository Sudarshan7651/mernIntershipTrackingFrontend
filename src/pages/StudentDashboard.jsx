import { Link, useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();

  const handleApplyForInternship = () => {
    navigate('/apply-internship');
  }

  return (
    <main className="student-dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2 className="text-white">Student Dashboard</h2>
        </div>

        <nav className="sidebar-nav">
          <button type="button" className="sidebar-link active">Dashboard</button>
          <button type="button" className="sidebar-link">Daily Diary</button>
          <button type="button" className="sidebar-link">Announcement</button>
        </nav>
      </aside>

      <section className="dashboard-main text-white">
        <header className="dashboard-header rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-200">Student Panel</p>
            <h1 className="text-3xl font-bold text-white">Welcome, Rahul Sharma</h1>
            <p className="mt-1 text-slate-300">Manage your internship activities from one dashboard.</p>
          </div>
          <div className="header-actions">
            <Link to="/student-profile" className="profile-pill text-slate-100">
              <span className="profile-icon">👤</span>
              <span>Rahul</span>
            </Link>
            <button type="button" className="logout-button w-auto px-4">Logout</button>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <button type="button" 
          onClick={handleApplyForInternship}
          >
          Apply for Internship  
        </button>
        </div>
      </section>
    </main>
  );
}
