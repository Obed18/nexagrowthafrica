// AboutSection.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaPartners/AboutSection.css";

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
          Nexa Partners
        </motion.h1>
        <motion.hr className="Partners-about-divider" variants={itemVariant} />
        <motion.p className="Partners-about-description" variants={itemVariant}>
          NEXA PARTNERS – Startup Consulting Division, Nexa Partners is the
          consulting arm of NexaGrowth Africa dedicated to helping startups,
          organizations, and ecosystems unlock their full potential. We provide
          bespoke, impact-driven consulting services that promote innovation,
          drive sustainability, and deliver measurable growth. Our work is
          rooted in local realities but designed with a global outlook.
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
