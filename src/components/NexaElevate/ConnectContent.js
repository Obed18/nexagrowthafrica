// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/LeadershipContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Investor-Startup Matchmaking Events:",
    description:
      "Curated deal rooms and pitch sessions connecting startups with angel investors, venture capitalists, and donor-backed programs.",
  },
  {
    title: "Knowledge Exchange Hubs:",
    description:
      "Workshops, masterclasses, and roundtables that offer startups practical insights into investment readiness, legal compliance, product-market fit, and market entry strategies.",
  },
  {
    title: "Startup Showcases:",
    description:
      "Dedicated platforms for selected startups to present their innovations to local and international stakeholders, including corporates and development agencies.",
  },
  {
    title: "Business Support Services:",
    description:
      "Access to legal, financial, branding, and strategy support from NexaGrowth’s consulting arm.",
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
      <div className="leadership-header-image">
        <div className="overlay">
          <h6>Nexa Elevate</h6>
          <h2>Startup Connect</h2>
        </div>
      </div>
      <div className="compliance-text">
        <section className="services-section">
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
                <h2 className="content-heading">Key Components</h2>

                <div className="icon-text">
                  <CheckCircle size={24} className="content-check-icon" />
                  <h4>{service.title}</h4>
                </div>
                <p>{service.description}</p>
                <p>
                  <strong>{service.list}</strong>
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>{" "}
      </div>
    </motion.div>
  );
};

export default ComplianceContent;
