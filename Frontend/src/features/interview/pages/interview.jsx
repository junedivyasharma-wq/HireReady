import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useInterview } from "../hooks/useInterview.js";
import Navbar from "../components/Navbar.jsx";
import "../style/interview.css";

const Interview = () => {
  const { interviewId } = useParams();
  const { report, loading, getReportById } = useInterview();
  const [error, setError] = useState("");

  useEffect(() => {
  if (report && report._id === interviewId) return;

  setError("");
  getReportById(interviewId).catch((err) => setError(err.message));
}, [interviewId]);

  if (error) {
    return (
      <main className="interview-page">
        <Navbar />
        <p className="interview-state interview-error" role="alert">{error}</p>
      </main>
    );
  }
  if (loading || !report || report._id !== interviewId) {
    return (
      <main className="interview-page">
        <Navbar />
        <p className="interview-state">Loading your preparation...</p>
      </main>
    );
  }

  return (
    <main className="interview-page">
      <Navbar />
      <div className="interview-content">
        <p className="eyebrow">YOUR PREPARATION</p>
        <h1>{report.title}</h1>
        <p className="interview-description">
          Review your tailored interview questions, focus areas, and preparation plan.
        </p>

        <section className="score-card" aria-label="Interview match score">
          <div>
            <p className="section-label">INTERVIEW MATCH</p>
            <h2>{report.matchScore}<span>/100</span></h2>
            <p className="score-message">Use this report to focus your preparation where it matters most.</p>
          </div>
          <div className="score-ring" style={{ "--score": `${report.matchScore}%` }}>
            <strong>{report.matchScore}</strong>
            <span>match</span>
          </div>
        </section>

        <div className="report-grid">
          <div className="report-main">
            <section className="report-section">
              <div className="section-heading">
                <p className="section-label">TECHNICAL</p>
                <h2>Technical questions</h2>
              </div>
              <div className="question-list">
                {report.technicalQuestions.map((q, i) => (
                  <article className="question-card" key={i}>
                    <span className="question-number">0{i + 1}</span>
                    <div>
                      <h3>{q.question}</h3>
                      <p><strong>Why they ask</strong>{q.intention}</p>
                      <p><strong>How to answer</strong>{q.answer}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="report-section">
              <div className="section-heading">
                <p className="section-label">BEHAVIOURAL</p>
                <h2>Behavioral questions</h2>
              </div>
              <div className="question-list">
                {report.behavioralQuestions.map((q, i) => (
                  <article className="question-card" key={i}>
                    <span className="question-number">0{i + 1}</span>
                    <div>
                      <h3>{q.question}</h3>
                      <p><strong>Why they ask</strong>{q.intention}</p>
                      <p><strong>How to answer</strong>{q.answer}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="report-sidebar">
            <section className="sidebar-card">
              <p className="section-label">FOCUS AREAS</p>
              <h2>Skill gaps</h2>
              <ul className="skill-list">
                {report.skillGaps.map((s, i) => (
                  <li key={i}>
                    <span>{s.skill}</span>
                    <span className={`severity severity-${s.severity.toLowerCase()}`}>{s.severity}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sidebar-card plan-card">
              <p className="section-label">NEXT STEPS</p>
              <h2>Preparation plan</h2>
              <div className="plan-list">
                {report.preparationPlan.map((d) => (
                  <div className="plan-day" key={d.day}>
                    <span className="day-number">{d.day}</span>
                    <div>
                      <h3>{d.focus}</h3>
                      <ul>
                        {d.tasks.map((t, i) => <li key={i}>{t}</li>)}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Interview;