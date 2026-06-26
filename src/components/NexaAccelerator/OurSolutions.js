import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaAccelerator/OurSolutions.css";

const solutions = [
  {
    title: "Founders School",
    image:
      "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "#",
  },
  {
    title: "Marketplace",
    image:
      "https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "#",
  },
  {
    title: "Ventures Studio",
    image:
      "https://images.unsplash.com/photo-1672917187338-7f81ecac3d3f?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "#",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring",
    },
  }),
};

const OurSolutions = () => {
  return (
    <div className="Our-solutions-section">
      <motion.h2
        className="section-title"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Our <span className="highlight">Solutions</span>
      </motion.h2>

      <div className="Our-solutions-cards">
        {solutions.map((solution, index) => (
          <motion.div
            className="Our-solution-card"
            key={solution.title}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
          >
            <img
              src={solution.image}
              alt={solution.title}
              className="solution-image"
            />
            <div className="Our-solutions-footer">
              <h3>{solution.title}</h3>
              <motion.a
                href={solution.link}
                className="Our-learn-more-btn"
                whileHover={{ scale: 1.1 }}
              >
                Learn More
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OurSolutions;
