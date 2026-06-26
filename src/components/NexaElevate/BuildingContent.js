// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/LeadershipContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "The NexaGrowth Forum:",
    description:
      "An annual gathering of entrepreneurs, ecosystem enablers, policymakers, and development actors to share insights, discuss trends, and forge strategic partnerships.",
  },
  {
    title: "Pan-African Entrepreneur Network:",
    description:
      "An online collaborative platform where entrepreneurs from across the continent can connect, share resources, access opportunities, and support one another.",
  },
  {
    title: "Thematic Initiatives:",
    description:
      "Special community-driven projects focused on tackling pressing issues such as youth unemployment, gender equity, digital inclusion, and climate resilience.",
  },
  {
    title: "Local Chapters & Events:",
    description:
      "Regionally hosted networking events, fireside chats, and roundtables to maintain a grassroots connection with entrepreneurs on the ground.",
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
          <h2>Community Building</h2>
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
