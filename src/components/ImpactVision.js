// components/ImpactVision.jsx
import React from "react";
import "../styles/impactVision.css";
import { motion } from "framer-motion";

const points = [
  "Supporting 50,000+ innovative startups",
  "Creating 500,000+ quality jobs",
  "Contributing $1B to Africa's GDP",
  "Expanding to all 54 African countries",
];

const ImpactVision = () => {
  return (
    <motion.section
      className="impact-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="impact-container">
        <div className="impact-text">
          <h2>2030 Impact Vision</h2>
          <p>
            By 2030, our goal is to significantly transform Africa's
            entrepreneurial landscape by:
          </p>
          <ul>
            {points.map((point, index) => (
              <motion.li
                key={index}
                className="impact-point"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                ✅ {point}
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          className="impact-progress"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="progress-ring">
            <svg width="180" height="180">
              <circle
                cx="90"
                cy="90"
                r="75"
                stroke="#e0e0e0"
                strokeWidth="18"
                fill="none"
              />
              <motion.circle
                cx="90"
                cy="90"
                r="75"
                stroke="#00e500"
                strokeWidth="18"
                fill="none"
                strokeDasharray={471}
                strokeDashoffset={471 - (0.65 * 471)}
                strokeLinecap="round"
                initial={{ strokeDashoffset: 471 }}
                whileInView={{ strokeDashoffset: 471 - (0.65 * 471) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className="progress-center">
              <h3>65%</h3>
              <p>Progress to Goal</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ImpactVision;
