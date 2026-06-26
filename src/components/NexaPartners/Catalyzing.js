import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import Innovation from "./Innovation";
import "/src/styles/values.css";

const services = [
  {
    title: "Innovation & Leadership Consulting",
    content:
      "At NexaGrowth Africa, we believe that bold leadership and innovation systems are essential for sustainable development, organizational competitiveness, and startup ecosystem growth. Through our Innovation & Leadership Consulting service, we work with public institutions, corporates, academia, and NGOs to design strategic frameworks, develop innovation cultures, and build visionary leadership pipelines across Africa.",
    paragraph:
      "This service empowers organizations to solve complex challenges, drive inclusive growth, and lead transformation in their respective sectors.",
  },
];

const Catalyzing = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const isOpen = (index) => activeIndex === index;

  return (
    <div className="services-section">
      <div className="values-container">
        <div className="values-accordion-wrapper">
          {services.map((service, index) => (
            <div
              className={`values-accordion-card ${
                isOpen(index) ? "active" : ""
              }`}
              key={index}
              onClick={() => toggleAccordion(index)}
            >
              <div className="values-accordion-header">
                <p className="section-subtitle">{service.title}</p>
                <FaPlus className={`plus ${isOpen(index) ? "rotate" : ""}`} />
              </div>

              <AnimatePresence initial={false}>
                {isOpen(index) && (
                  <motion.div
                    className="values-accordion-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()} // Prevent closing on inner clicks
                  >
                    <span className="tag-line">
                      Catalyzing Transformational Leadership and Systemic
                      Innovation Across Africa
                    </span>
                    <p>{service.content}</p>
                    <p className="Paragraph">{service.paragraph}</p>
                    <Innovation />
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

export default Catalyzing;
