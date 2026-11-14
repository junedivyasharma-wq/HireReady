import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../../interview/components/Navbar.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useInterview } from "../../interview/hooks/useInterview.js";
import "../../interview/style/profile.css";

const formatDate = (date) => new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
}).format(new Date(date));

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { loading, reports, getReports } = useInterview();
  const [error, setError] = useState("");

  useEffect(() => {
    getReports().catch((err) => setError(err.message));
  }, []);

  return (
    <main className="profile-page">
      <Navbar />
      <div className="profile-content">
        <p className="eyebrow">MY ACCOUNT</p>
        <h1>Profile</h1>
        <p className="profile-description">
          Your account details and interview preparation history.
        </p>

        <section className="profile-card profile-details">
          <div className="profile-avatar" aria-hidden="true">
            {(user?.username || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="section-label">ACCOUNT DETAILS</p>
            <h2>{user?.username}</h2>
            <p>{user?.email}</p>
          </div>
        </section>

        <section className="profile-reports">
          <div className="profile-section-heading">
            <div>
              <p className="section-label">YOUR ACTIVITY</p>
              <h2>Interview reports</h2>
            </div>
            {reports.length > 0 && <span>{reports.length} {reports.length === 1 ? "report" : "reports"}</span>}
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}
          {loading && <p className="profile-state">Loading your reports...</p>}
          {!loading && !error && reports.length === 0 && (
            <div className="profile-card profile-empty">
              <h3>No interview reports yet</h3>
              <p>Generate your first preparation plan to see it here.</p>
              <button type="button" className="generate-button" onClick={() => navigate("/")}>
                Start preparing <span>→</span>
              </button>
            </div>
          )}
          {!loading && !error && reports.length > 0 && (
            <div className="report-history">
              {reports.map((report) => (
                <button
                  className="report-history-card"
                  key={report._id}
                  type="button"
                  onClick={() => navigate(`/interview/${report._id}`)}
                >
                  <span className="report-history-icon" aria-hidden="true">H</span>
                  <span className="report-history-info">
                    <strong>{report.title}</strong>
                    <small>{formatDate(report.createdAt)}</small>
                  </span>
                  <span className="report-history-score">{report.matchScore}<small>/100</small></span>
                  <span className="report-history-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Profile;
