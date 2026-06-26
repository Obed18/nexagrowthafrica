// AboutSection.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/NexaPartners/AboutSection.css";

const stats = [
  { label: "Events Organized", value: 28 },
  { label: "Events Attendees", value: 2400 },
  { label: "Startups Reached", value: 239 },
  { label: "Event Partners", value: 42 },
];

const containerVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.3,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const AboutSection = () => {
  return (
    <section className="Partners-about-section">
      <motion.div
        className="Partners-about-container"
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h4 className="Partners-about-subtitle" variants={itemVariant}>
          ABOUT US
        </motion.h4>
        <motion.h1 className="Partners-about-title" variants={itemVariant}>
          Nexa Accelerator Hub
        </motion.h1>
        <motion.hr className="Partners-about-divider" variants={itemVariant} />
        <motion.p className="Partners-about-description" variants={itemVariant}>
          <strong>Venture Support Platform</strong> <br />
          Powering Africa’s Boldest Startups from Idea to Global Market
          Readiness. The Nexa Accelerator Hub is NexaGrowth Africa’s flagship
          venture support platform, committed to identifying, equipping, and
          scaling Africa’s most promising startups. Through world-class
          incubation, localized entrepreneurial training, and curated startup
          resources, we bridge the critical gaps African startups
          face—especially in access, knowledge, and capital.
        </motion.p>

        {/* <div className="Partners-stats-container">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="Partners-stat-card"
              variants={itemVariant}
            >
              <h2 className="Partners-stat-value">{stat.value}</h2>
              <p className="Partners-stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div> */}
      </motion.div>
    </section>
  );
};

export default AboutSection;
