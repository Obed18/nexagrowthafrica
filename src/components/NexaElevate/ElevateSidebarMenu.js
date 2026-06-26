// SidebarMenu.jsx
import React from "react";
import { motion } from "framer-motion";
import "/src/styles/SidebarMenu.css";
import { FiChevronRight } from "react-icons/fi";

const menuItems = [
  "Student Programs",
  "Community Building",
  "Startup Connect",
  "GO Start",
];

const SidebarMenu = ({ onSelectTab, activeTab }) => {
  const getClassName = (item) => {
    const base = "menu-item";
    if (activeTab === item) {
      if (item === "Student Programs") return `${base} active student`;
      if (item === "Community Building") return `${base} active building`;
      if (item === "Startup Connect") return `${base} active connect`;
      if (item === "GO Start") return `${base} active start`;
    }
    return base;
  };

  return (
    <div className="sidebar-menu">
      {menuItems.map((item, index) => (
        <motion.div
          key={index}
          className={getClassName(item)}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.2, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => onSelectTab(item)}
        >
          <span>{item}</span>
          <FiChevronRight className="chevron-icon" />
        </motion.div>
      ))}
    </div>
  );
};

export default SidebarMenu;
