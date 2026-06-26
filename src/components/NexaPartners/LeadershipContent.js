// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/LeadershipContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Innovation Strategy & Ecosystem Design",
    description:
      "We help organizations and governments design innovation strategies that drive economic transformation and systemic change. Key Offerings:",
    list: [
      "Ecosystem mapping and gap analysis",
      "National or institutional innovation strategy development",
      "Design of innovation labs, startup support platforms,  and public-private innovation partnerships",
    ],
  },
  {
    title: "Leadership Development & Executive Coaching",
    description:
      "We deliver customized leadership programs that strengthen the capacity of executives, policymakers, and ecosystem leaders to drive innovation, lead change, and manage complexity. Key Offerings:",
    list: [
      "Leadership for Innovation Training (for public and private sector leaders), ",
      "Inclusive & Adaptive Leadership Bootcamps,",
      "Executive coaching and mentorship sessions,",
      "Curriculum design for academic and development institutions",
    ],
  },
  {
    title: "Policy Innovation & Institutional Reform",
    description:
      "We help organizations foster innovation cultures internally, improve adaptability, and implement processes that drive creativity, efficiency, and impact. Key Offerings:",
    list: [
      "Startup policy development and review, ",
      " Regulatory and administrative reform consulting,",
      "Development of national entrepreneurship strategies,",
      "Institutional transformation support (e.g., public universities, innovation agencies)",
    ],
  },
  {
    title: "Organizational Innovation Enablement",
    description:
      "Turning ideas into revenue-generating products is critical. We help entrepreneurs transform innovative concepts and prototypes into market-ready solutions. Key Offerings:",
    list: [
      "Innovation audits and design sprints",
      "Internal innovation culture building,",
      " Agile transformation and design thinking facilitation,",
      "Change management consulting",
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
          <h6>Nexa Partners</h6>
          <h2>Innovation & Leadership Consulting</h2>
        </div>
      </div>
      <div className="compliance-text">
        <section className="services-section">
          <div className="services-intro">
            <p>
              Catalyzing Transformational Leadership and Systemic Innovation
              Across Africa At NexaGrowth Africa, we believe that bold
              leadership and innovation systems are essential for sustainable
              development, organizational competitiveness, and startup ecosystem
              growth. Through our Innovation & Leadership Consulting service, we
              work with public institutions, corporates, academia, and NGOs to
              design strategic frameworks, develop innovation cultures, and
              build visionary leadership pipelines across Africa. This service
              empowers organizations to solve complex challenges, drive
              inclusive growth, and lead transformation in their respective
              sectors.{" "}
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
