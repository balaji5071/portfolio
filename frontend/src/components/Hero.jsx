// components/Hero.jsx (Corrected)

import React from "react";
import { motion } from "framer-motion";

// Enhanced Hero component — accepts `data` and renders name, title, about, CTAs and socials
function Hero({ data }) {
  const { name = "", title = "", about = "", contact = {} } = data || {};

  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
    : "B";

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-inner">
        <div className="hero-left">
          <h1>
            Hi, I'm <span className="hero-name">{name}</span>
          </h1>
          <h2 className="hero-title">{title}</h2>
         

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Contact Me
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>

          <div className="hero-socials">
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            {contact.github && (
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-avatar">
            {/* prefer explicit profileImage from data, otherwise use /profile.png from public */}
            {
              <img
                src={(data && data.profileImage) || "/profile1.png"}
                alt={name ? `Profile photo of ${name}` : "Profile photo"}
                className="hero-avatar-img"
                loading="lazy"
              />
            }
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;