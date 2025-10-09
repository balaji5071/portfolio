// components/AdminPanel.jsx (With Edit/Update Functionality)

import React, { useState } from 'react';
import './Admin.css'; 

// The component receives data and CRUD handlers
// 🚨 Assumes updateItem is passed in via props
import { useNavigate } from 'react-router-dom';

function AdminPanel({ data, addItem, deleteItem, updateItem, updateDetail, fetchData, saveAbout }) { 
  
  // --- Local State ---
  const [newSkill, setNewSkill] = useState('');
  const [newAbout, setNewAbout] = useState(data.about);
  const [newProject, setNewProject] = useState({ title: '', description: '', link: '' });
  
  // 🚨 NEW STATE: Holds the project object currently being edited, or null.
  const [editingProject, setEditingProject] = useState(null); 
  // -------------------

  // Handlers for Simple Text Updates (About, Name, Title)
  const handleUpdateAbout = async () => {
    try {
      // Persist to backend via saveAbout when available
      if (saveAbout) {
        // Persist only the 'about' field so we don't overwrite contact/name/title unintentionally
        await saveAbout({ about: newAbout });
      } else {
        updateDetail('about', newAbout);
      }
      alert('Strategic Vision updated!');
    } catch (err) {
      alert(err.message || 'Failed to save strategic vision');
    }
  };

  // Keep local textarea in sync when data.about updates
  React.useEffect(() => {
    setNewAbout(data.about || '');
  }, [data.about]);

  // Handlers for Skills (Add/Delete)
  const handleAddSkill = () => {
    if (newSkill.trim()) {
      // 'skills' is the resource type, { name: value } is the payload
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

  // Handlers for Projects (Add/Delete)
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

  // 🚨 NEW: Starts the editing process by setting the state
  const startEditProject = (project) => {
    // Set the state to the current project data
    setEditingProject(project); 
  };

  // 🚨 NEW: Handles saving the edited project data
  const handleSaveProjectEdit = () => {
    if (editingProject.title.trim() && editingProject.description.trim()) {
      // 🚨 Call the updateItem handler from the hook
      updateItem('projects', editingProject.id, {
        title: editingProject.title,
        description: editingProject.description,
        link: editingProject.link,
      });
      setEditingProject(null); // Close the edit form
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

      {/* 2. Skills Management (Edit functionality would be added similarly here) */}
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
              {/* Add an Edit button here for skills later */}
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
                  {/* 🚨 EDIT BUTTON ADDED HERE */}
                  <button 
                    onClick={() => startEditProject(project)} 
                    className="admin-btn admin-edit-btn" 
                    style={{ backgroundColor: '#ffc107', color: '#111', marginRight: '10px' }}>
                    Edit
                  </button>
                  <button 
                    onClick={() => deleteItem('projects', project.id)} 
                    className="admin-btn admin-delete-btn">
                    Delete
                  </button>
              </div>
            </li>
          ))}
        </ul>

        {/* 🚨 EDIT FORM (CONDITIONAL RENDERING) */}
        {editingProject && (
          <div className="admin-edit-form admin-card" style={{ marginTop: '20px', border: '1px solid #ffc107' }}>
            <h4>Editing: {editingProject.title}</h4>
            <div className="admin-project-form-container">
              <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject(p => ({ ...p, title: e.target.value }))}
                  className="admin-input"
              />
              <textarea
                  value={editingProject.description}
                  onChange={(e) => setEditingProject(p => ({ ...p, description: e.target.value }))}
                  rows="2"
                  className="admin-textarea"
              />
              <input
                  type="text"
                  value={editingProject.link}
                  onChange={(e) => setEditingProject(p => ({ ...p, link: e.target.value }))}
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
            <input
                type="text"
                value={newProject.title}
                onChange={(e) => setNewProject(p => ({ ...p, title: e.target.value }))}
                placeholder="Project Title"
                className="admin-input"
            />
            {/* ... rest of Add form inputs ... */}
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