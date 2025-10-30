import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./My Components/home";
import GPACalculator from "./My Components/GPACalculator";
import CGPACalculator from "./My Components/CGPACalculator";
import Header from "./My Components/Header";
import './App.css';
import About from "./My Components/About";
import Contact from "./My Components/Contact";
import PrivacyPolicy from "./My Components/PrivacyPolicy";
import { Terms } from "./My Components/Terms";
import { Blog } from "./My Components/Blog";
import { GPAvsCGPA } from "./My Components/GPAvsCGPA";
import Footer from "./My Components/Footer";

function AppContent() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div id="app-root">
      <Header />

      <main className={isHome ? "main-content" : "center-pages"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gpa" element={<GPACalculator />} />
          <Route path="/cgpa" element={<CGPACalculator />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/gpa-vs-cgpa" element={<GPAvsCGPA />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
