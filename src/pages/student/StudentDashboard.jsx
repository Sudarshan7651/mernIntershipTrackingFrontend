import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";
import { alreadyApplied, internshipDetails as getInternshipDetails, logoutUser, courseAvailable, addcourse , pursuingcourse as pursuingcourseapi} from "../../services/authService";
import { useEffect, useState } from 'react';
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isApplied, setIsApplied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [internshipDetails, setInternshipDetails] = useState(null);
  const [error, setError] = useState('');
  const [courses, setCourses] = useState([]);
  const [pursuingCourse, setPursuingCourse] = useState(null);

  const userName = user?.name || 'Student';

  useEffect(() => {
    const checkApplicationStatus = async () => {
      try {
        const response = await alreadyApplied();
        setIsApplied(response.data.isApplied);
        const internshipDetailsResponse = await getInternshipDetails();
        setInternshipDetails(internshipDetailsResponse.data);
        const coursesResponse = await courseAvailable();
        setCourses(coursesResponse.data);
        const persuingCourseResponse = await pursuingcourseapi();
        setPursuingCourse(persuingCourseResponse.data);
      } catch (error) {
        console.error("Failed to check internship status:", error);
        setError('Failed to load internship details');
      } finally {
        setLoading(false);
      }
    };

    checkApplicationStatus();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Failed to logout:", error);
    }
    logout();
    navigate('/login');
  };

  const pursuingcourse = async () => {
    try {
      const response = await pursuingcourseapi();
    } catch (error) {
      console.error("Failed to check pursuing course status:", error);
      setError('Failed to load pursuing course details');
    }
  }

  const sidebarItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'profile', label: '👤 My Profile', icon: '👤' },
    { id: 'diary', label: '📖 Daily Diary', icon: '📖' },
    { id: 'announcements', label: '📢 Announcements', icon: '📢' },
  ];

  const handleSidebarClick = (id) => {
    if (id === 'profile') navigate('/student-profile');
    // Other navigation can be added later
  };

  const HandlecourseAvailable = async () => {
    try {
      const response = await courseAvailable();
    } catch (error) {
      console.error("Failed to get course details:", error);
      setError('Failed to load course details');
    }
  };

  const HandleAddCourse = async () => {
    try {
      const courseId = document.getElementById('courseId').value;
      if (!courseId) {
        setError('Please select a course to add');
        return;
      }
      const response = await addcourse(courseId);
      console.log("Add Course Response:", response);
      if (response.data) {
        setError('');
        alert('Course added successfully');
      } else {
        setError('Failed to add course');
      }

    }
    catch (error) {
      console.error("Failed to add course:", error);
      setError('Failed to add course');
    }
  };

  const sidebar = (
    <DashboardSidebar
      items={sidebarItems}
      activeItem="dashboard"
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
      title={`Welcome, ${userName}`}
      subtitle="Manage your internship activities and track progress"
      userInfo={{
        name: userName,
        role: 'Student',
        avatar: '👤'
      }}
      actionButtons={[
        {
          label: 'My Profile',
          icon: '👤',
          onClick: () => navigate('/student-profile'),
          variant: 'secondary'
        }
      ]}
    />
  );

  if (loading) {
    return (
      <DashboardLayout sidebar={sidebar} header={header}>
        <Card>
          <p className="text-center">Loading internship details...</p>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout sidebar={sidebar} header={header}>
      {error && <Alert type="error" title="Error" children={error} />}

      {/* Application Status Section */}
      {isApplied && internshipDetails ? (
        <>
          {/* Applied Status */}
          <Alert type="success" title="Application Submitted">
            Your internship application has been submitted. You can view the details below.
          </Alert>

        {!pursuingCourse ?(
          <div>
            <form onSubmit={(e) => {
              e.preventDefault();
              HandleAddCourse();
            }} method="POST">
              <label htmlFor="courseId">Select Course:</label>
              <select id="courseId" name="courseId" required>
                <option value="">-- Choose a Course --</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.name}
                  </option>
                ))}
              </select>
              <button type="submit" className='w-20 mx-5 '>Add Course</button>
            </form>
          </div> ) : (null)}

          
          {/* Internship Details Cards */}
          <div className="grid-2">
            <Card header={<h3 style={{ margin: 0 }}>Company Information</h3>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Company Name</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{internshipDetails.companyName}</p>
                </div>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Location</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{internshipDetails.location}</p>
                </div>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Work Mode</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                    <span className="badge badge-info">{internshipDetails.workMode}</span>
                  </p>
                </div>
              </div>
            </Card>

            <Card header={<h3 style={{ margin: 0 }}>Internship Details</h3>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Role</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{internshipDetails.role}</p>
                </div>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Stipend</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                    ₹{internshipDetails.stipend?.toLocaleString() || 'Not specified'}
                  </p>
                </div>
              </div>
            </Card>

            <Card header={<h3 style={{ margin: 0 }}>Duration</h3>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Start Date</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                    {new Date(internshipDetails.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>End Date</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                    {new Date(internshipDetails.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>

            <Card header={<h3 style={{ margin: 0 }}>Status</h3>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div>
                  <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)' }}>Approval Status</p>
                  <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>
                    <span className="badge badge-info">Pending Approval</span>
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {internshipDetails.description && (
            <Card header={<h3 style={{ margin: 0 }}>Description</h3>}>
              <p>{internshipDetails.description}</p>
            </Card>
          )}
        </>
      ) : (
        <>
          {/* No Application Status */}
          <Alert type="info" title="No Application Yet">
            You haven't applied for an internship yet. Click the button below to get started.
          </Alert>

          <Card>
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-lg)' }}>📝</div>
              <h3>Ready to apply for an internship?</h3>
              <p className="text-secondary mb-lg">
                Submit your internship details and offer letter to get started.
              </p>
              <Button
                variant="primary"
                onClick={() => navigate('/apply-internship')}
              >
                Start Application →
              </Button>
            </div>
          </Card>
        </>
      )}

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)' }}>
        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>📋</div>
          <h4>Daily Diary</h4>
          <p className="text-secondary mb-lg">
            Track your daily activities and progress.
          </p>
          <Button variant="secondary" disabled>
            Coming Soon
          </Button>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>📢</div>
          <h4>Announcements</h4>
          <p className="text-secondary mb-lg">
            Stay updated with important announcements.
          </p>
          <Button variant="secondary" disabled>
            Coming Soon
          </Button>
        </Card>

        <Card>
          <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>👤</div>
          <h4>My Profile</h4>
          <p className="text-secondary mb-lg">
            View and manage your account information.
          </p>
          <Button
            variant="secondary"
            onClick={() => navigate('/student-profile')}
          >
            View Profile →
          </Button>
        </Card>
      </div>
    </DashboardLayout>
  );
}






