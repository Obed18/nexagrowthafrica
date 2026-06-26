import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const contentservices = [
  {
    title: "Entrepreneurial forums and accelerators",
  },
  {
    title: "Youth innovation competitions",
  },
  {
    title: "Pan-African summits",
  },
  {
    title: "Private sector and policy roundtables",
  },
  {
    title: "Sector-specific expos and investor showcases",
  },
];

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
              <p className="section-subtitle">Events Including:</p>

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
                    {contentservices.map((item, i) => (
                      <div key={i} className="elevate-service-card">
                        <h3 className="elevate-service-card-h3">
                          {item.title}
                        </h3>
                      </div>
                    ))}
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
