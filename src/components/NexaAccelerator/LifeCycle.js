import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: " Startup Lifecycle Incubation ",
    icon: <FaSeedling />,
    content:
      "We provide customized incubation tracks for different stages of startup maturity:",
  },
  {
    title: "Mentorship & Advisory Support ",
    icon: <FaCheckCircle />,
    content:
      "Each incubated startup is paired with sector-relevant mentors and domain experts who provide tailored, hands-on guidance.",
  },
  {
    title: "Innovation Hubs & Community",
    icon: <FaClipboardCheck />,
    content:
      "We prepare startups for funding through intensive pitch development and curated investor engagements.",
  },
  {
    title: "Demo Days & Funding Access",
    icon: <FaShieldAlt />,
    content:
      "We collaborate with governments, NGOs, universities, and corporates to strengthen innovation ecosystems by:",
  },
  {
    title: "Global Market Readiness",
    icon: <FaShieldAlt />,
    content:
      "We equip startups with tools and strategies to compete in regional and global markets, including:",
  },
];

const contentservices = [
  {
    title: "Ideation Track (Pre-incubation):",
    description:
      "Idea validation, problem-solution alignment, market research, and business model formulation.",
  },
  {
    title: "Launch Track (Incubation): ",
    description:
      "MVP development, customer acquisition strategies, revenue testing, and operational setup.",
  },
  {
    title: "Growth Track (Acceleration):",
    description:
      "Market expansion, team development, fundraising support, and investment readiness.",
  },
];

const capacity = [
  {
    title: "Strategic planning & founder coaching",
  },
  {
    title: "Legal, marketing, and financial advisory",
  },
  {
    title: "Technical product development guidance",
  },
  {
    title: "Monthly mentor check-ins and performance reviews",
  },
];

const startup = [
  {
    title: "Co-working and meeting spaces",
  },
  {
    title: "Access to local networks (investors, professionals, media)",
  },
  {
    title: "Learning events, workshops, and startup showcases",
  },
  {
    title: "Peer-to-peer collaboration and cross-country exposure",
  },
];

const ecosystem = [
  {
    title: "Investor readiness workshops",
  },
  {
    title: "Data room and financial documentation support ",
  },
  {
    title: "Pitch deck reviews and practice",
  },
  {
    title: "Participation in NexaGrowth Demo Days",
  },
];

const readiness = [
  {
    title: "Cross-border compliance advisory",
  },
  {
    title: "International partnership facilitation",
  },
  {
    title: "Diaspora and global diaspora-led venture linkages",
  },
  {
    title: "Go-to-market strategies beyond local markets",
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
      case 4:
        return readiness;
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
