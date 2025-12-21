import { useState } from "react";
import axios from "axios";
import "./AtsChecker.css";

export default function AtsChecker() {
  const [jdText, setJdText] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    // ✅ JD VALIDATION
    if (!jdText || jdText.length < 100) {
      setError("Please paste a proper Job Description (at least 100 characters)");
      return;
    }

    if (!file) {
      setError("Please upload your resume (PDF or DOCX)");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jd_text", jdText);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/ats/score",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || "ATS check failed");
    }

    setLoading(false);
  };

  return (
    <div className="ats-container">
      <div className="ats-card">

        <h1>ATS Resume Checker</h1>
        <p className="subtitle">
          Paste the job description and check resume compatibility
        </p>

        {/* ===== FORM ===== */}
        <form className="ats-form" onSubmit={handleSubmit}>

          <textarea
            className="jd-textarea"
            placeholder="Paste full Job Description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            rows={6}
          />

          <label className="file-upload">
            {file ? file.name : "Upload Resume (PDF / DOCX)"}
            <input
              type="file"
              accept=".pdf,.docx"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>

          <button disabled={loading}>
            {loading ? "Analyzing Resume..." : "Check ATS Score"}
          </button>
        </form>

        {/* ERROR */}
        {error && <p className="error-text">{error}</p>}

        {/* RESULT */}
        {result && (
          <div className="ats-result">

            {/* SCORE */}
            <div className="score-box">
              <p>ATS Match Score</p>
              <h2>{result.ats_score}%</h2>
              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${result.ats_score}%` }}
                />
              </div>
            </div>

            {/* KEYWORDS */}
            {result.missing_keywords.length > 0 ? (
              <div className="keywords-box">
                <h3>Missing Keywords</h3>
                <div className="keyword-list">
                  {result.missing_keywords.map((k, i) => (
                    <span key={i} className="keyword-chip">{k}</span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="success-text">
                Excellent! Your resume aligns well with this JD 🎉
              </p>
            )}

            {/* IMPROVEMENT */}
            <div className="improve-box">
              <h3>How to Improve ATS Score</h3>
              <ul>
                <li>Add missing keywords naturally</li>
                <li>Match JD terminology exactly</li>
                <li>Highlight relevant projects & experience</li>
                <li>Avoid tables, icons, graphics</li>
              </ul>
            </div>

            {/* PREVIEW */}
            <details className="preview-box">
              <summary>View Resume Text Preview</summary>
              <pre>{result.resume_text_preview}</pre>
            </details>

          </div>
        )}

      </div>
    </div>
  );
}
