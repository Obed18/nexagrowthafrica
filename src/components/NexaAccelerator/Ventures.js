// src/components/WhatWeDoSection.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/NexaPartners/Services.css";

const services = [
  {
    title: "Ideation Track (Pre-incubation):",
    description:
      "Idea validation, problem-solution alignment, market research, and business model formulation.    ",
  },
  {
    title: "Launch Track (Incubation):",
    description:
      "MVP development, customer acquisition strategies, revenue testing, and operational setup.      ",
  },
  {
    title: "Growth Track (Acceleration):",
    description:
      "Market expansion, team development, fundraising support, and investment readiness.",
  },
];

const capacity = [
  {
    title: "Strategic planning & founder coaching      ",
  },
  {
    title: "Legal, marketing, and financial advisory",
  },
  {
    title: "Technical product development guidance",
  },
  {
    title: "Monthly mentor check-ins and performance reviews",
  },
];

const startup = [
  {
    title: "Co-working and meeting spaces",
  },
  {
    title: "Access to local networks (investors, professionals, media)",
  },
  {
    title: "Learning events, workshops, and startup showcases",
  },
  {
    title: "Peer-to-peer collaboration and cross-country exposure",
  },
];

const ecosystem = [
  {
    title: "Investor readiness workshops    ",
  },
  {
    title: "Data room and financial documentation support    ",
  },
  {
    title: "Pitch deck reviews and practice ",
  },
  {
    title: "Participation in NexaGrowth Demo Days",
  },
  {
    title: "Introductions to VCs, angels, impact funds, and grant providers",
  },
];

const global = [
  {
    title: "Cross-border compliance advisory    ",
  },
  {
    title: "International partnership facilitation",
  },
  {
    title: "Diaspora and global diaspora-led venture linkages",
  },
  {
    title: "Go-to-market strategies beyond local markets",
  },
];

const focus = [
  {
    title: "Business modeling and value proposition design",
  },
  {
    title: "Lean startup principles and MVP development",
  },
  {
    title: "Customer discovery and validation",
  },
  {
    title: "Financial literacy and pricing",
  },
  {
    title: "Digital marketing, branding, and sales",
  },
  {
    title: "Team building, leadership, and investor pitching",
  },
];

const areas = [
  {
    title: "Video lessons, quizzes, and downloadable tools    ",
  },
  {
    title: "Peer learning forums and mentorship chats",
  },
  {
    title: "Completion certificates and alumni group access      ",
  },
  {
    title: "Affordable and data-efficient for rural/low-bandwidth learners ",
  },
];

const courses = [
  {
    title: "Startup 101 (From Idea to Business)    ",
  },
  {
    title: "Fundraising & Financial Management    ",
  },
  {
    title: "Social Entrepreneurship in Africa    ",
  },
  {
    title: "Branding & Digital Visibility",
  },
  {
    title: "Tech Tools for Small Businesses",
  },
];

const support = [
  {
    title: "Group coaching, masterclasses, and expert roundtables",
  },
  {
    title:
      "Sector-specific modules (agribusiness, fintech, creative economy, health)",
  },
  {
    title: "In-person retreats or blended learning options    ",
  },
  {
    title: "Partner-supported alumni networks and investment exposure ",
  },
];

const innovation = [
  {
    title: "Storytelling-based lessons and relatable case studies    ",
  },
  {
    title: "Use of audio, illustrations, roleplay, and mobile-friendly design ",
  },
  {
    title: "Partnerships with radio and community centers for outreach",
  },
];

const solutions = [
  {
    title: "AI-powered market research tools    ",
  },
  {
    title: "Customer data and analytics dashboards  ",
  },
  {
    title: "Chatbots, automation tools, and no-code/low-code platforms  ",
  },
  {
    title:
      "Use of Blockchain, IoT, and other frontier tech in practical business models",
  },
];

const strategy = [
  {
    title: "Market analysis dashboards",
  },
  {
    title: "Industry and competitor insight tools    ",
  },
  {
    title: "Business planning software powered by AI    ",
  },
  {
    title: "Customer and pricing intelligence platforms",
  },
];

const leadership = [
  {
    title:
      "Access to an investor and grant database (VCs, angel networks, impact funds)      ",
  },
  {
    title:
      "Pitch deck templates, review tools, and investor outreach guides    ",
  },
  {
    title: "Data room checklist and templates for due diligence",
  },
  {
    title: "Personalized coaching for funding applications",
  },
];
const policy = [
  {
    title: "Business plan and model canvas templates ",
  },
  {
    title: "Budgeting and financial projection spreadsheets",
  },
  {
    title: "Marketing strategy documents and sales funnels    ",
  },
  {
    title: "HR onboarding kits and team productivity tools",
  },
  {
    title: "Customer journey maps and workflow automation templates",
  },
];

const enablement = [
  {
    title: "Sample term sheets, NDAs, partnership agreements ",
  },
  {
    title: "Company registration checklists",
  },
  {
    title: "Pro bono legal advisory sessions with Nexa partner firms",
  },
  {
    title: "IP (intellectual property) awareness and protection resources ",
  },
];

