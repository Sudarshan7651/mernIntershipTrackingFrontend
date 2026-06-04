import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';
import {
  logoutUser,
  pendingStudentsApprovals,
  handleApproveStudent as approveStudentRequest
} from '../../services/authService';

export default function CollegeStudents() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [pendingStudents, setPendingStudents] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    loadPendingStudentsApprovals();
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
      activeItem="students"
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
      title="Student Approvals"
      subtitle={`Approve pending students for ${user?.name}`}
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

      {/* Pending Approvals Section */}
      <Card header={<h3 style={{ margin: 0 }}>✅ Pending Student Approvals</h3>}>
        {pendingStudents.length === 0 ? (
          <p className="text-muted">No pending student approvals at this time.</p>
        ) : (
          <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
            {pendingStudents.map((student) => (
              <div key={student._id} style={{ padding: 'var(--spacing-lg)', border: '1px solid rgba(148, 163, 184, 0.2)', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--spacing-md)', background: 'rgba(30, 41, 59, 0.4)' }}>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--dark-text)' }}>{student.name}</h4>
                  <p className="text-muted" style={{ margin: 'var(--spacing-sm) 0 0' }}>Email: <strong>{student.email}</strong></p>
                  {student.department && (
                    <p className="text-muted" style={{ margin: 'var(--spacing-sm) 0 0' }}>Department: <strong>{student.department}</strong></p>
                  )}
                </div>
                <Button
                  variant="success"
                  onClick={() => handleApproveStudent(student._id)}
                  disabled={loading}
                >
                  ✓ Approve
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}