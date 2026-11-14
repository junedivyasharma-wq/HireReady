import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import Navbar from "../components/Navbar.jsx";
import { useInterview } from "../hooks/useInterview.js";
import "../style/home.css";

const Resume = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { downloadResume } = useInterview();

  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const resume = state?.resume;

  const handleDownload = async () => {
    setError("");
    setDownloading(true);
    try {
      const blob = await downloadResume(resume);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${(resume.name || "resume").replace(/[^a-zA-Z0-9]+/g, "_")}_resume.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to download PDF");
    } finally {
      setDownloading(false);
    }
  };

  if (!resume) return <Navigate to="/" replace />;

  return (
    <main className="home">
      <Navbar />

      <section className="home-content">
        <p className="eyebrow">ATS RESUME</p>
        <h1>Your resume is ready</h1>
        <p className="home-description">Tailored for: {resume.title}</p>
        <p className="home-description">
          Download it and read it once before you use it. This resume is not saved,
          so download it before you leave this page.
        </p>

        <div className="interview-card resume-card">
          <h2>ATS resume</h2>
          <p className="card-description">Your tailored resume is ready to download.</p>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="action-row">
            <button className="secondary-button" type="button" onClick={() => navigate("/")}>
              ← Back
            </button>
            <button className="generate-button" type="button" onClick={handleDownload} disabled={downloading}>
              {downloading ? "Preparing PDF..." :  <>Download pdf<span>→</span></>}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Resume;