// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/StartupContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Startup Program Design & Implementation",
    description:
      "We are committed to fostering an environment where innovation thrives, empowering entrepreneurs with the tools, resources, and support they need to create transformative solutions.",
    list: [
      "Bootcamps & Hackathons",
      "Accelerator & Incubation Programs",
      "Startup Clinics & Mentorship Series",
      "Sector-specific Entrepreneurship Labs (e.g., Agritech, Healthtech, Green Economy)",
    ],
  },
  {
    title: "Founder Capacity Building",
    description:
      "We equip entrepreneurs with the skills, tools, and confidence they need to lead, innovate, and scale:",
    list: [
      "Business Model Development (Lean Canvas, Value Proposition Design) ",
      "Financial Planning & Projections",
      "Pitch Deck Coaching & Investor Relations",
      "Customer Discovery & Product-Market Fit",
      "Growth Hacking and Sales Strategy",
    ],
  },
  {
    title: "Startup Advisory & Mentorship",
    description:
      "We provide 1-on-1 and group advisory sessions to help founders navigate real-world challenges such as:",
    list: [
      "Scaling operations",
      "Entering new markets",
      "Accessing funding",
      "Improving team dynamics",
      "Navigating compliance and regulation",
    ],
  },
  {
    title: "Ecosystem Development & Stakeholder Engagement",
    description:
      "We collaborate with governments, NGOs, universities, and corporates to strengthen innovation ecosystems by:",
    list: [
      "Mapping and analyzing entrepreneurship gaps and opportunities",
      "Designing youth/women/diaspora-focused startup policies",
      " Hosting convenings like innovation forums, pitch summits, and demo days",
      "Creating multi-stakeholder platforms for funding and networking",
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
      <div className="startup-header-image">
        <div className="overlay">
          <h6>Nexa Partners</h6>
          <h2>Entrepreneurship / Startup Consulting</h2>
        </div>
      </div>
      <div className="compliance-text">
        <section className="services-section">
          <div className="services-intro">
            <p>
              Empowering Founders. Building Resilient Startups. Transforming
              Ecosystems. Our Entrepreneurship & Startup Consulting arm is
              designed to support early-stage entrepreneurs, SMEs, innovation
              hubs, academic institutions, and development organizations in
              creating and scaling sustainable ventures across Africa. We
              deliver end-to-end, tailor-made solutions that drive startup
              success — from idea validation to investor readiness and market
              expansion. At NexaGrowth Africa, we don’t just consult — we
              co-create transformation. Our Focus Areas:{" "}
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
