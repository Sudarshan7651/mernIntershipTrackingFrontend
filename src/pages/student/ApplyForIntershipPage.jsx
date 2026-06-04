import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { applyforInternship } from "../../services/authService";
import { DashboardLayout, DashboardSidebar, DashboardHeader } from "../../components/layout";
import { Card, Button, Alert } from "../../components/common";
import { FormInput, FormSelect, FormTextarea } from "../../components/forms";

function ApplyForInternshipPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const userId = user?._id;

  const [formData, setFormData] = useState({
    companyName: "",
    location: "",
    role: "",
    workMode: "Remote",
    stipend: "",
    startDate: "",
    endDate: "",
    description: "",
    offerLetterUrl: null,
    studentId: userId
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    
    const formDataToSend = new FormData();
    formDataToSend.append('studentId', userId);
    formDataToSend.append('companyName', formData.companyName);
    formDataToSend.append('location', formData.location);
    formDataToSend.append('role', formData.role);
    formDataToSend.append('workMode', formData.workMode);
    formDataToSend.append('stipend', Number(formData.stipend) || 0);
    formDataToSend.append('startDate', formData.startDate);
    formDataToSend.append('endDate', formData.endDate);
    formDataToSend.append('description', formData.description);
    
    if (formData.offerLetterUrl) {
      formDataToSend.append('offerLetterUrl', formData.offerLetterUrl);
    }

    try {
      await applyforInternship(formDataToSend);
      setSuccess("Internship Application Submitted Successfully!");
      setTimeout(() => navigate('/student-dashboard'), 2000);
    } catch (err) {
      setError(err.message || "Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'profile', label: '👤 My Profile', icon: '👤' },
    { id: 'diary', label: '📖 Daily Diary', icon: '📖' },
    { id: 'announcements', label: '📢 Announcements', icon: '📢' },
  ];

  const handleSidebarClick = (id) => {
    if (id === 'dashboard') navigate('/student-dashboard');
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
          variant="secondary"
          className="btn-block"
          onClick={() => navigate('/student-dashboard')}
        >
          ← Back to Dashboard
        </Button>
      }
    />
  );

  const header = (
    <DashboardHeader
      title="Apply for Internship"
      subtitle="Share your internship details and attach your offer letter"
      userInfo={{
        name: user?.name || 'Student',
        role: 'Student',
        avatar: '👤'
      }}
    />
  );

  return (
    <DashboardLayout sidebar={sidebar} header={header}>
      {error && <Alert type="error" title="Error" children={error} />}
      {success && <Alert type="success" title="Success" children={success} />}

      {/* Student Information Card */}
      <Card header={<h3 style={{ margin: 0 }}>Your Information</h3>}>
        <div className="grid-2">
          <FormInput
            label="Full Name"
            type="text"
            value={user?.name}
            disabled
          />
          <FormInput
            label="Email"
            type="email"
            value={user?.email}
            disabled
          />
        </div>
      </Card>

      {/* Application Form Card */}
      <Card header={<h3 style={{ margin: 0 }}>Internship Details</h3>}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          <div className="grid-2">
            <FormInput
              label="Company Name"
              type="text"
              placeholder="Enter company name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
            <FormInput
              label="Company Location"
              type="text"
              placeholder="Enter company location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-2">
            <FormInput
              label="Internship Role"
              type="text"
              placeholder="e.g., Software Engineer, Data Analyst"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            />
            <FormSelect
              label="Work Mode"
              name="workMode"
              options={[
                { value: 'Remote', label: 'Remote' },
                { value: 'Hybrid', label: 'Hybrid' },
                { value: 'Onsite', label: 'Onsite' }
              ]}
              value={formData.workMode}
              onChange={handleChange}
            />
          </div>

          <div className="grid-2">
            <FormInput
              label="Stipend (₹)"
              type="number"
              placeholder="Enter monthly stipend"
              name="stipend"
              value={formData.stipend}
              onChange={handleChange}
            />
            <div></div>
          </div>

          <div className="grid-2">
            <FormInput
              label="Start Date"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
            <FormInput
              label="End Date"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>

          <FormTextarea
            label="Internship Description"
            placeholder="Describe the role, responsibilities, and learning goals..."
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
          />

          <div className="form-group">
            <label className="form-label required">Offer Letter (PDF/JPG/PNG)</label>
            <input
              type="file"
              name="offerLetterUrl"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleChange}
              required
              style={{
                padding: 'var(--spacing-md)',
                border: '2px dashed var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'flex-end' }}>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/student-dashboard')}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
}

export default ApplyForInternshipPage;
