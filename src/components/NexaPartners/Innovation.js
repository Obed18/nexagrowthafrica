import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle,
  FaSeedling,
  FaClipboardCheck,
  FaShieldAlt,
  FaPlus,
} from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "Innovation Strategy & Ecosystem Design",
    icon: <FaSeedling />,
    content:
      "We help organizations and governments design innovation strategies that drive economic transformation and systemic change. Key Offerings:",
  },
  {
    title: "Leadership Development & Executive Coaching",
    icon: <FaCheckCircle />,
    content:
      "We deliver customized leadership programs that strengthen the capacity of executives, policymakers, and ecosystem leaders to drive innovation, lead change, and manage complexity. Key Offerings:",
  },
  {
    title: "Policy Innovation & Institutional Reform",
    icon: <FaClipboardCheck />,
    content:
      "We help organizations foster innovation cultures internally, improve adaptability, and implement processes that drive creativity, efficiency, and impact. Key Offerings:",
  },
  {
    title: "Organizational Innovation Enablement ",
    icon: <FaShieldAlt />,
    content:
      "Turning ideas into revenue-generating products is critical. We help entrepreneurs transform innovative concepts and prototypes into market-ready solutions. Key Offerings:",
  },
];

const strategy = [
  { title: "Ecosystem mapping and gap analysis" },
  { title: "National or institutional innovation strategy development " },
  { title: "Regional entrepreneurship ecosystem planning" },
  {
    title:
      "Design of innovation labs, startup support platforms, and public-private innovation partnerships",
  },
];

const leadership = [
  {
    title:
      "Leadership for Innovation Training (for public and private sector leaders)",
  },
  { title: "Inclusive & Adaptive Leadership Bootcamps" },
  { title: "Executive coaching and mentorship sessions" },
  {
    title: "Curriculum design for academic and development institutions",
  },
];

const policy = [
  { title: "Startup policy development and review" },
  { title: "Regulatory and administrative reform consulting" },
  { title: "Development of national entrepreneurship strategies" },
  {
    title:
      "Institutional transformation support (e.g., public universities, innovation agencies)",
  },
];

const enablement = [
  { title: "Innovation audits and design sprints" },
  { title: "Internal innovation culture building" },
  { title: "Agile transformation and design thinking facilitation" },
  { title: "Change management consulting" },
];

const Innovation = () => {
  const [openItems, setOpenItems] = useState([]);

  const toggleAccordion = (index) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const isOpen = (index) => openItems.includes(index);

  const getContentList = (index) => {
    switch (index) {
      case 0:
        return strategy;
      case 1:
        return leadership;
      case 2:
        return policy;
      case 3:
        return enablement;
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
                isOpen(index) ? "active" : ""
              }`}
              key={index}
              onClick={() => toggleAccordion(index)}
            >
              <div className="values-accordion-header">
                <div className="values-icon-circle">{service.icon}</div>
                <h4>{service.title}</h4>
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
                  >
                    <p>{service.content}</p>
                    <div className="elevate-services-grid">
                      {getContentList(index).map((item, i) => (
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
          ))}
        </div>
      </div>
    </div>
  );
};

export default Innovation;
