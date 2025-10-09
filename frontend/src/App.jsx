// App.jsx (Corrected Final Version)

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Import all components and the hook
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel"; 
import AdminLogin from "./components/AdminLogin";
import { usePortfolioData } from "./hooks/usePortfolioData"; 
import "./App.css";

function App() {
  const { 
    data, loading, error, updateDetail, addItem, deleteItem, updateItem, fetchData
  , saveAbout } = usePortfolioData();

  if (loading) return <div className="loading-screen">Loading...</div>;
  if (error) return <div className="error-screen">Error loading data: {error}</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className="App">
            <Navbar />
            <Hero data={data} />
            <About data={data} />
            <Skills data={data} />
            <Projects data={data} />
            <Certificates data={data} />
            <Contact data={data} />
            <Footer />
          </div>
        } />

        <Route path="/admin" element={
          // Simple client-side guard: check a session flag; for production replace with proper auth
          sessionStorage.getItem('isAdmin') ? (
            <AdminPanel
              data={data}
              addItem={addItem}
              deleteItem={deleteItem}
              updateItem={updateItem}
              updateDetail={updateDetail}
              fetchData={fetchData}
              saveAbout={saveAbout}
            />
          ) : (
            <Navigate to="/admin/login" replace />
          )
        } />

        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Fallback: redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;