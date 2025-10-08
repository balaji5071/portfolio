// components/About.jsx (Corrected)

import React from "react";
// ❌ REMOVED: import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";

// 🚨 1. Accept 'data' as a prop
function About({ data }) {
  return (
    <motion.section
      id="about"
      className="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2>About Me</h2>
      {/* 🚨 2. Use data.about instead of portfolioData.about */}
      <p>{data.about}</p>
    </motion.section>
  );
}

export default About;