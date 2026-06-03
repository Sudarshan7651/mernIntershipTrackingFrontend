import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';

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

  return (
    <main className="page-shell">
      <section className="dashboard-card max-w-5xl rounded-3xl p-8 md:p-10">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-200">Teacher Panel</p>
            <h1 className="text-3xl font-bold text-white">Teacher Dashboard</h1>
            <p className="text-slate-300">Hello, {user?.name || 'Teacher'} — manage student approvals and internship activity.</p>
          </div>
          <button onClick={handleLogout} className="w-auto px-4">Logout</button>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 text-slate-100">Students awaiting approval</article>
          <article className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 text-slate-100">Upcoming internship reviews</article>
        </div>
      </section>
    </main>
  );
}
