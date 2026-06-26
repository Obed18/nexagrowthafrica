import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "Digital Business Strategy Development",
    icon: <FaSeedling />,
    content:
      "We work with ecosystem stakeholders to conceptualize, structure, and deliver high-impact startup programs, Services include:",
  },
  {
    title: "Platform Integration & Digital Infrastructure",
    icon: <FaCheckCircle />,
    content:
      "We support startups in building or integrating digital tools to streamline operations, marketing, and customer experience. Areas covered:",
  },
  {
    title: "Digital Marketing & Growth Hacking",
    icon: <FaClipboardCheck />,
    content:
      "We provide entrepreneurs with the digital marketing know-how and execution tools to attract, engage, and convert their target audience. Support includes:",
  },
  {
    title: "Innovation Commercialization",
    icon: <FaShieldAlt />,
    content:
      "Turning ideas into revenue-generating products is critical. We help entrepreneurs transform innovative concepts and prototypes into market-ready solutions. Services offered:",
  },
  {
    title: "AI, Data & Emerging Tech Tools for Startups",
    icon: <FaShieldAlt />,
    content:
      "We help entrepreneurs harness smart tools to enhance decision-making, automate processes, and stay ahead of trends. Solutions we provide:",
  },
];

const focus = [
  {
    title: "Digital business model design    ",
  },
  {
    title: "Product-market fit and digital transformation mapping",
  },
  {
    title: "Tech stack planning (platforms, tools, integrations)",
  },
  {
    title: "Digital brand positioning and go-to-market strategy",
  },
];

const areas = [
  {
    title: "Website & mobile app development planning",
  },
  {
    title: "CRM, ERP, and eCommerce platform integrations",
  },
  {
    title:
      "Payments and logistics automation (e.g., Flutterwave, Paystack, Hubtel) ",
  },
  {
    title: "Cloud services, workflow automation, and internal tech setup    ",
  },
];

const support = [
  {
    title: "Brand identity and content development    ",
  },
  {
    title: "SEO, SEM, and social media strategy   ",
  },
  {
    title: "Funnel creation and audience targeting  ",
  },
  {
    title: "Analytics, tracking, and campaign optimization    ",
  },
  {
    title: "Low-cost customer acquisition strategies for African markets ",
  },
];

const innovation = [
  {
    title: "MVP (Minimum Viable Product) development support    ",
  },
  {
    title: "Intellectual property advisory (copyrights, trademarks, etc.)    ",
  },
  {
    title: "Product testing and iteration",
  },
  {
    title: "Commercialization strategy and investor preparation  ",
  },
];

const solutions = [
  {
    title: "AI-powered market research tools    ",
  },
  {
    title: "Customer data and analytics dashboards  ",
  },
  {
    title: "Chatbots, automation tools, and no-code/low-code platforms  ",
  },
  {
    title:
      "Use of Blockchain, IoT, and other frontier tech in practical business models",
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
        return focus;
      case 1:
        return areas;
      case 2:
        return support;
      case 3:
        return innovation;
      case 4:
        return solutions;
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
