import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';
import { FormInput, FormSelect } from '../../components/forms';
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
    const [error, setError] = useState('');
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
        } catch (err) {
            setError(err.message || 'Failed to load departments');
        }
    };

    const loadPendingStudentsApprovals = async () => {
        if (!user?._id) return;
        try {
            const response = await pendingStudentsApprovals(user._id);
            setPendingStudents(response.data || []);
        } catch (err) {
            setError(err.message || 'Failed to load pending student approvals');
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
            } catch (err) {
                setError(err.message || 'Failed to load options');
            }
        };

        loadOptions();
    }, [user]);

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.warn('Logout failed', error);
        }
        logout();
        navigate('/college-login');
    };
    const handleSidebarClick = (itemId) => {
        switch (itemId) {
            case 'dashboard':
                navigate('/college-dashboard');
                break;
            case 'students':
                navigate('/college-students');
                break;
            case 'teachers':
                navigate('/college-teachers');
                break;
            case 'settings':
                // TODO: Navigate to settings page
                break;
            case 'departments':
                navigate('/college-departments');
                break;
            default:
                break;
        }
    };

    const handleAddDepartment = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');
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
        } catch (err) {
            setError(err.message || 'Failed to add department');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteDepartment = async (departmentId) => {
        setLoading(true);
        setMessage('');
        setError('');
        try {
            const response = await deleteDepartment(departmentId);
            setMessage(response.message || 'Department deleted successfully');
            await loadDepartments();
        } catch (err) {
            setError(err.message || 'Failed to delete department');
        } finally {
            setLoading(false);
        }
    };

    const handleApproveStudent = async (studentId) => {
        setLoading(true);
        setMessage('');
        setError('');
        try {
            const response = await approveStudentRequest(studentId);
            setMessage(response?.message || 'Student approved successfully');
            await loadPendingStudentsApprovals();
        } catch (err) {
            setError(err?.message || 'Failed to approve student');
        } finally {
            setLoading(false);
        }
    };

    const hodOptions_formatted = hodOptions.map((hod) => ({
        value: hod._id,
        label: `${hod.name} (${hod.email})`
    }));

    const sidebarItems = [
        { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
        { id: 'departments', label: '🏢 Departments', icon: '🏢' },
        { id: 'students', label: '✅ students', icon: '✅' },
        { id: 'teachers', label: '✅ teachers', icon: '✅' },
        { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
    ];

    const sidebar = (
        <DashboardSidebar
            items={sidebarItems}
            activeItem="dashboard"
            onItemClick={handleSidebarClick}
            brandName="College Portal"
            brandSubtitle="Department & Student Management"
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
            title="College Dashboard"
            subtitle={`Manage departments and student approvals for ${user?.name}`}
            userInfo={{
                name: user?.name || 'College',
                role: 'College Admin',
                avatar: '🏫'
            }}
        />
    );

    return (
        <DashboardLayout sidebar={sidebar} header={header}>
            {error && <Alert type="error" title="Error" children={error} />}
            {message && <Alert type="success" title="Success" children={message} />}

            {/* Departments Section */}
            <Button onClick={() => navigate('/college-departments')} variant="primary" style={{ marginBottom: 'var(--spacing-md)' }}>
                🏢 Add/View Departments
            </Button>
            <Button onClick={() => navigate('/students-departments')} variant="primary" style={{ marginBottom: 'var(--spacing-md)' }}>
                🎓 View Students
            </Button>

            <Button onClick={() => navigate('/college-teachers')} variant="primary" style={{ marginBottom: 'var(--spacing-md)' }}>
                🎓 View Teachers
            </Button>

        </DashboardLayout>
    );
}       