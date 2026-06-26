import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import "/src/styles/values.css";

const services = [
  {
    title: "Student Programs",
    content:
      "Igniting the Next Generation of Innovators Our Student Programs cultivate entrepreneurial mindsets among Africa’s youth by integrating innovation directly into academic environments. These initiatives inspire students to think critically, solve real-world problems, and pursue ventures that have lasting social and economic impact.",
    subtitle: "Key Components",
    firstsubtext: "Campus Hubs: ",
    firstcomponents:
      "Entrepreneurial innovation hubs within universities and tertiary institutions to foster ideation, mentorship, and project incubation.",
    secondsubtext: "Pan-African Student Competitions:  ",
    secondcomponents:
      "Cross-border pitch events and hackathons that challenge students to develop scalable business solutions.",
    thirdsubtext: "Practical Skill Development:",
    thirdcomponents:
      "Workshops and bootcamps in areas such as design thinking, lean startup methodology, digital marketing, financial literacy, and sustainable business models.",
    fourthsubtext: "Leadership & Mentorship:",
    fourthcomponents:
      "Access to seasoned entrepreneurs, industry leaders, and alumni for personal and professional guidance.",
  },
  {
    title: "Community Building ",
    content:
      "Connecting Ecosystems for Collective Growth At the heart of Nexa Elevate is the belief that strong communities fuel strong economies. Our Community Building program is designed to create, strengthen, and sustain interconnected entrepreneurial ecosystems across Africa.",
    subtitle: "Key Components",
    firstsubtext: "The NexaGrowth Forum: ",
    firstcomponents:
      "An annual gathering of entrepreneurs, ecosystem enablers, policymakers, and development actors to share insights, discuss trends, and forge strategic partnerships.",
    secondsubtext: "Pan-African Entrepreneur Network: ",
    secondcomponents:
      "An online collaborative platform where entrepreneurs from across the continent can connect, share resources, access opportunities, and support one another.",
    thirdsubtext: "Thematic Initiatives: ",
    thirdcomponents:
      "Special community-driven projects focused on tackling pressing issues such as youth unemployment, gender equity, digital inclusion, and climate resilience.",
    fourthsubtext: "Local Chapters & Events:",
    fourthcomponents:
      "Regionally hosted networking events, fireside chats, and roundtables to maintain a grassroots connection with entrepreneurs on the ground.",
  },
  {
    title: "Startup Connect ",
    content:
      "Fueling Startup Growth Through Strategic Connections Startup Connect is Nexa Elevate’s flagship platform for startup acceleration, investment matchmaking, and market access. It is designed to help emerging African ventures gain visibility, attract funding, and scale across borders.",
    subtitle: "Key Components",
    firstsubtext: "Investor-Startup Matchmaking Events: ",
    firstcomponents:
      " Curated deal rooms and pitch sessions connecting startups with angel investors, venture capitalists, and donor-backed programs.",
    secondsubtext: "Knowledge Exchange Hubs: ",
    secondcomponents:
      "Workshops, masterclasses, and roundtables that offer startups practical insights into investment readiness, legal compliance, product-market fit, and market entry strategies.",
    thirdsubtext: "Startup Showcases: ",
    thirdcomponents:
      "Dedicated platforms for selected startups to present their innovations to local and international stakeholders, including corporates and development agencies.",
    fourthsubtext: "Business Support Services:",
    fourthcomponents:
      "Access to legal, financial, branding, and strategy support from NexaGrowth’s consulting arm.",
  },
  {
    title: "GO Start ",
    content:
      " Launching New Ventures with Confidence GO Start is Nexa Elevate’s incubation and launch-readiness program for early-stage entrepreneurs who are in the ideation or pre-revenue stages. It provides a structured pathway to move from concept to company.",
    subtitle: "Key Components",
    firstsubtext: "Founders’ Bootcamp: ",
    firstcomponents:
      "An intensive program focused on building the right foundation—value proposition, business model design, customer discovery, and MVP development.",
    secondsubtext: "Idea Validation Labs:  ",
    secondcomponents:
      "Real-world market testing opportunities, prototype feedback loops, and mentor critiques to fine-tune business ideas.",
    thirdsubtext: "Launch Strategy & Branding: ",
    thirdcomponents:
      "Training on go-to-market planning, digital branding, customer engagement, and launch-day execution.",
    fourthsubtext: "Post-Launch Support: ",
    fourthcomponents:
      "Continued advisory support, accountability sessions, and access to Startup Connect for funding and visibility.",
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
                    <p className="section-subtitle">{service.subtitle}</p>
                    <p className="Paragraph">
                      <strong>{service.firstsubtext}</strong>{" "}
                      {service.firstcomponents}
                    </p>
                    <p className="Paragraph">
                      <strong>{service.secondsubtext}</strong>{" "}
                      {service.secondcomponents}
                    </p>
                    <p className="Paragraph">
                      <strong>{service.thirdsubtext}</strong>{" "}
                      {service.thirdcomponents}
                    </p>
                    <p className="Paragraph">
                      <strong>{service.fourthsubtext}</strong>
                      {service.fourthcomponents}
                    </p>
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
