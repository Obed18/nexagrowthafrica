import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCursorClick } from "react-icons/hi";
import { MdHub } from "react-icons/md";
import { IoAnalyticsSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import "../styles/EntitiesSection.css";

// Define the tabs
const tabs = [
  {
    id: "partners",
    label: "Partners",
    icon: <HiOutlineCursorClick />,
    path: "/partners",
  },
  {
    id: "accelerator",
    label: "Accelerator",
    icon: <MdHub />,
    path: "/accelerator",
  },
  {
    id: "elevate",
    label: "Elevate",
    icon: <IoAnalyticsSharp />,
    path: "/elevate",
  },
];

export default function EntitiesSection() {
  return (
    <div className="entities-container">
      <h2 className="entities-title">
        Our <span className="highlight">Ventures</span>
        <motion.div
          className="underline"
          layoutId="underline"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </h2>

      <p className="entities-description">
        Through our specialized ventures, we create a comprehensive support
        system for innovation and entrepreneurship across the African continent.
      </p>

      <div className="tab-buttons">
        {tabs.map((tab) => (
          <Link to={tab.path}>
            <button key={tab.id} className={"tab-button"}>
              <span className="icon">{tab.icon}</span> {tab.label}
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}
