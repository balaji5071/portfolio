// components/Contact.jsx (Fix for the same issue)

import React from "react";
// ❌ REMOVE THIS LINE: import { portfolioData } from "../data/portfolioData";

// 🚨 1. Accept 'data' as a prop
function Contact({ data }) {
  const contact = (data && data.contact) ? data.contact : {};
  const email = contact.email || 'balajich058@gmail.com';
  const linkedin = contact.linkedin || 'https://www.linkedin.com/in/chinthapanti-balaji-4238bb336/';
  const github = contact.github || 'https://github.com/balaji5071';

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
      <p>LinkedIn: <a href={linkedin} target="_blank" rel="noopener noreferrer">{linkedin}</a></p>
      <p>GitHub: <a href={github} target="_blank" rel="noopener noreferrer">{github.replace('https://', '')}</a></p>
    </section>
  );
}

export default Contact;