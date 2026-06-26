import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import Entrepreneurship from "./Entrepreneurship";
import "/src/styles/values.css";

const services = [
  {
    title: "Entrepreneurship / Startup Consulting",
    content:
      "Our Entrepreneurship & Startup Consulting arm is designed to support early-stage entrepreneurs, SMEs, innovation hubs, academic institutions, and development organizations in creating and scaling sustainable ventures across Africa. We deliver end-to-end, tailor-made solutions that drive startup success — from idea validation to investor readiness and market expansion. At NexaGrowth Africa, we don’t just consult — we co-create transformation. Our Focus Areas:",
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
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="tag-line">
                      Empowering Founders. Building Resilient Startups.
                      Transforming Ecosystems.
                    </span>
                    <p>{service.content}</p>
                    <Entrepreneurship />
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
