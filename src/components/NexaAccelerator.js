import React from "react";
import { motion } from "framer-motion";
import { MdHub } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import "../styles/AcceleratorSection.css";

const AcceleratorSection = () => {
  return (
    <div className="accelerator-container">
      <motion.div
        className="accelerator-text"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="title-icon">
          <div className="icon-circle">
            <MdHub />
          </div>
          <h2>Nexa Accelerator</h2>
        </div>
        <p className="description">
          Physical and virtual innovation spaces where startups receive
          mentorship, funding, and resources to scale their businesses across
          African markets.
        </p>

        <ul className="features">
          <li>
            <FaCheckCircle className="check-icon" /> 30+ physical hubs across
            major African cities
          </li>
          <li>
            <FaCheckCircle className="check-icon" /> 12-week intensive
            acceleration programs
          </li>
          <li>
            <FaCheckCircle className="check-icon" /> Access to seed funding up
            to $50,000
          </li>
          <li>
            <FaCheckCircle className="check-icon" /> Technical infrastructure
            and market connection support
          </li>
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
      </motion.div>

      <motion.div
        className="accelerator-image-wrapper"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <img
          src="https://images.unsplash.com/photo-1655720359248-eeace8c709c5?q=80&w=1825&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Accelerator Space"
          className="accelerator-image"
        />
      </motion.div>
    </div>
  );
};

export default AcceleratorSection;
