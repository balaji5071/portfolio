// App.jsx

import React, { useState } from "react";
// Import all components and the hook
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel"; // NEW
import { usePortfolioData } from "./hooks/usePortfolioData"; // NEW
import "./App.css";

function App() {
  const { data, loading, error, updateDetail, addItem, deleteItem } = usePortfolioData();
  const [mode, setMode] = useState('portfolio'); // 'portfolio' or 'admin'

  // 1. Handle Loading and Error
  if (loading) {
    return <div className="loading-screen" style={{ textAlign: 'center', padding: '10rem', fontSize: '2rem' }}>
             Loading Strategic Data...
           </div>;
  }

  if (error) {
    return <div className="error-screen" style={{ color: 'red', textAlign: 'center', padding: '10rem' }}>
             Error loading data: {error}
           </div>;
  }
  
  // 2. Handle Admin Mode
  if (mode === 'admin') {
    return (
      <div className="App">
        <AdminPanel 
          data={data} 
          addItem={addItem} 
          deleteItem={deleteItem} 
          updateDetail={updateDetail}
          setMode={setMode} 
        />
      </div>
    );
  }

  // 3. Portfolio View
  return (
    <div className="App">
      {/* Navbar will need a button to switch mode */}
      <Navbar setMode={setMode} /> 
      {/* All portfolio components MUST use the 'data' prop now */}
      <Hero data={data} />
      <About data={data} />
      <Skills data={data} />
      <Projects data={data} /> 
      <Contact data={data} />
      <Footer />
    </div>
  );
}

export default App;