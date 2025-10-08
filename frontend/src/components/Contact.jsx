// components/Contact.jsx (Fix for the same issue)

import React from "react";
// ❌ REMOVE THIS LINE: import { portfolioData } from "../data/portfolioData";

// 🚨 1. Accept 'data' as a prop
function Contact({ data }) {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      {/* 🚨 2. Use data.contact... instead of portfolioData.contact... */}
      <p>Email: <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a></p>
      <p>LinkedIn: <a href={data.contact.linkedin} target="_blank">{data.contact.linkedin}</a></p>
      <p>GitHub: <a href={data.contact.github} target="_blank">{data.contact.github}</a></p>
    </section>
  );
}

export default Contact;