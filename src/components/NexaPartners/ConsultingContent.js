// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/ConsultingContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Digital Business Strategy Development",
    description:
      "We work with ecosystem stakeholders to conceptualize, structure, and deliver high-impact startup programs, Services include:",
    list: [
      "Digital business model design",
      "Product-market fit and digital transformation mapping",
      "Tech stack planning (platforms, tools, integrations)",
      "Digital brand positioning and go-to-market strategy",
    ],
  },
  {
    title: "Platform Integration & Digital Infrastructure",
    description:
      "We support startups in building or integrating digital tools to streamline operations, marketing, and customer experience. Areas covered:",
    list: [
      "Website & mobile app development planning",
      " CRM, ERP, and eCommerce platform integrations",
      "Payments and logistics automation (e.g., Flutterwave, Paystack, Hubtel)",
      " Cloud services, workflow automation, and internal tech setup",
    ],
  },
  {
    title: "Digital Marketing & Growth Hacking",
    description:
      "We provide entrepreneurs with the digital marketing know-how and execution tools to attract, engage, and convert their target audience. Support includes:",
    list: [
      "Brand identity and content development",
      "SEO, SEM, and social media strategy, ",
      "Analytics, tracking, and campaign optimization",
      "Low-cost customer acquisition strategies for African markets",
    ],
  },
  {
    title: "Innovation Commercialization",
    description:
      "Turning ideas into revenue-generating products is critical. We help entrepreneurs transform innovative concepts and prototypes into market-ready solutions. Services offered:",
    list: [
      "MVP (Minimum Viable Product) development support",
      "Intellectual property advisory (copyrights, trademarks, etc.)",
      " Product testing and iteration",
      "Commercialization strategy and investor preparation",
    ],
  },
  {
    title: "AI, Data & Emerging Tech Tools for Startups",
    description:
      "We help entrepreneurs harness smart tools to enhance decision-making, automate processes, and stay ahead of trends. Solutions we provide:",
    list: [
      "AI-powered market research tools",
      "Customer data and analytics dashboards,",
      "Chatbots, automation tools, and no-code/low-code platforms",
      "Use of Blockchain, IoT, and other frontier tech in practical business models",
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
              and Growth In the digital age, success depends on how well
              entrepreneurs leverage technology to innovate, scale, and compete.
              NexaGrowth Africa’s Digital Entrepreneurship Consulting equips
              startups, SMEs, and ecosystem builders with the tools, strategies,
              and platforms needed to thrive in Africa’s rapidly evolving
              digital economy. We bridge the digital divide by supporting
              entrepreneurs to adopt, integrate, and commercialize emerging
              technologies that enhance productivity, visibility, and
              profitability.{" "}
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
                  {service.list.map((item, i) => (
                    <li key={i}>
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
        </section>{" "}
      </div>
    </motion.div>
  );
};

export default ComplianceContent;
