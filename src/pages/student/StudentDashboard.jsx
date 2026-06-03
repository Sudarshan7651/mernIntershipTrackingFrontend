import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";
import { alreadyApplied, internshipDetails as getInternshipDetails } from "../../services/authService";
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isApplied, setIsApplied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [internshipDetails, setInternshipDetails] = useState(null);

  const userName = user?.name || 'Student';

  useEffect(() => {
    const checkApplicationStatus = async () => {
      try {
        const response = await alreadyApplied();
        setIsApplied(response.data.isApplied);
        const internshipDetailsResponse = await getInternshipDetails();
        setInternshipDetails(internshipDetailsResponse.data);

      } catch (error) {
        console.error("Failed to check internship status:", error);
      } finally {
        setLoading(false);
      }
    };

    checkApplicationStatus();
  }, []);

  const handleApplyForInternship = () => {
    if (!isApplied) {
      navigate('/apply-internship');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();

    } catch (error) {
      console.error("Failed to logout:", error);
    }
  }


  return (
    <main className="student-dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2 className="text-white">Student Dashboard</h2>
        </div>

        <nav className="sidebar-nav">
          <button type="button" className="sidebar-link active">
            Dashboard
          </button>

          <button type="button" className="sidebar-link">
            Daily Diary
          </button>

          <button type="button" className="sidebar-link">
            Announcement
          </button>
        </nav>
      </aside>

      <section className="dashboard-main text-white">
        <header className="dashboard-header rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-200">
              Student Panel
            </p>

            <h1 className="text-3xl font-bold text-white">
              Welcome, {userName}
            </h1>

            <p className="mt-1 text-slate-300">
              Manage your internship activities from one dashboard.
            </p>
          </div>

          <div className="header-actions">
            <Link
              to="/student-profile"
              className="profile-pill text-slate-100"
            >
              <span className="profile-icon">👤</span>
              <span>{userName}</span>
            </Link>

            <button
              type="button"
              className="logout-button w-auto px-4"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <button type="button" disabled>
              Checking Status...
            </button>
          ) : (
            <button
              type="button"
              onClick={handleApplyForInternship}
              disabled={isApplied}
            >
              {isApplied
                ? "Internship Already Applied"
                : "Apply for Internship"}
            </button>
          )}
        </div>

        {/* Internship Details */}
        {isApplied && internshipDetails && (
          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl backdrop-blur">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Internship Details
                </h2>
                <p className="text-slate-400">
                  Your currently registered internship
                </p>
              </div>

              <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400">
                Active
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Company Name</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {internshipDetails.companyName}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Role</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {internshipDetails.role}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Location</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {internshipDetails.location}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Work Mode</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {internshipDetails.workMode}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Stipend</p>
                <p className="mt-1 text-lg font-semibold text-emerald-400">
                  ₹ {internshipDetails.stipend}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Duration</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {internshipDetails.startDate
                    ? new Date(
                      internshipDetails.startDate
                    ).toLocaleDateString()
                    : "N/A"}
                  {"  "}→{"  "}
                  {internshipDetails.endDate
                    ? new Date(
                      internshipDetails.endDate
                    ).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-slate-800 p-5">
              <p className="mb-2 text-sm text-slate-400">
                Internship Description
              </p>

              <p className="leading-relaxed text-slate-200">
                {internshipDetails.description}
              </p>
            </div>

            {internshipDetails.offerLetterUrl && (
              <div className="mt-6">
                <a
                  href={internshipDetails.offerLetterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg bg-sky-600 px-5 py-3 font-medium text-white transition hover:bg-sky-700"
                >
                  📄 View Offer Letter
                </a>
              </div>
            )}
          </div>
        )}

      </section>
    </main>
  );
}






