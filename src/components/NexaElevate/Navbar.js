import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import "/src/styles/Navbar.css";

const menuVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const sidebarVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { type: "tween", duration: 0.4 } },
  exit: { x: "100%", transition: { type: "tween", duration: 0.3 } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial="hidden"
        animate="visible"
        variants={menuVariants}
      >
        <Link to="/">
          <img src="/assets/logo.png" alt="Logo" className="logo" />
        </Link>
        <ul className="nav-links">
          <li>
            <a href="/">About</a>
          </li>
          <li className="dropdown">
            <a href="#">
              Programs <ChevronDown size={14} />
            </a>
            <div className="dropdown-menu">
              <Link to="/partners">Student Programs</Link>
              <Link to="/venture2">Community Building</Link>
              <Link to="/elevate">Startup Connect</Link>
              <Link to="/elevate">GO Start</Link>
            </div>
          </li>
          <li className="dropdown">
            <a href="#">
              Events
              <ChevronDown size={14} />
            </a>
            <div className="dropdown-menu">
              <Link to="/">Upcoming events and forums</Link>
              <Link to="/">Past event highlights and media</Link>
            </div>
          </li>
        </ul>
        {menuOpen ? (
          <X className="mobile-menu-icon" onClick={toggleMenu} />
        ) : (
          <Menu className="mobile-menu-icon" onClick={toggleMenu} />
        )}
      </motion.nav>

      {/* Overlay + Sidebar for mobile */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="sidebar-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="mobile-sidebar open"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              ref={sidebarRef}
            >
              <X className="sidebar-close-icon" onClick={toggleMenu} />
              <ul>
                <li>
                  <a href="/" onClick={toggleMenu}>
                    About
                  </a>
                </li>
                <li className="dropdown">
                  <span>
                    Programs <ChevronDown size={14} />
                  </span>
                  <div className="dropdown-menu">
                    <Link to="/partners">Student Programs</Link>
                    <Link to="/venture2">Community Building</Link>
                    <Link to="/elevate">Startup Connect</Link>
                    <Link to="/elevate">GO Start</Link>
                  </div>
                </li>
                <li className="dropdown">
                  <span>
                    Events
                    <ChevronDown size={14} />
                  </span>
                  <div className="dropdown-menu">
                    <Link to="/">Upcoming events and forums</Link>
                    <Link to="/">Past event highlights and media</Link>
                  </div>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
