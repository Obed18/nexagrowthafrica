import React from "react";
import { motion } from "framer-motion";
import "../styles/HeroSection2.css";

const HeroSection = () => {
  return (
    <section className="hero2-container">
      <motion.h1
        className="hero2-title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Join the Movement Shaping <br /> Africa's Future
      </motion.h1>

      <motion.p
        className="hero2-subtext"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Whether you're an entrepreneur, investor, mentor, or partner
        organization,
        <br />
        there are numerous ways to contribute to Africa's entrepreneurial
        revolution.
      </motion.p>

      <motion.div
        className="hero2-buttons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <motion.button whileHover={{ scale: 1.05 }} className="primary-btn">
          Join the Movement
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} className="secondary-btn">
          Become a Member
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} className="secondary-btn">
          Partner With Us
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
