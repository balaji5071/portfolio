// components/AdminPanel.jsx (Updated to use CSS classes)

import React, { useState } from 'react';
// Remove the styles object definition
import './Admin.css'; // Import the CSS file
// The component receives data, CRUD handlers, and setMode
function AdminPanel({ data, addItem, deleteItem, updateDetail, setMode }) {
  // Local state for forms
  const [newSkill, setNewSkill] = useState('');
  const [newAbout, setNewAbout] = useState(data.about);
  const [newProject, setNewProject] = useState({ title: '', description: '', link: '' });


  // Handlers for Simple Text Updates (About, Name, Title)
  const handleUpdateAbout = () => {
      updateDetail('about', newAbout);
      alert('Strategic Vision updated!'); // More executive tone
  };

  // Handlers for Skills (Add/Delete)
  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addItem('skills', { name: newSkill.trim() });
      setNewSkill('');
    }
  };

  // Handlers for Projects (Add/Delete)
  const handleAddProject = () => {
      if (newProject.title.trim() && newProject.description.trim()) {
          addItem('projects', newProject);
          setNewProject({ title: '', description: '', link: '' });
      }
  };

  return (
    // 🚨 Use class name 'admin-panel-container'
    <div className="admin-panel-container">
      <h1>CEO Admin Dashboard 🔒</h1>
      
      {/* 🚨 Use class name 'admin-switch-btn' */}
      <button 
        onClick={() => setMode('portfolio')} 
        className="admin-switch-btn"
      >
        &larr; View Portfolio
      </button>

      {/* 1. About Me / Strategic Vision Management */}
      {/* 🚨 Use class name 'admin-card' */}
      <div className="admin-card">
        <h3>Update Strategic Vision (About)</h3>
        <textarea
          value={newAbout}
          onChange={(e) => setNewAbout(e.target.value)}
          rows="5"
          className="admin-textarea" // 🚨 Use class name 'admin-textarea'
        />
        <button onClick={handleUpdateAbout} className="admin-btn admin-save-btn">
          Save Vision
        </button>
      </div>

      {/* 2. Skills Management */}
      <div className="admin-card">
        <h3>Manage Core Competencies (Skills)</h3>
        <ul className="admin-list"> {/* 🚨 Use class name 'admin-list' */}
          {data.skills.map((skill) => (
            <li key={skill.id} className="admin-list-item"> {/* 🚨 Use class name 'admin-list-item' */}
              <span>{skill.name}</span>
              <button 
                onClick={() => deleteItem('skills', skill.id)} 
                className="admin-btn admin-delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>

        <div className="admin-skill-add-container"> {/* 🚨 Use class for layout */}
            <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="New core skill..."
                className="admin-input" // 🚨 Use class name 'admin-input'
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
              <button 
                onClick={() => deleteItem('projects', project.id)} 
                className="admin-btn admin-delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Add Project Form */}
        <div className="admin-project-form-container"> {/* 🚨 Use class for layout */}
            <input
                type="text"
                value={newProject.title}
                onChange={(e) => setNewProject(p => ({ ...p, title: e.target.value }))}
                placeholder="Project Title"
                className="admin-input"
            />
            <textarea
                value={newProject.description}
                onChange={(e) => setNewProject(p => ({ ...p, description: e.target.value }))}
                placeholder="Description"
                rows="2"
                className="admin-textarea"
            />
            <input
                type="text"
                value={newProject.link}
                onChange={(e) => setNewProject(p => ({ ...p, link: e.target.value }))}
                placeholder="Project Link (URL)"
                className="admin-input"
            />
            <button onClick={handleAddProject} className="admin-btn admin-add-btn">
                Add New Project
            </button>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;