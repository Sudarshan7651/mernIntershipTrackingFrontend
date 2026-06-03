import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addCollege, deleteCollege, logoutUser } from '../../services/authService';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collegeForm, setCollegeForm] = useState({ name: '', email: '', password: '', code: '', location: '' });
  const [collegeId, setCollegeId] = useState('');
  const [message, setMessage] = useState('');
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
    try {
      const response = await addCollege(collegeForm);
      setMessage(response.message || 'College added successfully');
      setCollegeForm({ name: '', email: '', password: '', code: '', location: '' });
    } catch (error) {
      setMessage(error.message || 'Failed to add college');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollege = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const response = await deleteCollege(collegeId);
      setMessage(response.message || 'College deleted successfully');
      setCollegeId('');
    } catch (error) {
      setMessage(error.message || 'Failed to delete college');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="dashboard-card max-w-6xl rounded-3xl p-8 md:p-10" style={{ display: 'grid', gap: '1rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-200">Admin Panel</p>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-300">Welcome, {user?.name || 'Admin'} — manage colleges and remove them when needed.</p>
          </div>
          <button onClick={handleLogout} className="w-auto px-4">Logout</button>
        </header>

        <p className="text-slate-200"><strong>College management:</strong> add colleges and remove them when needed.</p>
        {message && <div className="success-box">{message}</div>}

        <div className="grid gap-4 md:grid-cols-2">
          <form onSubmit={handleAddCollege} className="auth-form rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
            <h2>Add College</h2>
            <input placeholder="College Name" value={collegeForm.name} onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })} required />
            <input type="email" placeholder="College Email" value={collegeForm.email} onChange={(e) => setCollegeForm({ ...collegeForm, email: e.target.value })} required />
            <input type="password" placeholder="Password" value={collegeForm.password} onChange={(e) => setCollegeForm({ ...collegeForm, password: e.target.value })} required />
            <input placeholder="College Code" value={collegeForm.code} onChange={(e) => setCollegeForm({ ...collegeForm, code: e.target.value })} required />
            <input placeholder="Location" value={collegeForm.location} onChange={(e) => setCollegeForm({ ...collegeForm, location: e.target.value })} required />
            <button type="submit" disabled={loading}>{loading ? 'Saving…' : 'Add College'}</button>
          </form>

          <form onSubmit={handleDeleteCollege} className="auth-form rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
            <h2>Delete College</h2>
            <input placeholder="College ID" value={collegeId} onChange={(e) => setCollegeId(e.target.value)} required />
            <button type="submit" disabled={loading}>{loading ? 'Deleting…' : 'Delete College'}</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;