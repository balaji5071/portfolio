// components/Certificates.jsx

import React from "react";

function Certificates({ data }) {
  if (!data.certificates || data.certificates.length === 0) {
    return null; // Don't render if no certificates exist
  }

  return (
    <section id="certificates" className="certificates">
      <h2>Certificates & Achievements</h2>
      {data.certificates.map((cert) => (
        <div key={cert.id} className="certificate-card">
          <h3>{cert.title}</h3>
          <p>Issued by: {cert.issuingOrg}</p>
          <p>Date: {new Date(cert.issueDate).toLocaleDateString()}</p>
          <a href={cert.link} target="_blank" rel="noopener noreferrer">
            Verify Credential
          </a>
        </div>
      ))}
    </section>
  );
}

export default Certificates;