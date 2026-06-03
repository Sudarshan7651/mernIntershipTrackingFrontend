import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    logoutUser,
    addDepartment,
    deleteDepartment,
    getDepartments,
    getHodTeachers,
    pendingStudentsApprovals,
    handleApproveStudent as approveStudentRequest
} from '../../services/authService';

export default function CollegeDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [departmentForm, setDepartmentForm] = useState({ name: '', code: '', hod: '', collegeId: '' });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [hodOptions, setHodOptions] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [pendingStudents, setPendingStudents] = useState([]);

    const loadDepartments = async () => {
        if (!user?._id) return;

        try {
            const response = await getDepartments(user._id);
            setDepartments(response.data || []);
        } catch (error) {
            setMessage(error.message || 'Failed to load departments');
        }
    };

    const loadPendingStudentsApprovals = async () => {
        if (!user?._id) return;

        try {
            const response = await pendingStudentsApprovals(user._id);
            setPendingStudents(response.data || []);
        } catch (error) {
            setMessage(error.message || 'Failed to load pending student approvals');
        }
    };

    useEffect(() => {
        const loadOptions = async () => {
            try {
                const hodResponse = await getHodTeachers();
                setHodOptions(hodResponse.data || []);

                if (user?._id) {
                    setDepartmentForm((prev) => ({ ...prev, collegeId: user._id }));
                }

                await loadDepartments();
                await loadPendingStudentsApprovals();
            } catch (error) {
                setMessage(error.message || 'Failed to load college and HOD options');
            }
        };

        loadOptions();
    }, [user]);

    //logout function
    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.warn('Logout failed', error);
        }
        logout();
        navigate('/college-login');
    };

    const handleAddDepartment = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const response = await addDepartment(departmentForm);
            setMessage(response.message || 'Department added successfully');
            setDepartmentForm({
                name: '',
                code: '',
                hod: '',
                collegeId: user?._id || '',
            });
            await loadDepartments();
            setShowAddForm(false);
        } catch (error) {
            setMessage(error.message || 'Failed to add department');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteDepartment = async (departmentId) => {
        setLoading(true);
        setMessage('');
        try {
            const response = await deleteDepartment(departmentId);
            setMessage(response.message || 'Department deleted successfully');
            await loadDepartments();
        } catch (error) {
            setMessage(error.message || 'Failed to delete department');
        } finally {
            setLoading(false);
        }
    };

    const handleApproveStudent = async (studentId) => {
        setLoading(true);
        setMessage('');

        try {
            const response = await approveStudentRequest(studentId);
            setMessage(response?.message || 'Student approved successfully');
            await loadPendingStudentsApprovals();
        } catch (error) {
            setMessage(error?.message || 'Failed to approve student');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="page-shell">
            <section className="dashboard-card max-w-6xl rounded-3xl p-8 md:p-10" style={{ display: 'grid', gap: '1rem' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                    <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-sky-200">College Panel</p>
                        <h1 className="text-3xl font-bold text-white">College Dashboard</h1>
                        <p className="text-slate-300">Welcome, {user?.name || 'College'}.</p>
                    </div>
                    <button onClick={handleLogout} className="w-auto px-4">Logout</button>
                </header>

                <p><strong>College:</strong> {user?.name || 'College account'}</p>
                {message && <div className="success-box">{message}</div>}

                <div style={{ display: 'grid', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                        <h2 style={{ margin: 0 }}>Departments</h2>
                        <button type="button" onClick={() => setShowAddForm((prev) => !prev)}>
                            {showAddForm ? 'Cancel' : 'Add New Department'}
                        </button>
                    </div>

                    {showAddForm && (
                        <form onSubmit={handleAddDepartment} className="auth-form">
                            <h3>Add Department</h3>
                            <input placeholder="Department Name" value={departmentForm.name} onChange={(e) => setDepartmentForm({ ...departmentForm, name: e.target.value })} required />
                            <input placeholder="Department Code" value={departmentForm.code} onChange={(e) => setDepartmentForm({ ...departmentForm, code: e.target.value })} required />

                            <label>
                                HOD
                                <select value={departmentForm.hod} onChange={(e) => setDepartmentForm({ ...departmentForm, hod: e.target.value })} required>
                                    <option value="">Select HOD</option>
                                    {hodOptions.map((hod) => (
                                        <option key={hod._id} value={hod._id}>{hod.name} ({hod.email})</option>
                                    ))}
                                </select>
                            </label>

                            <input type="hidden" name="collegeId" value={departmentForm.collegeId} />
                            <button type="submit" disabled={loading}>{loading ? 'Saving…' : 'Save Department'}</button>
                        </form>
                    )}

                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                        {departments.length === 0 ? (
                            <p>No departments found for this college yet.</p>
                        ) : (
                            departments.map((department) => (
                                <article key={department._id} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 0.25rem' }}>{department.name}</h3>
                                        <p style={{ margin: 0 }}>Code: {department.code}</p>
                                        <p style={{ margin: '0.25rem 0 0' }}>HOD: {department.hod?.name || 'Not assigned'}</p>
                                    </div>
                                    <button type="button" onClick={() => handleDeleteDepartment(department._id)} disabled={loading}>Delete</button>
                                </article>
                            ))
                        )}
                    </div>
                </div>

                <div>
                    <h2 style={{ margin: '1rem 0 0.5rem' }}>Pending Student Approvals</h2>
                    {pendingStudents.length === 0 ? (
                        <p>No pending student approvals found.</p>
                    ) : (
                        pendingStudents.map((student) => (
                            <article key={student._id} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                                <div>
                                    <h3 style={{ margin: '0 0 0.25rem' }}>{student.name}</h3>
                                    <p style={{ margin: 0 }}>Email: {student.email}</p>
                                </div>
                                <button type="button" onClick={() => handleApproveStudent(student._id)} disabled={loading}>Approve</button>
                            </article>
                        ))
                    )}
                </div>
            </section>
        </main>
    );
}