const technology = [
  {
    title: "CRM, ERP, and project management tool recommendations ",
  },
  {
    title:
      "Free/discounted access to tools (Airtable, Notion, Canva, Trello, etc.)    ",
  },
  {
    title: "Website and eCommerce builder toolkits",
  },
  {
    title: "Remote work, team collaboration, and customer service tools",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const WhatWeDoSection = () => {
  return (
    <section className="what-we-do-section">
      <p className="section-subtitle">What We Do</p>
      <motion.p className="section-subtitle" variants={itemVariants}>
        STARTUP INCUBATION
        <br />{" "}
        <span className="tag-line">
          A Pan-African Launchpad for Africa’s Boldest Founders.
        </span>
      </motion.p>
      <motion.p variants={itemVariants} className="Paragraph">
        NexaGrowth Africa’s Startup Incubation program is a high-impact platform
        designed to nurture Africa’s most promising early-stage and growth-stage
        startups through tailored, hands-on support. We help entrepreneurs
        transform ideas into viable businesses, achieve market traction, and
        prepare for sustainable scaling and investment.
      </motion.p>
      <motion.p variants={itemVariants} className="Paragraph">
        Our incubation framework combines localized knowledge, world-class
        mentorship, and Pan-African reach to provide startups with the tools,
        networks, and resources they need to thrive in competitive markets.
      </motion.p>
      <motion.div
        className="what-we-do-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <strong>Core Components</strong>
        <p className="Paragraph">
          <strong>1. Startup Lifecycle Incubation –</strong>We provide
          customized incubation tracks for different stages of startup maturity:
        </p>
        <div className="elevate-services-grid">
          {services.map((service, index) => (
            <div key={index} className="elevate-service-card">
              <h3 className="elevate-service-card-h3">{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
        <p className="Paragraph">
          <strong>2. Mentorship & Advisory Support – </strong>Each incubated
          startup is paired with sector-relevant mentors and domain experts who
          provide tailored, hands-on guidance.
        </p>
        <strong>Support includes:</strong>{" "}
        <div className="elevate-services-grid">
          {capacity.map((capacity, index) => (
            <div key={index} className="elevate-service-card">
              <h3 className="elevate-service-card-h3">{capacity.title}</h3>
              <p>{capacity.description}</p>
            </div>
          ))}
        </div>
        <p className="Paragraph">
          <strong>3. Innovation Hubs & Community –</strong> Nexa operates a
          growing network of innovation hubs and virtual incubation labs across
          key African cities and regions. These hubs serve as collaboration
          spaces, learning centers, and entrepreneurial communities.
        </p>
        <strong>Hub Services:</strong>{" "}
        <div className="elevate-services-grid">
          {startup.map((startup, index) => (
            <div key={index} className="elevate-service-card">
              <h3 className="elevate-service-card-h3">{startup.title}</h3>
              <p>{startup.description}</p>
            </div>
          ))}
        </div>
        <p className="Paragraph">
          <strong>4. Demo Days & Funding Access –</strong> We prepare startups
          for funding through intensive pitch development and curated investor
          engagements.
        </p>
        <strong>Activities include:</strong>{" "}
        <div className="elevate-services-grid">
          {ecosystem.map((ecosystem, index) => (
            <div key={index} className="elevate-service-card">
              <h3 className="elevate-service-card-h3">{ecosystem.title}</h3>
              <p>{ecosystem.description}</p>
            </div>
          ))}
        </div>
        <p className="Paragraph">
          <strong>5. Global Market Readiness –</strong> We equip startups with
          tools and strategies to compete in regional and global markets,
          including:
        </p>
        <strong>Activities include:</strong>{" "}
        <div className="elevate-services-grid">
          {global.map((global, index) => (
            <div key={index} className="elevate-service-card">
              <h3 className="elevate-service-card-h3">{global.title}</h3>
              <p>{global.description}</p>
            </div>
          ))}
        </div>
        <p className="section-subtitle">
          ENTREPRENEURIAL TRAINING <br />{" "}
          <span className="tag-line">
            Building Africa’s Next Generation of Skilled, Resilient
            Entrepreneurs
          </span>
        </p>
        <p className="Paragraph">
          At NexaGrowth Africa, we believe that knowledge is power—but applied
          knowledge is transformation. Our Entrepreneurial Training programs are
          built to empower aspiring and existing entrepreneurs with the
          practical skills, tools, and entrepreneurial mindset needed to launch,
          grow, and sustain high-impact ventures across Africa.
        </p>
        <motion.div
          className="what-we-do-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <p className="Paragraph">
            We focus especially on youth, women, and rural innovators,
            recognizing the systemic challenges they face and designing
            inclusive training experiences that meet them where they are.
            Whether you’re turning your first idea into a business or seeking to
            scale an existing venture, our programs are designed to ensure
            real-world outcomes, not just classroom theory.
          </p>
          <strong>What We Offer</strong>{" "}
          <p className="Paragraph">
            We deliver high-quality, accessible training through multiple
            learning formats, ensuring entrepreneurs across regions, languages,
            and income levels can participate and grow.
          </p>
          <p className="Paragraph">
            <strong>1. Bootcamps & Accelerator Clinics –</strong> Our
            short-term, intensive bootcamps are designed to fast-track
            entrepreneurial capacity in critical business areas.
          </p>
          <strong>Topics include:</strong>{" "}
          <div className="elevate-services-grid">
            {focus.map((focus, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{focus.title}</h3>
                <p>{focus.description}</p>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>2. Nexa Digital Academy (Online Training) – </strong>
            Our virtual learning platform offers self-paced and instructor-led
            courses, making entrepreneurial education available across Africa —
            anytime, anywhere.
          </p>
          <strong>Features:</strong>{" "}
          <div className="elevate-services-grid">
            {areas.map((areas, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{areas.title}</h3>
                <p>{areas.description}</p>
              </div>
            ))}
          </div>
          <strong>Popular Courses:</strong>{" "}
          <div className="elevate-services-grid">
            {courses.map((courses, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{courses.title}</h3>
                <p>{courses.description}</p>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>3. Advanced Leadership & Business Academies –</strong> These
            are high-touch, cohort-based programs for mid-level entrepreneurs
            and emerging ecosystem leaders seeking to scale impact and build
            networks.
          </p>
          <strong>Program Features:</strong>{" "}
          <div className="elevate-services-grid">
            {support.map((support, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{support.title}</h3>
                <p>{support.description}</p>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>4. Localized & Inclusive Training Design –</strong>
            We develop and deliver training in major African languages and
            dialects, and adapt content for different literacy levels, cultures,
            and contexts.
          </p>
          <p className="Paragraph">
            <strong>Languages Supported: </strong>
            English, French, Swahili, Hausa, Twi (with the capacity to expand)
          </p>
          <strong>Approach:</strong>{" "}
          <div className="elevate-services-grid">
            {innovation.map((innovation, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{innovation.title}</h3>
                <p>{innovation.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <p className="section-subtitle">
          STARTUP RESOURCES & TOOLKITS
          <br />{" "}
          <span className="tag-line">
            Equipping Entrepreneurs with the Right Tools to Build, Grow, and
            Succeed{" "}
          </span>
        </p>
        <p className="Paragraph">
          At NexaGrowth Africa, we recognize that even the most visionary
          entrepreneurs struggle without access to the right tools, knowledge,
          and support systems. That’s why our Startup Resources & Toolkits
          offering is designed to provide startups—especially in under-resourced
          environments—with critical operational tools, expert advisory, and
          tech-powered solutions to help them work smarter, grow faster, and
          build resilient businesses.
        </p>
        <motion.div
          className="what-we-do-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <p className="Paragraph">
            These resources bridge common gaps faced by African startups in
            finance, strategy, operations, legal, technology, and
            fundraising—allowing entrepreneurs to focus more on building and
            less on figuring it out alone.
          </p>
          <strong>What We Offer</strong>{" "}
          <p className="Paragraph">
            <strong>
              1. AI-Powered Market & Business Intelligence Tools –
            </strong>
            We provide access to smart tools that help startups make informed
            decisions, assess market trends, and identify growth opportunities.
          </p>
          <strong>Includes:</strong>{" "}
          <div className="elevate-services-grid">
            {strategy.map((strategy, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{strategy.title}</h3>
                <p>{strategy.description}</p>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>2. Investor Access & Funding Support Tools – </strong>
            We help startups find, prepare for, and approach the right investors
            through curated tools and databases.
          </p>
          <strong>Includes:</strong>{" "}
          <div className="elevate-services-grid">
            {leadership.map((leadership, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{leadership.title}</h3>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>3. Business Planning & Operational Templates –</strong>{" "}
            Founders get access to downloadable, customizable templates covering
            key business functions.
          </p>
          <strong>Includes:</strong>{" "}
          <div className="elevate-services-grid">
            {policy.map((policy, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{policy.title}</h3>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>4. Legal & Compliance Support – </strong>
            We offer legal education, templates, and partner services to help
            startups navigate contracts, registration, and compliance issues.
          </p>
          <strong>Includes:</strong>{" "}
          <div className="elevate-services-grid">
            {enablement.map((enablement, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{enablement.title}</h3>
              </div>
            ))}
          </div>
          <p className="Paragraph">
            <strong>5. Technology & Productivity Tools – </strong>
            We guide startups in selecting and implementing essential software
            to automate, scale, and collaborate effectively.
          </p>
          <strong>Includes:</strong>{" "}
          <div className="elevate-services-grid">
            {technology.map((technology, index) => (
              <div key={index} className="elevate-service-card">
                <h3 className="elevate-service-card-h3">{technology.title}</h3>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhatWeDoSection;
