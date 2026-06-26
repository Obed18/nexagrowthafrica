// ComplianceContent.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/ConsultingContent.css";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Bootcamps & Accelerator Clinics",
    description:
      "Our short-term, intensive bootcamps are designed to fast-track entrepreneurial capacity in critical business areas. Topics include:",
    list: [
      "Business modeling and value proposition design",
      "Lean startup principles and MVP development",
      "Financial literacy and pricing",
      "Digital marketing, branding, and sales",
      "Team building, leadership, and investor pitching",
    ],
  },
  {
    title: "Nexa Digital Academy (Online Training)",
    description:
      "Our virtual learning platform offers self-paced and instructor-led courses, making entrepreneurial education available across Africa — anytime, anywhere. Features:",
    list: [
      "Video lessons, quizzes, and downloadable tools",
      "Peer learning forums and mentorship chats",
      "Completion certificates and alumni group access",
      "Peer learning forums and mentorship chats",
      "Affordable and data-efficient for rural/low-bandwidth learners",
    ],
  },
  {
    title: "Advanced Leadership & Business Academies",
    description:
      "These are high-touch, cohort-based programs for mid-level entrepreneurs and emerging ecosystem leaders seeking to scale impact and build networks. Program Features",
    list: [
      "Group coaching, masterclasses, and expert roundtables",
      "Sector-specific modules (agribusiness, fintech, creative economy, health)",
      "In-person retreats or blended learning options",
      "Partner-supported alumni networks and investment exposure ",
    ],
  },
  {
    title: "Localized & Inclusive Training Design",
    description:
      "We develop and deliver training in major African languages and dialects, and adapt content for different literacy levels, cultures, and contexts.",
    subtitle: "Languages Supported: ",
    subtext:
      "English, French, Swahili, Hausa, Twi (with the capacity to expand)",
    list: [
      "Storytelling-based lessons and relatable case studies",
      "Use of audio, illustrations, roleplay, and mobile-friendly design",
      "Partnerships with radio and community centers for outreach",
    ],
    popular: "Popular Courses",
    courses: [
      "Startup 101 (From Idea to Business)",
      "Fundraising & Financial Management",
      "Social Entrepreneurship in Africa ",
      "Branding & Digital Visibility",
      "Tech Tools for Small Businesses",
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
          <h6>Nexa Accelerator Hub</h6>
          <h2>ENTREPRENEURIAL TRAINING</h2>
        </div>
      </div>
      <div className="compliance-text">
        <section className="services-section">
          <div className="services-intro">
            <p>
              Building Africa’s Next Generation of Skilled, Resilient
              Entrepreneurs At NexaGrowth Africa, we believe that knowledge is
              power—but applied knowledge is transformation. Our Entrepreneurial
              Training programs are built to empower aspiring and existing
              entrepreneurs with the practical skills, tools, and
              entrepreneurial mindset needed to launch, grow, and sustain
              high-impact ventures across Africa.
            </p>
            <p>
              <strong>What We Offer</strong>
            </p>
            <p>
              We deliver high-quality, accessible training through multiple
              learning formats, ensuring entrepreneurs across regions,
              languages, and income levels can participate and grow.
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
                {service.subtitle && <h5>{service.subtitle}</h5>}
                {service.subtext && <p>{service.subtext}</p>}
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
                {service.popular && (
                  <p>
                    <strong>{service.popular}</strong>
                  </p>
                )}
                {service.courses && (
                  <ul>
                    {service.courses.map((course, i) => (
                      <li key={i}>
                        {typeof course === "string" ? (
                          course
                        ) : (
                          <>{course.courses}</>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
};

export default ComplianceContent;
