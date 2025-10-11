// components/Certificates.jsx

import React from "react";

// Helper: return true when a URL points to a common image file extension
const isImageUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  return /\.(jpeg|jpg|gif|png|svg|webp)(\?.*)?$/i.test(url);
};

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
          <p>Date: {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : '—'}</p>
          {/* Prefer a dedicated thumbnail if provided */}
          {cert.thumbnail && isImageUrl(cert.thumbnail) ? (
            <div style={{ marginTop: '8px' }}>
              <img src={cert.thumbnail} alt={cert.title} style={{ maxWidth: '280px', height: 'auto', borderRadius: 6, boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }} />
            </div>
          ) : cert.link && isImageUrl(cert.link) ? (
            <div style={{ marginTop: '8px' }}>
              <img src={cert.link} alt={cert.title} style={{ maxWidth: '280px', height: 'auto', borderRadius: 6, boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }} />
            </div>
          ) : cert.link ? (
            <a href={cert.link} target="_blank" rel="noopener noreferrer">Verify Credential</a>
          ) : null}
        </div>
      ))}
    </section>
  );
}

export default Certificates;