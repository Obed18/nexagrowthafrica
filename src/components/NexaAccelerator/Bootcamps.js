import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FaSeedling, FaClipboardCheck, FaShieldAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "Bootcamps & Accelerator Clinics",
    icon: <FaSeedling />,
    content:
      "Our short-term, intensive bootcamps are designed to fast-track entrepreneurial capacity in critical business areas. Topics include:",
  },
  {
    title: " Nexa Digital Academy (Online Training)",
    icon: <FaCheckCircle />,
    content:
      "Our virtual learning platform offers self-paced and instructor-led courses, making entrepreneurial education available across Africa — anytime, anywhere. Features:",
  },
  {
    title: "Advanced Leadership & Business Academies",
    icon: <FaClipboardCheck />,
    content:
      "These are high-touch, cohort-based programs for mid-level entrepreneurs and emerging ecosystem leaders seeking to scale impact and build networks. Program Features",
  },
  {
    title: " Localized & Inclusive Training Design",
    icon: <FaShieldAlt />,
    content:
      "We develop and deliver training in major African languages and dialects, and adapt content for different literacy levels, cultures, and contexts.",
    subtitle: "Languages Supported: ",
    subtext:
      "English, French, Swahili, Hausa, Twi (with the capacity to expand)",
  },
];

const focus = [
  {
    title: "Business modeling and value proposition design",
  },
  {
    title: "Lean startup principles and MVP development",
  },
  {
    title: "Financial literacy and pricing",
  },
  {
    title: "Digital marketing, branding, and sales",
  },
  {
    title: "Team building, leadership, and investor pitching",
  },
];

const areas = [
  {
    title: "Video lessons, quizzes, and downloadable tools",
  },
  {
    title: "Peer learning forums and mentorship chats",
  },
  {
    title: "Completion certificates and alumni group access ",
  },
  {
    title: "Affordable and data-efficient for rural/low-bandwidth learners",
  },
];
const support = [
  {
    title: "Group coaching, masterclasses, and expert roundtables",
  },
  {
    title:
      "Sector-specific modules (agribusiness, fintech, creative economy, health)",
  },
  {
    title: "In-person retreats or blended learning options",
  },
  {
    title: "Partner-supported alumni networks and investment exposure",
  },
];

const innovation = [
  {
    title: "Storytelling-based lessons and relatable case studies",
  },
  {
    title: "Use of audio, illustrations, roleplay, and mobile-friendly design",
  },
  {
    title: "Partnerships with radio and community centers for outreach",
  },
];

const topic = [
  {
    title: "Popular Courses:",
  },
];

const courses = [
  {
    title: "Startup 101 (From Idea to Business)",
  },
  {
    title: "Fundraising & Financial Management",
  },
  {
    title: "Social Entrepreneurship in Africa ",
  },
  {
    title: "Branding & Digital Visibility",
  },
  {
    title: "Tech Tools for Small Businesses",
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
                    <p>
                      {service.subtitle}
                      <strong> {service.subtitle}</strong>
                    </p>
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

                    {/* Conditionally render topic and courses only for index === 1 */}
                    {index === 1 && (
                      <>
                        <div className="elevate-services-grid">
                          {topic.map((item, i) => (
                            <div
                              key={`topic-${i}`}
                              className="elevate-service-card"
                            >
                              <h3 className="elevate-service-card-h3">
                                {item.title}
                              </h3>
                            </div>
                          ))}
                        </div>
                        <div className="elevate-services-grid">
                          {courses.map((item, i) => (
                            <div
                              key={`course-${i}`}
                              className="elevate-service-card"
                            >
                              <h3 className="elevate-service-card-h3">
                                {item.title}
                              </h3>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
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
