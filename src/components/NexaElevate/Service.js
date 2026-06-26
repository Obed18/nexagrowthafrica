import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaPartners/Services.css";
import Whatwedo from "./Whatwedo";
import Program from "./Program";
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
        <p className="Paragraph">
          As a key initiative under NexaGrowth Africa, Nexa Elevate designs,
          plans, and manages a wide range of corporate and developmental events
          including:
        </p>
        <Whatwedo />
        <p className="section-subtitle">Our Impact</p>
        <p className="Paragraph">
          We are proud to serve as a bridge between Africa’s boldest
          entrepreneurs and the opportunities they need to thrive. From students
          with breakthrough ideas to startups seeking capital, and from
          government actors to private investors, Nexa Elevate connects them all
          in spaces where vision meets opportunity.
        </p>
        <p className="Paragraph">
          Our growing network of partners and supporters continues to help us
          scale our impact and expand our reach—amplifying our collective
          efforts to solve some of Africa’s most pressing challenges.
        </p>
        <motion.div
          className="what-we-do-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <p className="section-subtitle">Our Programs</p>
          <p className="Paragraph">
            Nexa Elevate delivers targeted programs that shape the future of
            African entrepreneurship by empowering students, building
            communities, and accelerating startups. Each program is
            strategically designed to align with NexaGrowth Africa’s mission of
            driving innovation, inclusion, and sustainable development.
          </p>
          <Program />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhatWeDoSection;
