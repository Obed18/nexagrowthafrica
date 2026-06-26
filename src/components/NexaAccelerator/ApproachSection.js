// File: src/components/ApproachSection.jsx

import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaAccelerator/ApproachSection.css";
import {
  FaVideo,
  FaHandsHelping,
  FaTools,
  FaRocket,
  FaStore,
  FaGraduationCap,
} from "react-icons/fa";

const features = [
  {
    icon: <FaVideo className="icon" />,
    title: "Flexible, Virtual Engagement",
    description:
      "Our program is designed to be flexible and accessible, offering virtual support that adapts to the specific needs of each startup or SME.",
  },
  {
    icon: <FaHandsHelping className="icon" />,
    title: "Strategic Mentorship",
    description:
      "Our pool of seasoned mentors offers expert advice across industries, guiding entrepreneurs and helping them capitalize on opportunities.",
  },
  {
    icon: <FaTools className="icon" />,
    title: "Investor Readiness Tools",
    description:
      "We refine business models, offer investor insights, and facilitate introductions to potential investors.",
  },
  {
    icon: <FaRocket className="icon" />,
    title: "Equity-Free Acceleration",
    description:
      "We believe in the growth potential of African businesses without taking equity, ensuring founders retain control of their ventures.",
  },
  {
    icon: <FaStore className="icon" />,
    title: "Marketplaces and Networking Events",
    description:
      "We connect businesses to investors and partners via deal rooms, marketplaces, and events like Sahara Sparks.",
  },
  {
    icon: <FaGraduationCap className="icon" />,
    title: "Founders Training",
    description:
      "We offer comprehensive entrepreneurship training for innovators at every stage of their journey.",
  },
];

const ApproachSection = () => {
  return (
    <section className="approach-section">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="intro"
      >
        <h2 className="section-title">
          Our <span className="highlight">Approach</span>
        </h2>
        <h2>
          Sahara Accelerator is driven by a{" "}
          <span className="approach-highlight">commitment</span> to unlock the
          full potential of African{" "}
          <span className="approach-highlight">businesses</span> by offering a
          holistic <span className="approach-highlight">acceleration</span>{" "}
          process.
        </h2>
      </motion.div>

      <div className="approach-cards-container">
        {features.map((feature, index) => (
          <motion.div
            className="approach-card"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            {feature.icon}
            <h3 className="approach-title">{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ApproachSection;
