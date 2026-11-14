import React, { useState } from 'react'
import { useNavigate } from "react-router"
import { useInterview } from "../hooks/useInterview.js"
import Navbar from "../components/Navbar.jsx"
import "../style/home.css"

const Home = () => {

  const navigate = useNavigate();
  const { generateResume ,generateReport } = useInterview();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");

  const [action, setAction] = useState(null);       // null, "plan" ya "resume": kaun sa button chal raha hai
  const busy = action !== null;

const handleGeneratePlan = async () => {
  setError("");

  if (!jobDescription.trim()) {
    return setError("Job description is required");
  }
  if (!resume && !selfDescription.trim()) {
    return setError("Add a resume or a self-description to generate your plan");
  }

  setAction("plan");
  try {
    const report = await generateReport({ jobDescription, selfDescription, resume });
    navigate(`/interview/${report._id}`);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Failed to generate interview report");
  } finally {
    setAction(null);
  }
};

const handleGenerateResume = async () => {
  setError("");

  if (!jobDescription.trim()) {
    return setError("Job description is required");
  }
  if (!resume) {
    return setError("Upload your resume (PDF) to generate an ATS-friendly resume");
  }

  setAction("resume");
  try {
    const data = await generateResume({ jobDescription, selfDescription, resume });
    navigate("/resume", { state: { resume: data } });
  } catch (err) {
    setError(err instanceof Error ? err.message : "Failed to generate resume");
  } finally {
    setAction(null);
  }
};
  return (
    <main className="home">
      <Navbar />

      <section className="home-content">
        <p className="eyebrow">CAREER PREPARATION</p>
        <h1>Prepare for your next opportunity</h1>
        <p className="home-description">
          Enter a job description and your background to create a personalised interview preparation plan or an ATS-friendly resume.
        </p>

        <div className="interview-card">
          <h2>Create your preparation plan or ATS resume</h2>
          <p className="card-description">Add the job description and your profile details to get started.</p>

          <div className="job-section">
            <div className="field-heading">
              <label htmlFor="jobDescription">Job description <span>*</span></label>
              <small>Required</small>
            </div>
            <textarea name="jobDescription" id="jobDescription" value={jobDescription} onChange={(e)=> setJobDescription(e.target.value)} placeholder="Paste the job description here..."></textarea>
          </div>

          <div className="profile-section">
            <h3>Profile inputs</h3>
            <div className="profile-note">
              <span className="info-icon">!</span>
              <div>
                <strong>Add your resume or self-description to personalise your results.</strong>
                <small>A resume is required for an ATS resume. Both inputs improve your interview plan.</small>
              </div>
            </div>
            <div className="profile-fields">
              <div className="resume-field">
                <label htmlFor="resume">Resume</label>
                <label className="file-label" htmlFor="resume">
                  <svg className="upload-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3" /></svg>
                  <strong>Choose a file</strong> 
                  <small>PDF · Up to 3 MB</small>
                </label>
                <input hidden type="file" name="resume" id="resume" accept=".pdf,application/pdf"
                onChange={(e)=>{
                  const file=e.target.files[0];
                  if (!file) {
                    setResume(null);
                    return;
                  }
                  if (file.type !== "application/pdf") {
                    setResume(null);
                    return setError("Only PDF files are allowed");
                  }
                  if(file.size>3*1024*1024){
                    setResume(null);
                    setError("File size exceeds 3 MB");
                    return;
                  }
                  setError("");
                  setResume(file);
                }} />
                {resume && <p> Selected: {resume.name}</p>}
              </div>
              <div className="description-field">
                <label htmlFor="selfDescription">Self-description</label>
                <textarea name="selfDescription" id="selfDescription" value={selfDescription} onChange={(e)=>{setSelfDescription(e.target.value)}} placeholder="Tell us about your experience, key skills and the areas you'd like to improve..."></textarea>
              </div>
            </div>
          </div>


          {error && <p className="form-error" role="alert">{error}</p>}

        <div className="action-row">
          <button className="generate-button ats-button" type="button" onClick={handleGenerateResume} disabled={busy}>
            {action === "resume" ? "Generating resume..." :  <>Generate ATS resume <span>→</span></>}
          </button>

          <button className="generate-button" type="button" onClick={handleGeneratePlan} disabled={busy}>
            {action === "plan" ? "Generating..." : <>Generate preparation plan <span>→</span></>}
          </button>
        </div>
        </div>
      </section>
    </main>
  )
}

export default Home
