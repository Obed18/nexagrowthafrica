import React from "react";
import { motion } from "framer-motion";
import "../styles/CoreValues.css";
import {
  FaSeedling,
  FaCheckCircle,
  FaClipboardCheck,
  FaShieldAlt,
} from "react-icons/fa";

const coreValues = [
  {
    title: "Nurture",
    letter: "N",
    description:
      "We cultivate and support talent, ideas, and ventures with patience and dedication, providing resources and mentorship to help them thrive in challenging environments.",
    icon: <FaSeedling />,
  },
  {
    title: "Excellence",
    letter: "E",
    description:
      "We strive for the highest standards in all our endeavors, pushing boundaries and fostering innovation that creates meaningful impact across African communities.",
    icon: <FaCheckCircle />,
  },
  {
    title: "eXecution",
    letter: "X",
    description:
      "We focus on turning ideas into action through disciplined implementation, practical solutions, and a results-oriented mindset that delivers tangible outcomes.",
    icon: <FaClipboardCheck />,
  },
  {
    title: "Accountability",
    letter: "A",
    description:
      "We take responsibility for our actions and commitments to stakeholders, ensuring transparency, ethical practices, and sustainable approaches in all our programs.",
    icon: <FaShieldAlt />,
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2, duration: 0.6, ease: "easeOut" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const CoreValues = () => {
  return (
    <div className="core-values-section">
      <motion.div
        className="core-values-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>
          Core <span className="highlight">Values</span>
        </h2>
        <p>
          Our N.E.X.A. values guide everything we do, representing the pillars
          upon which we build our programs, partnerships, and impact initiatives
          across Africa.
        </p>
      </motion.div>

      <motion.div
        className="core-values-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {coreValues.map((value, index) => (
          <motion.div className="core-card" key={index} variants={itemVariants}>
            <div className="icon-wrapper">{value.icon}</div>
            <h3>{value.title}</h3>
            <span className="letter">{value.letter}</span>
            <p>{value.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default CoreValues;
