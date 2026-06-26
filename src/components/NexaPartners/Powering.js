// ServicesSection.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import DigitalAccordionSection from "./Digital"; // updated name
import "/src/styles/values.css";

const services = [
  {
    title: "Digital Entrepreneurship Consulting",
    content:
      "In the digital age, success depends on how well entrepreneurs leverage technology to innovate, scale, and compete. NexaGrowth Africa’s Digital Entrepreneurship Consulting equips startups, SMEs, and ecosystem builders with the tools, strategies, and platforms needed to thrive in Africa’s rapidly evolving digital economy.",
    paragraph:
      "We bridge the digital divide by supporting entrepreneurs to adopt, integrate, and commercialize emerging technologies that enhance productivity, visibility, and profitability.",
  },
];

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="services-section">
      <div className="values-container">
        <div className="values-accordion-wrapper">
          {services.map((service, index) => (
            <div
              className={`values-accordion-card ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <div
                className="values-accordion-header"
                onClick={() => toggleAccordion(index)}
              >
                <p className="section-subtitle">{service.title}</p>
                <FaPlus
                  className={`plus ${activeIndex === index ? "rotate" : ""}`}
                />
              </div>

              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.div
                    className="values-accordion-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()} // prevent parent toggle
                  >
                    <span className="tag-line">
                      Powering Africa’s Digital Entrepreneurs with Strategy,
                      Technology, and Growth
                    </span>
                    <p>{service.content}</p>
                    <p className="Paragraph">{service.paragraph}</p>
                    <DigitalAccordionSection />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
