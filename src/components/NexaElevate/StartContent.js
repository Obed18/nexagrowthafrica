// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/LeadershipContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Founders’ Bootcamp: ",
    description:
      "An intensive program focused on building the right foundation—value proposition, business model design, customer discovery, and MVP development.",
  },
  {
    title: "Idea Validation Labs:",
    description:
      "Real-world market testing opportunities, prototype feedback loops, and mentor critiques to fine-tune business ideas.",
  },
  {
    title: "Launch Strategy & Branding: ",
    description:
      "Training on go-to-market planning, digital branding, customer engagement, and launch-day execution.",
  },
  {
    title: "Post-Launch Support:",
    description:
      "Continued advisory support, accountability sessions, and access to Startup Connect for funding and visibility.",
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
          <h2>GO Start</h2>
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
