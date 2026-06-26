// NexaPartners.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/NexaPartners.css";
import { FaCheckCircle } from "react-icons/fa";
import { IoAnalyticsSharp } from "react-icons/io5";
const partnersImg =
  "https://images.unsplash.com/photo-1655720359248-eeace8c709c5?q=80&w=1825&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const listVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring",
    },
  }),
};

const NexaPartners = () => {
  const points = [
    "500+ workshops and training sessions annually",
    "Digital skills training in 15 high-demand areas",
    "Entrepreneurship bootcamps for university students",
    "Mentorship matching with industry leaders",
  ];

  return (
    <div className="nexa-partners-section">
      <div className="nexa-content">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="nexa-header"
        >
          <div className="icon-circle">
            <IoAnalyticsSharp />
          </div>
          <h2>Nexa Partners</h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="nexa-description"
        >
          Our capacity building and skill development initiative focused on
          equipping young Africans with digital skills, entrepreneurial
          mindsets, and business acumen.{" "}
        </motion.p>

        <ul className="nexa-points">
          {points.map((point, index) => (
            <motion.li
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={listVariants}
              className="nexa-point"
            >
              <FaCheckCircle className="check-icon" /> {point}
            </motion.li>
          ))}
        </ul>
        <div className="learn-div">
          <motion.button
            className="learn-more-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </div>
      </div>

      <motion.div
        className="nexa-image-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <img src={partnersImg} alt="Nexa Partners" className="nexa-image" />
        <div className="image-shadow" />
      </motion.div>
    </div>
  );
};

export default NexaPartners;
