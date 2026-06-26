import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "AI-Powered Market & Business Intelligence Tools",
    icon: <FaSeedling />,
    content:
      "We provide access to smart tools that help startups make informed decisions, assess market trends, and identify growth opportunities. Includes:",
  },
  {
    title: " Investor Access & Funding Support Tools",
    icon: <FaCheckCircle />,
    content:
      "We help startups find, prepare for, and approach the right investors through curated tools and databases. Includes:",
  },
  {
    title: "Business Planning & Operational Templates",
    icon: <FaClipboardCheck />,
    content:
      "Founders get access to downloadable, customizable templates covering key business functions. Includes:",
  },
  {
    title: "Legal & Compliance Support",
    icon: <FaShieldAlt />,
    content:
      "We offer legal education, templates, and partner services to help startups navigate contracts, registration, and compliance issues. Includes:",
  },
  {
    title: "Technology & Productivity Tools",
    icon: <FaShieldAlt />,
    content:
      "We guide startups in selecting and implementing essential software to automate, scale, and collaborate effectively.",
  },
];

const focus = [
  {
    title: "Market analysis dashboards",
  },
  {
    title: "Industry and competitor insight tools",
  },
  {
    title: "Business planning software powered by AI",
  },
  {
    title: "Customer and pricing intelligence platforms",
  },
];

const areas = [
  {
    title:
      "Access to an investor and grant database (VCs, angel networks, impact funds)",
  },
  {
    title: "Pitch deck templates, review tools, and investor outreach guides",
  },
  {
    title: "Data room checklist and templates for due diligence",
  },
  {
    title: "Personalized coaching for funding applications",
  },
];

const support = [
  {
    title: "Business plan and model canvas templates",
  },
  {
    title: "Budgeting and financial projection spreadsheets",
  },
  {
    title: "Marketing strategy documents and sales funnels",
  },
  {
    title: "HR onboarding kits and team productivity tools",
  },
  {
    title: "Customer journey maps and workflow automation templates",
  },
];

const innovation = [
  {
    title: "Sample term sheets, NDAs, partnership agreements",
  },
  {
    title: "Company registration checklists",
  },
  {
    title: "Pro bono legal advisory sessions with Nexa partner firms",
  },
  {
    title: "IP (intellectual property) awareness and protection resources",
  },
];

const solutions = [
  {
    title: "CRM, ERP, and project management tool recommendations",
  },
  {
    title:
      "Free/discounted access to tools (Airtable, Notion, Canva, Trello, etc.)",
  },
  {
    title: "Website and eCommerce builder toolkits",
  },
  {
    title: "Remote work, team collaboration, and customer service tools",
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
