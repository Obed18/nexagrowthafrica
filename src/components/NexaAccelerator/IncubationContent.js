// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/ConsultingContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Startup Lifecycle Incubation",
    description:
      "We provide customized incubation tracks for different stages of startup maturity:",
    list: [
      {
        name: "Ideation Track (Pre-incubation)",
        meaning:
          "Idea validation, problem-solution alignment, market research, and business model formulation.",
      },
      {
        name: "Launch Track (Incubation)",
        meaning:
          "MVP development, customer acquisition strategies, revenue testing, and operational setup.",
      },
      {
        name: "Growth Track (Acceleration)",
        meaning:
          "Market expansion, team development, fundraising support, and investment readiness.",
      },
    ],
  },
  {
    title: "Mentorship & Advisory Support",
    description:
      "Each incubated startup is paired with sector-relevant mentors and domain experts who provide tailored, hands-on guidance.",
    list: [
      "Strategic planning & founder coaching",
      "Legal, marketing, and financial advisory",
      "Technical product development guidance",
      "Peer-to-peer collaboration and cross-country exposure",
    ],
  },
  {
    title: "Innovation Hubs & Community",
    description:
      "We prepare startups for funding through intensive pitch development and curated investor engagements.",
    list: [
      "Co-working and meeting spaces",
      "Access to local networks (investors, professionals, media)",
      "Learning events, workshops, and startup showcases",
      "Monthly mentor check-ins and performance reviews",
    ],
  },
  {
    title: "Demo Days & Funding Access",
    description:
      "We collaborate with governments, NGOs, universities, and corporates to strengthen innovation ecosystems by:",
    list: [
      "Investor readiness workshops",
      "Data room and financial documentation support",
      "Pitch deck reviews and practice",
      "Participation in NexaGrowth Demo Days",
    ],
  },
  {
    title: "Global Market Readiness",
    description:
      "We equip startups with tools and strategies to compete in regional and global markets, including:",
    list: [
      "Cross-border compliance advisory",
      "International partnership facilitation",
      "Diaspora and global diaspora-led venture linkages",
      "Go-to-market strategies beyond local markets",
    ],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ComplianceContent = () => {
  return (
    <motion.div
      className="compliance-content"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="consulting-header-image">
        <div className="overlay">
          <h6>Nexa Partners</h6>
          <h2>Digital Entrepreneurship Consulting</h2>
        </div>
      </div>

      <div className="compliance-text">
        <section className="services-section">
          <div className="services-intro">
            <p>
              Powering Africa’s Digital Entrepreneurs with Strategy, Technology,
              and Growth. In the digital age, success depends on how well
              entrepreneurs leverage technology to innovate, scale, and compete.
              NexaGrowth Africa’s Digital Entrepreneurship Consulting equips
              startups, SMEs, and ecosystem builders with the tools, strategies,
              and platforms needed to thrive in Africa’s rapidly evolving
              digital economy. We bridge the digital divide by supporting
              entrepreneurs to adopt, integrate, and commercialize emerging
              technologies that enhance productivity, visibility, and
              profitability.
            </p>
          </div>

          <motion.div
            className="services-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                variants={itemVariants}
              >
                <div className="icon-text">
                  <CheckCircle size={24} className="content-check-icon" />
                  <h4>{service.title}</h4>
                </div>
                <p>{service.description}</p>
                <ul>
                  {service.list.map((item, index) => (
                    <li key={index}>
                      {typeof item === "string" ? (
                        item
                      ) : (
                        <>
                          <strong>{item.name}</strong>: {item.meaning}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
};

export default ComplianceContent;
