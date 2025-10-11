// components/AdminPanel.jsx (Finalized)

import React, { useState } from 'react';
import './Admin.css'; 
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../hooks/usePortfolioData';

function AdminPanel({ data, addItem, deleteItem, updateItem, updateDetail, fetchData, saveAbout }) { 
  
  // --- Local State ---
  const [newSkill, setNewSkill] = useState('');
  const [newAbout, setNewAbout] = useState(data.about);
  const [newProject, setNewProject] = useState({ title: '', description: '', link: '' });
  const [editingProject, setEditingProject] = useState(null); 
  const [newCertificate, setNewCertificate] = useState({ 
    title: '', 
    issuingOrg: '', 
    issueDate: '' 
  });
  const [thumbnailFile, setThumbnailFile] = useState(null);
  // -------------------

  // Handlers
  const handleUpdateAbout = async () => {
    try {
      if (saveAbout) {
        await saveAbout({ about: newAbout });
      } else {
        updateDetail('about', newAbout);
      }
      alert('Strategic Vision updated!');
    } catch (err) {
      alert(err.message || 'Failed to save strategic vision');
    }
  };

  React.useEffect(() => {
    setNewAbout(data.about || '');
  }, [data.about]);

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      (async () => {
        try {
          await addItem('skills', { name: newSkill.trim() });
          setNewSkill('');
        } catch (err) {
          alert(err.message || 'Failed to add skill.');
        }
      })();
    }
  };

  const handleAddProject = () => {
      if (newProject.title.trim() && newProject.description.trim()) {
          (async () => {
            try {
              await addItem('projects', newProject);
              setNewProject({ title: '', description: '', link: '' });
            } catch (err) {
              alert(err.message || 'Failed to add project.');
            }
          })();
      }
  };
  
  const handleAddCertificate = () => {
    if (newCertificate.title.trim()) {
        (async () => {
          try {
            // Require a file (thumbnailFile) for certificate upload
            if (!thumbnailFile) {
              return alert('Please select a PNG or JPEG file for the certificate thumbnail.');
            }

            const form = new FormData();
            form.append('title', newCertificate.title);
            form.append('issuingOrg', newCertificate.issuingOrg);
            form.append('issueDate', newCertificate.issueDate);
            form.append('thumbnail', thumbnailFile);

            const token = sessionStorage.getItem('adminToken');
            const res = await fetch(`${API_BASE_URL}/certificates`, {
              method: 'POST',
              headers: token ? { Authorization: `Bearer ${token}` } : {},
              body: form
            });
            if (!res.ok) {
              const body = await res.json().catch(() => ({}));
              throw new Error(body.message || 'Failed to upload certificate');
            }
            await fetchData();
            setNewCertificate({ title: '', issuingOrg: '', issueDate: '' });
            setThumbnailFile(null);
          } catch (err) {
            alert(err.message || 'Failed to add certificate.');
          }
        })();
    } else {
        alert('Title is required for a certificate.');
    }
  };

  // Project Edit Handlers
  const startEditProject = (project) => {
    setEditingProject(project); 
  };

  const handleSaveProjectEdit = () => {
    if (editingProject.title.trim() && editingProject.description.trim()) {
      updateItem('projects', editingProject.id, {
        title: editingProject.title,
        description: editingProject.description,
        link: editingProject.link,
      });
      setEditingProject(null); 
      alert('Project updated successfully!');
    }
  };

  return (
    <div className="admin-panel-container">
      <h1> Dashboard 🔒</h1>
      
      <button 
        onClick={() => { sessionStorage.removeItem('isAdmin'); sessionStorage.removeItem('adminToken'); window.location.href = '/admin/login'; }}
        className="admin-switch-btn"
      >
        &larr; Logout
      </button>

      {/* 1. About Me / Strategic Vision Management */}
      <div className="admin-card">
        <h3>Update Strategic Vision (About)</h3>
        <textarea
          value={newAbout}
          onChange={(e) => setNewAbout(e.target.value)}
          rows="5"
          className="admin-textarea"
        />
        <button onClick={handleUpdateAbout} className="admin-btn admin-save-btn">
          Save Vision
        </button>
      </div>

      {/* 2. Skills Management */}
      <div className="admin-card">
        <h3>Manage Core Competencies (Skills)</h3>
        <ul className="admin-list"> 
          {data.skills.map((skill) => (
            <li key={skill.id} className="admin-list-item"> 
              <span>{skill.name}</span>
              <button 
                onClick={() => deleteItem('skills', skill.id)} 
                className="admin-btn admin-delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div className="admin-skill-add-container"> 
            <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="New core skill..."
                className="admin-input" 
            />
            <button onClick={handleAddSkill} className="admin-btn admin-add-btn">
                Add Skill
            </button>
        </div>
      </div>
      
      {/* 3. Projects Management */}
      <div className="admin-card">
        <h3>Manage High-Impact Projects</h3>
           <ul className="admin-list">
          {data.projects.map((project) => (
            <li key={project.id} className="admin-list-item"> 
              <strong>{project.title}</strong>
              <div className="admin-list-item-actions">
                  <button onClick={() => startEditProject(project)} className="admin-btn admin-edit-btn" style={{ backgroundColor: '#ffc107', color: '#111', marginRight: '10px' }}>
                    Edit
                  </button>
                  <button onClick={() => deleteItem('projects', project.id)} className="admin-btn admin-delete-btn">
                    Delete
                  </button>
              </div>
            </li>
          ))}
        </ul>

        {/* 🚨 MISSING EDIT FORM JSX IS ADDED HERE */}
        {editingProject && (
          <div className="admin-edit-form admin-card" style={{ marginTop: '20px', border: '1px solid #ffc107' }}>
            <h4>Editing: {editingProject.title}</h4>
            <div className="admin-project-form-container">
              <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject(p => ({ ...p, title: e.target.value }))}
                  placeholder="Project Title"
                  className="admin-input"
              />
              <textarea
                  value={editingProject.description}
                  onChange={(e) => setEditingProject(p => ({ ...p, description: e.target.value }))}
                  placeholder="Description"
                  rows="2"
                  className="admin-textarea"
              />
              <input
                  type="text"
                  value={editingProject.link}
                  onChange={(e) => setEditingProject(p => ({ ...p, link: e.target.value }))}
                  placeholder="Project Link (URL)"
                  className="admin-input"
              />
              <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
                  <button onClick={() => setEditingProject(null)} className="admin-btn" style={{ backgroundColor: '#6c757d', color: 'white' }}>
                      Cancel
                  </button>
                  <button onClick={handleSaveProjectEdit} className="admin-btn admin-save-btn">
                      Save Changes
                  </button>
              </div>
            </div>
          </div>
        )}

        {/* Add New Project Form */}
        <div className="admin-project-form-container">
            <h4>Add New Project</h4>
            <input type="text" value={newProject.title} onChange={(e) => setNewProject(p => ({ ...p, title: e.target.value }))} placeholder="Project Title" className="admin-input" />
            <textarea value={newProject.description} onChange={(e) => setNewProject(p => ({ ...p, description: e.target.value }))} placeholder="Description" rows="2" className="admin-textarea" />
            <input value={newProject.link} onChange={(e) => setNewProject(p => ({ ...p, link: e.target.value }))} placeholder="Project Link (URL)" className="admin-input" />
            <button onClick={handleAddProject} className="admin-btn admin-add-btn">
                Add New Project
            </button>
        </div>
      </div>

      {/* 4. CERTIFICATES MANAGEMENT */}
      <div className="admin-card">
        <h3>Manage Certifications</h3>
        <ul className="admin-list">
          {data.certificates && data.certificates.map((cert) => (
            <li key={cert.id} className="admin-list-item">
              <span>**{cert.title}** ({cert.issuingOrg})</span>
              <button 
                onClick={() => deleteItem('certificates', cert.id)} 
                className="admin-btn admin-delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Add Certificate Form */}
        <div className="admin-project-form-container">
            <h4>Add New Certificate</h4>
            <input type="text" placeholder="Title (e.g., AWS Certified)" className="admin-input" 
                value={newCertificate.title} onChange={(e) => setNewCertificate(p => ({ ...p, title: e.target.value }))} />
            <input type="text" placeholder="Issuing Organization" className="admin-input"
                value={newCertificate.issuingOrg} onChange={(e) => setNewCertificate(p => ({ ...p, issuingOrg: e.target.value }))} />
            <label style={{color: 'white', fontSize: '0.8rem', marginTop: '-10px'}}>Issue Date:</label>
            <input type="date" className="admin-input" 
                value={newCertificate.issueDate} onChange={(e) => setNewCertificate(p => ({ ...p, issueDate: e.target.value }))} />
            <input type="url" placeholder="Verification Link (URL)" className="admin-input"
                value={newCertificate.link} onChange={(e) => setNewCertificate(p => ({ ...p, link: e.target.value }))} />
      <input type="file" accept="image/png,image/jpeg" className="admin-input" onChange={(e) => setThumbnailFile(e.target.files[0] || null)} />
            <button onClick={handleAddCertificate} className="admin-btn admin-add-btn">
                Add Certificate
            </button>
        </div>
      </div>

    </div>
  );
}

export default AdminPanel;