import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useRegisterSW } from 'virtual:pwa-register/react';

import About from './components/About';
import Chatbot from './components/Chatbots';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Services from './components/Services';


const RequireAuth = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

function LandingPage({ onAdminClick }) {
  useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r);
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });
  
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Chatbot />
      <Footer onAdminClick={onAdminClick} />
    </>
  );
}

function App() {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate("/adminMaster");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="bg-white text-slate-900 scroll-smooth">
      <Routes>
        {/* LANDING */}
        <Route path="/" 
          element={<LandingPage onAdminClick={() => navigate("/login")} />} 
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;