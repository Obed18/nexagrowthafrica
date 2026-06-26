import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoFlashOutline } from "react-icons/io5";
import { VscAccount } from "react-icons/vsc";
import { MdOutlineAnalytics } from "react-icons/md";
import { HiOutlineGlobe } from "react-icons/hi";
import "../styles/TargetMarkets.css";

const cards = [
  {
    id: "startups",
    title: "Startups",
    icon: <IoFlashOutline />,
    content: `Early-stage and growth-phase companies developing innovative solutions across key sectors including AgriTech, FinTech, HealthTech, EdTech, and CleanTech.`,
    stats: [
      { label: "Startups Supported", value: "3,500+" },
      { label: "Survival Rate", value: "75%" },
      { label: "Average Growth", value: "3.2x" },
    ],
  },
  {
    id: "women",
    title: "Women Entrepreneurs",
    icon: <VscAccount />,
    content: `Female business owners and professionals building enterprises with dedicated programs addressing gender-specific challenges in business development and access to finance.`,
    stats: [
      { label: "Women-Led Businesses", value: "3,500+" },
      { label: "Funding Secured", value: "$28M" },
      { label: "Mentors", value: "450+" },
    ],
  },
  {
    id: "youth",
    title: "Youth",
    icon: <MdOutlineAnalytics />,
    content: `Young innovators aged 18-35, including university students, recent graduates, and aspiring entrepreneurs entering the workforce with fresh ideas and digital-first approaches.`,
    stats: [
      { label: "Youth Trained", value: "2500+" },
      { label: "Coutries", value: "30+" },
      { label: "Universities Partnered", value: "45" },
    ],
  },
  {
    id: "diaspora",
    title: "Diaspora",
    icon: <HiOutlineGlobe />,
    content: `African professionals living abroad seeking to invest in, start, or support businesses on the continent, leveraging their global experience and networks to drive innovation.`,
    stats: [
      { label: "Investment Facilitated", value: "$45M+" },
      { label: "Country of origin", value: "65+" },
      { label: "Projects Launched", value: "320" },
    ],
  },
];

export default function TargetMarkets() {
  const [active, setActive] = useState("startups");

  return (
    <div className="target-markets-section">
      <h2>
        Target <span className="highlight">Markets</span>
      </h2>
      <p className="subheading">
        Our programs and services are designed to meet the specific needs of
        diverse groups across Africa's entrepreneurial ecosystem.
      </p>
      <div className="card-grid">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            onClick={() => setActive(card.id)}
            className={`marketing-card ${active === card.id ? "active" : ""}`}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            layout
          >
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            {active === card.id && (
              <motion.div
                className="details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p>{card.content}</p>
                <div className="stats">
                  {card.stats.map((stat, idx) => (
                    <div key={idx} className="stat-box">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
