import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  User,
  Route,
  FileSearch,
  FileText,
  Heart,
  LogOut
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar() {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      className={`sidebar ${expanded ? "expanded" : ""}`}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* HEADER */}
      <div className="sidebar-header">
        <span className="logo">
          {expanded ? "Smart Scholar" : "SS"}
        </span>
      </div>

      {/* NAV */}
      <nav className="sidebar-nav">
        <Link
          to="/dashboard"
          className={pathname === "/dashboard" ? "active" : ""}
        >
          <LayoutDashboard size={20} />
          <span className="text">Dashboard</span>
        </Link>

        <Link
          to="/profile"
          className={pathname === "/profile" ? "active" : ""}
        >
          <User size={20} />
          <span className="text">Edit Profile</span>
        </Link>

        <Link
          to="/roadmaps"
          className={pathname === "/roadmaps" ? "active" : ""}
        >
          <Route size={20} />
          <span className="text">Roadmaps</span>
        </Link>

        <Link
          to="/ats-checker"
          className={pathname === "/ats-checker" ? "active" : ""}
        >
          <FileSearch size={20} />
          <span className="text">ATS Score</span>
        </Link>

        {/* RESUME BUILDER (NORMAL LINK NOW) */}
        <Link
          to="/resume-builder"
          className={pathname === "/resume-builder" ? "active" : ""}
        >
          <FileText size={20} />
          <span className="text">Resume Builder</span>
        </Link>

        {/* LOGOUT */}
        <button
          className="sidebar-logout"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
        >
          <LogOut size={20} />
          <span className="text">Logout</span>
        </button>
      </nav>
    </aside>
  );
}
