import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import Intelligence from "./Intelligence";
import "/src/styles/values.css";

const services = [
  {
    title: "STARTUP RESOURCES & TOOLKITS",
    content:
      "At NexaGrowth Africa, we recognize that even the most visionary entrepreneurs struggle without access to the right tools, knowledge, and support systems. That’s why our Startup Resources & Toolkits offering is designed to provide startups—especially in under-resourced environments—with critical operational tools, expert advisory, and tech-powered solutions to help them work smarter, grow faster, and build resilient businesses.",
    paragraph:
      "These resources bridge common gaps faced by African startups in finance, strategy, operations, legal, technology, and fundraising—allowing entrepreneurs to focus more on building and less on figuring it out alone.",
    heading: "What We Offer",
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
              onClick={() => toggleAccordion(index)}
            >
              <div className="values-accordion-header">
                <p className="section-subtitle">{service.title}</p> <h4></h4>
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
                  >
                    <span className="tag-line">
                      Powering Africa’s Digital Entrepreneurs with Strategy,
                      Technology, and Growth
                    </span>
                    <p>{service.content}</p>
                    <p className="Paragraph">{service.paragraph}</p>
                    <strong>{service.heading}</strong>
                    <Intelligence />{" "}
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
