import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaBuilding, FaHandshake, FaUsers } from "react-icons/fa";
import "/src/styles/NexaAccelerator/AcceleratorImpactSection.css";

const stats = [
  {
    icon: <FaRocket />,
    number: "250+",
    label: "Startups accelerated",
  },
  {
    icon: <FaBuilding />,
    number: "2000+",
    label: "Jobs created",
  },
  {
    icon: <FaHandshake />,
    number: "70+",
    label: "Partnerships formed",
  },
  {
    icon: <FaUsers />,
    number: "5000+",
    label: "Beneficiaries empowered",
  },
];

const ImpactSection = () => {
  return (
    <section className="Accelerator-impact-section">
      <motion.h2
        className="section-title"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        Our <span className="highlight">Impacts</span>
      </motion.h2>

      <motion.h2
        className="Accelerator-impact-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Our Proven Track Record
      </motion.h2>

      <div className="Accelerator-impact-grid">
        {stats.map((item, index) => (
          <motion.div
            className="Accelerator-impact-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.2, duration: 0.5 }}
          >
            <div className="Accelerator-icon-box">{item.icon}</div>
            <div className="Accelerator-stat-number">{item.number}</div>
            <div className="Accelerator-stat-label">{item.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ImpactSection;
