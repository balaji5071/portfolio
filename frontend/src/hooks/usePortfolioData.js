// hooks/usePortfolioData.js (Updated for Real API)

import { useState, useEffect } from 'react';
// import { initialPortfolioData } from '../data/portfolioData'; // ❌ REMOVE: No longer needed

// 🚨 Base URL must match your Express server setup
export const API_BASE_URL = 'http://localhost:3001/api/v1'; 

export const usePortfolioData = () => {
  // Initialize data with empty arrays for safety, as we fetch everything
  const [data, setData] = useState({ 
    skills: [], 
    projects: [],
    // Add placeholders for simple fields until the 'About' endpoint is created
    name: "Balaji", 
    title: "Chief Innovation Officer",
    about: "Initializing data from API...",
    contact: { email: '', linkedin: '', github: '' }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Core Fetch Logic (READ) ---
 
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // 🚨 Only fetch Projects
      // Attach token when present for admin requests
      const token = sessionStorage.getItem('adminToken');
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      const [skillsRes, projectsRes, aboutRes] = await Promise.all([
        fetch(`${API_BASE_URL}/skills`, { headers }),
        fetch(`${API_BASE_URL}/projects`, { headers }),
        fetch(`${API_BASE_URL}/about`, { headers }),
      ]);

      // Check for fetch errors (only checking projects now)
      if (!projectsRes.ok) {
         throw new Error("Failed to load project resources from the API.");
      }
      if (!skillsRes.ok) {
         throw new Error("Failed to load skill resources from the API.");
      }

  const projects = await projectsRes.json();
  const skills = await skillsRes.json();
  const about = await aboutRes.json();

      setData(prevData => ({
        ...prevData,
        skills: skills,
        projects: projects,
        // Merge about fields into top-level data for backward compatibility
        name: about.name || prevData.name,
        title: about.title || prevData.title,
        about: about.about || prevData.about,
        contact: about.contact || prevData.contact,
      }));

    } catch (err) {
      console.error("API Fetch Error:", err);
      setError(`Error connecting to API or fetching data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }; 
  // Initial Data Fetch on Mount
  useEffect(() => {
    fetchData(); 
  }, []);


  // --- CRUD Functions (WRITE) ---

  // 🚨 Replaces updateDetail (for simple fields) and handles updates to arrays
  const updateItem = async (type, id, updates) => {
    try {
      const token = sessionStorage.getItem('adminToken');
      const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updates),
      });
      if (!response.ok) throw new Error('Failed to update item.');
      await fetchData(); // Refresh data from the DB

    } catch (err) {
      console.error('Update item error:', err);
    }
  };

  // Update simple top-level fields (About, name, title, contact, etc.)
  // This function updates local state immediately. If you implement a backend
  // endpoint for site-level details, you can extend this to persist changes.
  const updateDetail = (field, value) => {
    try {
      setData(prev => ({ ...prev, [field]: value }));
      // NOTE: no remote persistence yet. Add persistence call here if you add an API.
    } catch (err) {
      console.error('Update detail error:', err);
    }
  };

    // Persist About data to the backend (PUT /about). Requires admin token.
    const saveAbout = async (aboutPayload) => {
      try {
        const token = sessionStorage.getItem('adminToken');
        const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
        const res = await fetch(`${API_BASE_URL}/about`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(aboutPayload)
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.message || 'Failed to save About');
        }
        const updated = await res.json();
        // Reflect saved changes locally
        setData(prev => ({
          ...prev,
          name: updated.name || prev.name,
          title: updated.title || prev.title,
          about: updated.about || prev.about,
          contact: updated.contact || prev.contact,
        }));
        return updated;
      } catch (err) {
        console.error('Save about error:', err);
        throw err;
      }
    };

  // CREATE: POST /api/v1/:type
  const addItem = async (type, newItem) => {
    try {
      // Client-side lightweight guard for skills duplication to avoid 409s
      if (type === 'skills' && data.skills.some(s => s.name.toLowerCase() === (newItem.name || '').toLowerCase())) {
        throw new Error('Skill already exists (client-side check).');
      }
      const token = sessionStorage.getItem('adminToken');
      const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
      const response = await fetch(`${API_BASE_URL}/${type}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(newItem),
      });
      if (!response.ok) {
        if (response.status === 409) {
          // Return a clear error when the server says the resource conflicts
          const body = await response.json().catch(() => ({}));
          throw new Error(body.message || 'Conflict: item already exists.');
        }
        throw new Error('Failed to add item.');
      }
      await fetchData(); // Refresh data from the DB

    } catch (err) {
      console.error('Add item error:', err);
      // Bubble error up so callers (AdminPanel) can react (e.g., show alert)
      throw err;
    }
  };

  // DELETE: DELETE /api/v1/:type/:id
  const deleteItem = async (type, id) => {
    try {
      const token = sessionStorage.getItem('adminToken');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: 'DELETE',
        headers,
      });
      if (!response.ok) throw new Error('Failed to delete item.');
      await fetchData(); // Refresh data from the DB

    } catch (err) {
      console.error('Delete item error:', err);
    }
  };

  return {
    data,
    loading,
    error,
    addItem,
    updateItem, // 🚨 New generalized update handler
    updateDetail,
    saveAbout,
    deleteItem,
    fetchData // Expose fetch for manual refresh if needed
  };
};