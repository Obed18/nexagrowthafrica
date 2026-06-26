// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/LeadershipContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "AI-Powered Market & Business Intelligence Tools",
    description:
      "We provide access to smart tools that help startups make informed decisions, assess market trends, and identify growth opportunities. Includes:",
    list: [
      "Market analysis dashboards",
      "Industry and competitor insight tools",
      "Business planning software powered by AI",
      "Customer and pricing intelligence platforms,",
    ],
  },
  {
    title: "Investor Access & Funding Support Tools",
    description:
      "We deliver customized leadership programs that strengthen the capacity of executives, policymakers, and ecosystem leaders to drive innovation, lead change, and manage complexity. Key Offerings:",
    list: [
      "Access to an investor and grant database (VCs, angel networks, impact funds)",
      "Pitch deck templates, review tools, and investor outreach guides",
      "Data room checklist and templates for due diligence",
      "Personalized coaching for funding applications",
    ],
  },
  {
    title: "Business Planning & Operational Templates",
    description:
      "Founders get access to downloadable, customizable templates covering key business functions. Includes:",
    list: [
      "Business plan and model canvas templates",
      "Budgeting and financial projection spreadsheets",
      "Financial literacy and pricing",
      "HR onboarding kits and team productivity tools",
      "Customer journey maps and workflow automation templates",
    ],
  },
  {
    title: "Legal & Compliance Support",
    description:
      "We offer legal education, templates, and partner services to help startups navigate contracts, registration, and compliance issues. Includes:",
    list: [
      "Sample term sheets, NDAs, partnership agreements",
      "Company registration checklists",
      "Pro bono legal advisory sessions with Nexa partner firms",
      "IP (intellectual property) awareness and protection resources",
    ],
  },
  {
    title: "Technology & Productivity Tools",
    description:
      "We guide startups in selecting and implementing essential software to automate, scale, and collaborate effectively.",
    list: [
      "CRM, ERP, and project management tool recommendations",
      "Free/discounted access to tools (Airtable, Notion, Canva, Trello, etc.)",
      "Website and eCommerce builder toolkits",
      "Digital marketing, branding, and sales",
      "Remote work, team collaboration, and customer service tools",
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
      <div className="leadership-header-image">
        <div className="overlay">
          <h6>Nexa Accelerator Hub</h6>
          <h2>STARTUP RESOURCES & TOOLKITS</h2>
        </div>
      </div>
      <div className="compliance-text">
        <section className="services-section">
          <div className="services-intro">
            <p>
              Powering Africa’s Digital Entrepreneurs with Strategy, Technology,
              and Growth At NexaGrowth Africa, we recognize that even the most
              visionary entrepreneurs struggle without access to the right
              tools, knowledge, and support systems. That’s why our Startup
              Resources & Toolkits offering is designed to provide
              startups—especially in under-resourced environments—with critical
              operational tools, expert advisory, and tech-powered solutions to
              help them work smarter, grow faster, and build resilient
              businesses. These resources bridge common gaps faced by African
              startups in finance, strategy, operations, legal, technology, and
              fundraising—allowing entrepreneurs to focus more on building and
              less on figuring it out alone.{" "}
            </p>
            <p>
              <strong>What We Offer</strong>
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
                <p>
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
