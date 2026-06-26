import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import LifeCycle from "./LifeCycle";
import "/src/styles/values.css";

const services = [
  {
    title: "STARTUP INCUBATION",
    content:
      "NexaGrowth Africa’s Startup Incubation program is a high-impact platform designed to nurture Africa’s most promising early-stage and growth-stage startups through tailored, hands-on support. We help entrepreneurs transform ideas into viable businesses, achieve market traction, and prepare for sustainable scaling and investment.",
    paragraph:
      "Our incubation framework combines localized knowledge, world-class mentorship, and Pan-African reach to provide startups with the tools, networks, and resources they need to thrive in competitive markets.",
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
                  >
                    <span className="tag-line">
                      A Pan-African Launchpad for Africa’s Boldest Founders.{" "}
                    </span>
                    <p>{service.content}</p>
                    <p>{service.paragraph}</p>
                    <LifeCycle />{" "}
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
