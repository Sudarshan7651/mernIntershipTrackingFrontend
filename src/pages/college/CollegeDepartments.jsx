import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';
import { FormInput, FormSelect } from '../../components/forms';
import {
  logoutUser,
  addDepartment,
  deleteDepartment,
  getDepartments,
  getHodTeachers
} from '../../services/authService';

export default function DepartmentsCollege() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [departmentForm, setDepartmentForm] = useState({ name: '', code: '', hod: '', collegeId: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [hodOptions, setHodOptions] = useState([]);

  const loadDepartments = async () => {
    if (!user?._id) return;
    try {
      const response = await getDepartments(user._id);
      setDepartments(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load departments');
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
        // Already on departments page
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
      activeItem="departments"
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
      title="Departments"
      subtitle={`Manage departments for ${user?.name}`}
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
      <Card header={<h3 style={{ margin: 0 }}>📋 Departments</h3>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {!showAddForm && (
            <Button
              variant="primary"
              onClick={() => setShowAddForm(true)}
            >
              ➕ Add New Department
            </Button>
          )}

          {showAddForm && (
            <Card>
              <form onSubmit={handleAddDepartment} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                <FormInput
                  label="Department Name"
                  type="text"
                  placeholder="e.g., Computer Science"
                  value={departmentForm.name}
                  onChange={(e) => setDepartmentForm({ ...departmentForm, name: e.target.value })}
                  required
                />
                <FormInput
                  label="Department Code"
                  type="text"
                  placeholder="e.g., CS101"
                  value={departmentForm.code}
                  onChange={(e) => setDepartmentForm({ ...departmentForm, code: e.target.value })}
                  required
                />
                <FormSelect
                  label="Head of Department (HOD)"
                  options={hodOptions_formatted}
                  placeholder="Select a HOD"
                  value={departmentForm.hod}
                  onChange={(e) => setDepartmentForm({ ...departmentForm, hod: e.target.value })}
                  required
                />
                <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'flex-end' }}>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowAddForm(false)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Department'}
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {departments.length === 0 ? (
            <p className="text-muted">No departments found. Click "Add New Department" to create one.</p>
          ) : (
            <div
              style={{
                overflowX: 'auto',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: 'rgba(30, 41, 59, 0.8)',
                      color: 'var(--dark-text)',
                    }}
                  >
                    <th
                      style={{
                        padding: 'var(--spacing-md)',
                        textAlign: 'left',
                      }}
                    >
                      Department Name
                    </th>

                    <th
                      style={{
                        padding: 'var(--spacing-md)',
                        textAlign: 'left',
                      }}
                    >
                      Code
                    </th>

                    <th
                      style={{
                        padding: 'var(--spacing-md)',
                        textAlign: 'left',
                      }}
                    >
                      HOD
                    </th>

                    <th
                      style={{
                        padding: 'var(--spacing-md)',
                        textAlign: 'center',
                      }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {departments.map((dept) => (
                    <tr
                      key={dept._id}
                      style={{
                        borderTop: '1px solid rgba(148, 163, 184, 0.15)',
                      }}
                    >
                      <td
                        style={{
                          padding: 'var(--spacing-md)',
                          color: 'var(--dark-text)',
                        }}
                      >
                        {dept.name}
                      </td>

                      <td
                        style={{
                          padding: 'var(--spacing-md)',
                        }}
                      >
                        {dept.code}
                      </td>

                      <td
                        style={{
                          padding: 'var(--spacing-md)',
                        }}
                      >
                        {dept.hod?.name || 'Not Assigned'}
                      </td>

                      <td
                        style={{
                          padding: 'var(--spacing-md)',
                          textAlign: 'center',
                        }}
                      >
                        <Button
                          variant="danger"
                          onClick={() => handleDeleteDepartment(dept._id)}
                          disabled={loading}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
    </DashboardLayout>
  );
}