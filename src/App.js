import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./My Components/home";
import GPACalculator from "./My Components/GPACalculator";
import CGPACalculator from "./My Components/CGPACalculator";
import Header from "./My Components/Header";
import './App.css';
import gradingSystems from "./utils/gradingSystems.json";
import About from "./My Components/About";
import Contact from "./My Components/Contact";




export default function App() {
  return (
    <Router>
      <Header />
      <div className="container mt-5">

        <Routes>
          {/* Home Page — select University + Type */}
          <Route path="/" element={<Home />} />

          {/* GPA Calculator Page */}
          <Route path="/gpa" element={<GPACalculator />} />

          {/* CGPA Calculator Page */}
          <Route path="/cgpa" element={<CGPACalculator />} />

          {/* About Page */}
<Route path="/about" element={<About />} />

{/* Contact Page */}
<Route path="/contact" element={<Contact />} />

        </Routes>
      </div>
    </Router>
  );
}
