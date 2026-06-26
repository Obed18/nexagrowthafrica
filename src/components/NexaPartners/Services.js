import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaPartners/Services.css";
import Consult from "./Consult";
import Powering from "./Powering";
import Catalyzing from "./Catalyzing";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const WhatWeDoSection = () => {
  return (
    <section className="what-we-do-section">
      <p className="section-subtitle">What We Do</p>
      <motion.div
        className="what-we-do-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <Consult />
        <motion.div
          className="what-we-do-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <Powering />
        </motion.div>
        <motion.div
          className="what-we-do-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <Catalyzing />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhatWeDoSection;
