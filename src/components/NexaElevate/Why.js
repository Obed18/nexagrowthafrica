import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="services-section">
      <div className="values-container">
        <div className="values-accordion-wrapper">
          <div
            className={`values-accordion-card ${
              activeIndex === 0 ? "active" : ""
            }`}
            onClick={() => toggleAccordion(0)}
          >
            <div className="values-accordion-header">
              <p className="section-subtitle">Why Choose Nexa Elevate?</p>

              <FaPlus className={`plus ${activeIndex === 0 ? "rotate" : ""}`} />
            </div>

            <AnimatePresence initial={false}>
              {activeIndex === 0 && (
                <motion.div
                  className="values-accordion-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="elevate-services-grid">
                    <p className="Paragraph">
                      <strong>Africa-Centered:</strong> We understand the local
                      context and tailor each event to reflect Africa’s unique
                      potential and realities.
                    </p>
                    <p className="Paragraph">
                      <strong>Mission-Driven:</strong> Every program aligns with
                      NexaGrowth Africa’s commitment to youth empowerment, job
                      creation, and sustainable innovation.
                    </p>
                    <p className="Paragraph">
                      <strong>Collaborative:</strong> We work with a wide
                      ecosystem of educational institutions, development
                      agencies, corporates, and investors to create value for
                      all stakeholders.
                    </p>
                    <p className="Paragraph">
                      <strong>Results-Oriented:</strong> From ideation to
                      execution, we measure our success by the tangible impact
                      our events deliver—whether in investments raised,
                      partnerships formed, or skills developed.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
