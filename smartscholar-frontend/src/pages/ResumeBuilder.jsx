import { useState,useEffect  } from "react";
import "./ResumeBuilder.css";

export default function ResumeBuilder() {
  const [template, setTemplate] = useState("basic");

  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    experience: "",
    projects: "",
    education: "",
  });

  const update = (key, value) =>
    setResume({ ...resume, [key]: value });

  return (
    <div className="rb-container">
      <div className="rb-card">

        {/* LEFT FORM */}
        <div className="rb-form">
          <h2>Build Your Resume</h2>

          <input placeholder="Full Name"
            onChange={e => update("name", e.target.value)} />

          <input placeholder="Email"
            onChange={e => update("email", e.target.value)} />

          <input placeholder="Phone"
            onChange={e => update("phone", e.target.value)} />

          <textarea
            placeholder="Professional Summary (2–3 lines)"
            onChange={e => update("summary", e.target.value)}
          />

          <textarea
            placeholder="Skills (comma separated)
JavaScript, React, Node.js"
            onChange={e => update("skills", e.target.value)}
          />

          <textarea
            placeholder={`Experience (one point per line)
• Built REST APIs using Node.js
• Improved performance by 40%`}
            onChange={e => update("experience", e.target.value)}
          />

          <textarea
            placeholder={`Projects (one point per line)
• Resume Builder – React + CSS
• LMS Platform – FastAPI`}
            onChange={e => update("projects", e.target.value)}
          />

          <textarea
            placeholder="Education
B.Tech Computer Science – 2024"
            onChange={e => update("education", e.target.value)}
          />

          <button className="rb-btn">Download PDF</button>
        </div>

        {/* RIGHT PREVIEW */}
        <div className={`rb-preview ${template}`}>

          {/* TEMPLATE SWITCH */}
          <div className="template-switch">
            <button
              className={template === "basic" ? "active" : ""}
              onClick={() => setTemplate("basic")}
            >
              ATS / FAANG
            </button>
            <button
              className={template === "premium" ? "active" : ""}
              onClick={() => setTemplate("premium")}
            >
              Premium
            </button>
          </div>

          {/* ATS TEMPLATE */}
          {template === "basic" && (
            <div className="faang-resume">

              <h1 className="faang-name">
                {resume.name || "FIRSTNAME LASTNAME"}
              </h1>

              <p className="faang-contact">
                {resume.phone || "+91 XXXXXXXX"} •{" "}
                {resume.email || "email@gmail.com"}
              </p>

              <section>
                <h2>SUMMARY</h2>
                <p>{resume.summary}</p>
              </section>

              <section>
                <h2>SKILLS</h2>
                <ul>
                  {resume.skills
                    .split(",")
                    .filter(Boolean)
                    .map((s, i) => (
                      <li key={i}>{s.trim()}</li>
                    ))}
                </ul>
              </section>

              <section>
                <h2>EXPERIENCE</h2>
                <ul>
                  {resume.experience
                    .split("\n")
                    .filter(Boolean)
                    .map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                </ul>
              </section>

              <section>
                <h2>PROJECTS</h2>
                <ul>
                  {resume.projects
                    .split("\n")
                    .filter(Boolean)
                    .map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                </ul>
              </section>

              <section>
                <h2>EDUCATION</h2>
                <p>{resume.education}</p>
              </section>

            </div>
          )}

          {/* PREMIUM TEMPLATE */}
          {template === "premium" && (
            <div className="premium-resume">
              <h1>{resume.name || "Your Name"}</h1>
              <p>{resume.email} | {resume.phone}</p>

              <h3>Summary</h3>
              <p>{resume.summary}</p>

              <h3>Skills</h3>
              <ul>
                {resume.skills.split(",").filter(Boolean).map((s, i) => (
                  <li key={i}>{s.trim()}</li>
                ))}
              </ul>

              <h3>Experience</h3>
              <p>{resume.experience}</p>

              <h3>Projects</h3>
              <p>{resume.projects}</p>

              <h3>Education</h3>
              <p>{resume.education}</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}


// import "./ResumeBuilder.css";

// export default function ResumeBuilder() {
//   return (
//     <div className="rb-hero">
//       <div className="rb-hero-card">
//         <span className="rb-badge">Under Construction</span>

//         <h1>Resume Builder</h1>

//         <p className="rb-subtext">
//           We’re rebuilding this feature from scratch for
//           <br />
//           <strong>90+ ATS score</strong>, FAANG-level formatting,
//           <br />
//           and recruiter-first resumes.
//         </p>

//         <p className="rb-status">🚧 Launching Soon</p>

//         <button className="rb-ghost-btn" disabled>
//           Coming Soon
//         </button>
//       </div>
//     </div>
//   );
// }

