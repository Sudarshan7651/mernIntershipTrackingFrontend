import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { applyforInternship } from "../../services/authService";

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

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create FormData object to handle file upload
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

      console.log("Application Submitted");
      alert("Internship Application Submitted Successfully");
      navigate('/student-dashboard');
    } catch (error) {
      console.error(error);
      alert("Failed to submit application");
    }
  };

  return (
    <div className="page-shell">
      <div className="dashboard-card apply-card">
        <header className="page-header">
          <div>
            <p className="eyebrow">Internship Application</p>
            <h1>Apply for Internship</h1>
            <p className="text-muted">
              Share your internship details and attach your offer letter to complete the application.
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="btn secondary-btn"
              onClick={() => navigate('/student-dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </header>

        <div className="section-card">
          <div className="section-heading">
            <h2>Student Information</h2>
            <p className="section-description">
              Your profile details are pre-filled for convenience.
            </p>
          </div>

          <div className="info-grid">
            <div className="form-field">
              <label>Full Name</label>
              <input type="text" value={user.name} disabled />
            </div>
            <div className="form-field">
              <label>Email</label>
              <input type="email" value={user.email} disabled />
            </div>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="section-heading">
            <h2>Internship Details</h2>
            <p className="section-description">
              Provide the company and internship information below.
            </p>
          </div>

          <div className="field-grid">
            <div className="form-field">
              <label>Company Name *</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Company Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Internship Role *</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Work Mode *</label>
              <select
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>
            <div className="form-field">
              <label>Stipend (₹)</label>
              <input
                type="number"
                name="stipend"
                value={formData.stipend}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>End Date *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field form-field-full">
              <label>Internship Description</label>
              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the role, responsibilities, and learning goals..."
              />
            </div>
            <div className="form-field form-field-full">
              <label>Upload Offer Letter *</label>
              <input
                type="file"
                name="offerLetterUrl"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="button-row">
            <button type="submit">Submit Application</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplyForInternshipPage;
