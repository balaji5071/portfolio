// components/Hero.jsx (Corrected)

import React from "react";
// Import removed correctly
import { motion } from "framer-motion";

// 🚨 1. The component must accept the 'data' prop
function Hero({ data }) {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* 🚨 2. Use 'data.name' and 'data.title' instead of 'portfolioData.name' */}
      <h1>Hello, I'm {data.name}</h1>
      <h2>{data.title}</h2>
    </motion.section>
  );
}

export default Hero;