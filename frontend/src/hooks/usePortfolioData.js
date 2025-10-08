// hooks/usePortfolioData.js

import { useState, useEffect } from 'react';
import { initialPortfolioData } from '../data/portfolioData';

// Function to simulate a backend delay and return data
const fetchSimulatedData = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(JSON.parse(localStorage.getItem('portfolioData')) || initialPortfolioData);
    }, 500); // 500ms delay
  });
};

export const usePortfolioData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const generateId = () => 'id' + Math.random().toString(36).substring(2, 9);

  // Function to save data to LocalStorage (Simulated Backend Update)
  const saveAndRefreshData = (newData) => {
    localStorage.setItem('portfolioData', JSON.stringify(newData));
    setData(newData);
  };
  
  // Initial Data Fetch on Mount
  useEffect(() => {
    fetchSimulatedData()
      .then(result => {
        setData(result);
      })
      .catch(err => {
        setError("Could not load data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // --- CRUD Functions ---

  const updateDetail = (key, value) => {
    const newData = { ...data, [key]: value };
    saveAndRefreshData(newData);
  };

  const addItem = (type, newItem) => {
    const newData = {
      ...data,
      [type]: [...data[type], { id: generateId(), ...newItem }]
    };
    saveAndRefreshData(newData);
  };

  const deleteItem = (type, id) => {
    const newData = {
      ...data,
      [type]: data[type].filter(item => item.id !== id)
    };
    saveAndRefreshData(newData);
  };

  return {
    data,
    loading,
    error,
    updateDetail,
    addItem,
    deleteItem,
  };
};