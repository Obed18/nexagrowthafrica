import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "Startup Program Design & Implementation",
    icon: <FaSeedling />,
    content:
      "We are committed to fostering an environment where innovation thrives, empowering entrepreneurs with the tools, resources, and support they need to create transformative solutions.",
  },
  {
    title: "Founder Capacity Building",
    icon: <FaCheckCircle />,
    content:
      "We equip entrepreneurs with the skills, tools, and confidence they need to lead, innovate, and scale:",
  },
  {
    title: "Startup Advisory & Mentorship",
    icon: <FaClipboardCheck />,
    content:
      "We provide 1-on-1 and group advisory sessions to help founders navigate real-world challenges such as:",
  },
  {
    title: "Ecosystem Development & Stakeholder Engagement",
    icon: <FaShieldAlt />,
    content:
      "We collaborate with governments, NGOs, universities, and corporates to strengthen innovation ecosystems by:",
  },
];

const contentservices = [
  {
    title: "Bootcamps & Hackathons    ",
  },
  {
    title: "Accelerator & Incubation Programs    ",
  },
  {
    title: "Startup Clinics & Mentorship Series    ",
  },
  {
    title:
      "Sector-specific Entrepreneurship Labs (e.g., Agritech, Healthtech, Green Economy)    ",
  },
];

const capacity = [
  {
    title:
      "Business Model Development (Lean Canvas, Value Proposition Design)    ",
  },
  {
    title: "Financial Planning & Projections",
  },
  {
    title: "Pitch Deck Coaching & Investor Relations",
  },
  {
    title: "Customer Discovery & Product-Market Fit  ",
  },
  {
    title: "Growth Hacking and Sales Strategy    ",
  },
];

const startup = [
  {
    title: "Scaling operations      ",
  },
  {
    title: "Entering new markets    ",
  },
  {
    title: "Accessing funding    ",
  },
  {
    title: "Improving team dynamics    ",
  },
  {
    title: "Navigating compliance and regulation    ",
  },
];

const ecosystem = [
  {
    title: "Mapping and analyzing entrepreneurship gaps and opportunities    ",
  },
  {
    title: "Designing youth/women/diaspora-focused startup policies    ",
  },
  {
    title:
      "Hosting convenings like innovation forums, pitch summits, and demo days    ",
  },
  {
    title: "Creating multi-stakeholder platforms for funding and networking",
  },
];

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const getContentList = (index) => {
    switch (index) {
      case 0:
        return contentservices;
      case 1:
        return capacity;
      case 2:
        return startup;
      case 3:
        return ecosystem;
      default:
        return [];
    }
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
                <div className="values-icon-circle">{service.icon}</div>
                <h4>{service.title}</h4>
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
                    <p>{service.content}</p>
                    <div className="elevate-services-grid">
                      {getContentList(index).map((item, i) => (
                        <div key={i} className="elevate-service-card">
                          <h3 className="elevate-service-card-h3">
                            {item.title}
                          </h3>
                          {item.description && <p>{item.description}</p>}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>{" "}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
