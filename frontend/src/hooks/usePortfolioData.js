// hooks/usePortfolioData.js (Updated for Real API)

import { useState, useEffect } from 'react';
// import { initialPortfolioData } from '../data/portfolioData'; // ❌ REMOVE: No longer needed

// 🚨 Base URL must match your Express server setup
const API_BASE_URL = 'http://localhost:3001/api/v1'; 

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
      const [projectsRes] = await Promise.all([
        // REMOVE: fetch(`${API_BASE_URL}/skills`),
        fetch(`${API_BASE_URL}/projects`),
      ]);

      // Check for fetch errors (only checking projects now)
      if (!projectsRes.ok) {
         throw new Error("Failed to load project resources from the API.");
      }

      const projects = await projectsRes.json();

      setData(prevData => ({
        ...prevData,
        skills: [], // 🚨 Set skills to an empty array so it doesn't break rendering
        projects: projects,
        // ... rest of placeholders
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
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!response.ok) throw new Error('Failed to update item.');
      await fetchData(); // Refresh data from the DB

    } catch (err) {
      console.error('Update item error:', err);
    }
  };

  // CREATE: POST /api/v1/:type
  const addItem = async (type, newItem) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${type}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      if (!response.ok) throw new Error('Failed to add item.');
      await fetchData(); // Refresh data from the DB

    } catch (err) {
      console.error('Add item error:', err);
    }
  };

  // DELETE: DELETE /api/v1/:type/:id
  const deleteItem = async (type, id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: 'DELETE',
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
    deleteItem,
    fetchData // Expose fetch for manual refresh if needed
  };
};