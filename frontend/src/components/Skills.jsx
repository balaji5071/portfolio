// components/Skills.jsx (Corrected)

import React from "react";
// ❌ REMOVE THIS LINE: import { portfolioData } from "../data/portfolioData";

// 🚨 1. Accept 'data' as a prop
function Skills({ data }) {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <ul>
        {/* 🚨 2. Use data.skills instead of portfolioData.skills */}
        {data.skills.map((skill, index) => (
          // Note: If you are using the new data structure {id: 's1', name: "React"},
          // you should use skill.name, not just skill.
          <li key={skill.id || index}>{skill.name}</li> 
        ))}
      </ul>
    </section>
  );
}

export default Skills;