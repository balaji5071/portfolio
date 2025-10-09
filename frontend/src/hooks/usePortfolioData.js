// hooks/usePortfolioData.js (Updated with Certificates)

import { useState, useEffect } from 'react';

export const API_BASE_URL = 'http://localhost:3001/api/v1'; 

export const usePortfolioData = () => {
  const [data, setData] = useState({ 
    skills: [], 
    projects: [],
    certificates: [], // 🚨 NEW: Added certificates to default state
    // Add placeholders for simple fields until the 'About' endpoint is created
    name: "Balaji", 
    title: "Visionary Technologist & Future Cybersecurity Leader",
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
      const token = sessionStorage.getItem('adminToken');
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      
      // 🚨 FIX: Fetch all four resources concurrently
      const [skillsRes, projectsRes, aboutRes, certsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/skills`, { headers }),
        fetch(`${API_BASE_URL}/projects`, { headers }),
        fetch(`${API_BASE_URL}/about`, { headers }),
        fetch(`${API_BASE_URL}/certificates`, { headers }), // 🚨 NEW FETCH
      ]);

      if (!projectsRes.ok || !skillsRes.ok || !aboutRes.ok || !certsRes.ok) {
         throw new Error("Failed to load one or more resources from the API.");
      }

      const projects = await projectsRes.json();
      const skills = await skillsRes.json();
      const about = await aboutRes.json();
      const certificates = await certsRes.json(); // 🚨 NEW JSON PARSE

      setData(prevData => ({
        ...prevData,
        skills: skills,
        projects: projects,
        certificates: certificates, // 🚨 INTEGRATE CERTIFICATES
        // Merge about fields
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
      await fetchData(); 
    } catch (err) {
      console.error('Update item error:', err);
    }
  };

  const updateDetail = (field, value) => {
    // ... existing logic ...
    try {
      setData(prev => ({ ...prev, [field]: value }));
    } catch (err) {
      console.error('Update detail error:', err);
    }
  };

  const saveAbout = async (aboutPayload) => {
    // ... existing logic ...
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

  const addItem = async (type, newItem) => {
    try {
      // Client-side lightweight guard for duplication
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
          const body = await response.json().catch(() => ({}));
          throw new Error(body.message || 'Conflict: item already exists.');
        }
        throw new Error('Failed to add item.');
      }
      await fetchData(); 
    } catch (err) {
      console.error('Add item error:', err);
      throw err;
    }
  };

  const deleteItem = async (type, id) => {
    try {
      const token = sessionStorage.getItem('adminToken');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: 'DELETE',
        headers,
      });
      if (!response.ok) throw new Error('Failed to delete item.');
      await fetchData(); 
    } catch (err) {
      console.error('Delete item error:', err);
    }
  };

  return {
    data,
    loading,
    error,
    addItem,
    updateItem,
    updateDetail,
    saveAbout,
    deleteItem,
    fetchData
  };
};