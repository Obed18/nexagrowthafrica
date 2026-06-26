import { motion } from "framer-motion";
import "../styles/NexaPartners/Hero.css";

export default function HeroSection() {
  return (
    <section className="Partners-hero-section">
      <div className="overlay">
        <motion.div
          className="Partners-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        ></motion.div>
      </div>
    </section>
  );
}
