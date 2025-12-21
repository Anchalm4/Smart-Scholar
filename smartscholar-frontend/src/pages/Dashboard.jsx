import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function Dashboard() {
  const savedUser = localStorage.getItem("user");
  const user =
    savedUser && savedUser !== "undefined"
      ? JSON.parse(savedUser)
      : null;
  const userId = user?.id;

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://127.0.0.1:8000/users/${userId}`)
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return (
      <div className="dashboard-container">
        <p className="text-white">Loading Dashboard...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="dashboard-container">
        <Link to="/profile" className="start-btn">
          Complete Profile
        </Link>
      </div>
    );
  }

  /* ========= ROADMAP DATA ========= */
  const generateRoadmap = () => {
    const semester = Number(profile.semester || 0);
    const curr = Number(profile.cgpa || 0);
    const target = Number(profile.desired_cgpa || 0);

    const semLeft = 8 - semester;
    if (semLeft <= 0 || target <= curr) return [];

    const perSem = (target - curr) / semLeft;
    let temp = curr;

    return Array.from({ length: semLeft }, (_, i) => {
      temp += perSem;
      return {
        semester: semester + i + 1,
        cgpa: Number(temp.toFixed(2)),
      };
    });
  };

  const roadmap = generateRoadmap();

  return (
    <div className="dashboard-container">

      {/* ================= HEADER ================= */}
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>
          Welcome, <span>{profile.name}</span>
        </h1>
        <p>Your Smart Scholar Overview</p>
      </motion.div>

      {/* ================= KPI STATS ================= */}
      <div className="stats-row">
        <div className="stat-card">
          <p>Current CGPA</p>
          <h2>{profile.cgpa ?? "—"}</h2>
        </div>

        <div className="stat-card">
          <p>Target CGPA</p>
          <h2>{profile.desired_cgpa ?? "—"}</h2>
        </div>

        <div className="stat-card">
          <p>Semester</p>
          <h2>{profile.semester ?? "—"}</h2>
        </div>

        <div className="stat-card highlight">
          <p>Dream Company</p>
          <h3>{profile.dream_company || "Not Set"}</h3>
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="dashboard-grid">

        {/* ===== CGPA LINE CHART ===== */}
        <div className="dash-box wide">
          <h3>CGPA Growth Projection</h3>

          {roadmap.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={roadmap}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="cgpa"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">No CGPA roadmap available</p>
          )}
        </div>

        {/* ===== BAR CHART ===== */}
        <div className="dash-box">
          <h3>Current vs Target</h3>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={[
                { name: "Current", value: profile.cgpa || 0 },
                { name: "Target", value: profile.desired_cgpa || 0 },
              ]}
            >
              <XAxis dataKey="name" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ===== DREAM ROLE ===== */}
        <div className="dash-box">
          <h3>Career Goal</h3>
          <p>
            Company: <strong>{profile.dream_company || "Not Set"}</strong>
          </p>
          <p>
            Role: <strong>{profile.dream_role || "Not Set"}</strong>
          </p>

          <Link to="/roadmaps" className="view-btn">
            View Roadmap →
          </Link>
        </div>

        {/* ===== SKILLS ===== */}
        <div className="dash-box">
          <h3>Your Skills</h3>

          {profile.skills?.length > 0 ? (
            <div className="skill-list">
              {profile.skills.map((s, i) => (
                <span key={i} className="skill-chip">
                  {s}
                </span>
              ))}
            </div>
          ) : (
            <p className="muted">No skills added</p>
          )}

          <Link to="/profile" className="view-btn">
            Edit Skills
          </Link>
        </div>

      </div>
    </div>
  );
}
