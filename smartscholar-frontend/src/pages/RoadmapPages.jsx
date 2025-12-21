import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Rocket, Target, ArrowUpRight, X } from "lucide-react";
import "./RoadmapPages.css";

export default function RoadmapPages() {
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;
  const userId = user?.id;

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false); // 👈 NEW

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://127.0.0.1:8000/roadmaps/generate/${userId}`)
      .then((res) => {
        setRoadmap(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading)
    return <div className="loading">Generating your personalized roadmap...</div>;

  if (!roadmap)
    return <p className="no-data">No roadmap generated yet.</p>;

  return (
    <div className="roadmap-page">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="roadmap-header"
      >
        <h1>
          <Rocket size={32} /> Your Roadmap to
          <span> {roadmap.dream_company} </span>
        </h1>

        <p className="role-tag">
          <Target size={18} /> Role: {roadmap.dream_role}
        </p>
      </motion.div>

      {/* TIMELINE */}
      <div className="timeline-container">
        {roadmap.steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.13 }}
            className="timeline-step"
          >
            <div className="step-icon">
              <CheckCircle size={26} />
            </div>

            <div className="step-content">
              <h3>Step {i + 1}</h3>
              <p>{step}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        className="cta-btn"
        onClick={() => setShowModal(true)}   // 👈 IMPORTANT
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Start Your Journey <ArrowUpRight size={18} />
      </motion.button>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-box"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
            >
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X />
              </button>

              <h2>🚧 We’re Building This!</h2>
              <p>
                This journey experience is currently under development.
                We’re crafting something powerful — real tasks, tracking,
                mentorship & progress analytics.
              </p>

              <p className="modal-sub">
                Stay tuned. You’ll be the first to unlock it.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
