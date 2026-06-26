import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import Bootcamps from "./Bootcamps";
import "/src/styles/values.css";

const services = [
  {
    title: "ENTREPRENEURIAL TRAINING",
    content:
      "At NexaGrowth Africa, we believe that knowledge is power—but applied knowledge is transformation. Our Entrepreneurial Training programs are built to empower aspiring and existing entrepreneurs with the practical skills, tools, and entrepreneurial mindset needed to launch, grow, and sustain high-impact ventures across Africa.",
    paragraph:
      "We focus especially on youth, women, and rural innovators, recognizing the systemic challenges they face and designing inclusive training experiences that meet them where they are. Whether you’re turning your first idea into a business or seeking to scale an existing venture, our programs are designed to ensure real-world outcomes, not just classroom theory.",
    heading: "What We Offer",
    parag:
      "We deliver high-quality, accessible training through multiple learning formats, ensuring entrepreneurs across regions, languages, and income levels can participate and grow.",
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
                      Building Africa’s Next Generation of Skilled, Resilient
                      Entrepreneurs{" "}
                    </span>
                    <p>{service.content}</p>
                    <strong>{service.heading}</strong>
                    <p className="Paragraph">{service.parag}</p>
                    <Bootcamps />{" "}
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
