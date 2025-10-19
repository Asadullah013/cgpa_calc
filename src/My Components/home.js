import React, { useState } from "react";
import gradingSystems from "../utils/gradingSystems.json";
import GPACalculator from "./GPACalculator";
import CGPACalculator from "./CGPACalculator";
import GPAPredictor from "./GPAPredictor"; // ✅ New import

export default function Home() {
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const [calcType, setCalcType] = useState(""); // "GPA" | "CGPA" | "Predictor"
  const [showCalculator, setShowCalculator] = useState(false);

  const handleContinue = () => {
    if (!selectedUniversity || !calcType) {
      alert("Please select both University and Calculator type!");
      return;
    }
    setShowCalculator(true);
  };

  const handleReset = () => {
    setSelectedUniversity(null);
    setCalcType("");
    setShowCalculator(false);
  };

  return (
    <div className="container py-5">
      {/* --- Home Selection Section --- */}
      {!showCalculator && (
        <div
          className="card shadow p-4 mx-auto"
          style={{ maxWidth: "700px", width: "100%" }}
        >
          <div className="text-center d-flex align-items-center justify-content-center mb-4">
            <img src="/home.png" alt="Logo" className="home-logo" />
          </div>

          {/* --- University Dropdown --- */}
          <div className="mb-3">
            <label className="form-label fw-bold">Select University</label>
            <select
              className="form-select"
              value={selectedUniversity?.name || ""}
              onChange={(e) => {
                const uni = gradingSystems.universities.find(
                  (u) => u.name === e.target.value
                );
                setSelectedUniversity(uni || null);
              }}
            >
              <option value="">-- Choose University --</option>
              {gradingSystems.universities.map((uni, i) => (
                <option key={i} value={uni.name}>
                  {uni.name}
                </option>
              ))}
            </select>
          </div>

          {/* --- Calculator Type Dropdown --- */}
          <div className="mb-3">
            <label className="form-label fw-bold">Select Type</label>
            <select
              className="form-select"
              value={calcType}
              onChange={(e) => setCalcType(e.target.value)}
            >
              <option value="">-- Choose Calculator --</option>
              <option value="GPA">GPA Calculator</option>
              <option value="CGPA">CGPA Calculator</option>
              <option value="Predictor">GPA Predictor</option> {/* ✅ Added */}
            </select>
          </div>

          {/* --- Continue Button --- */}
          <button
            onClick={handleContinue}
            className="btn btn-primary w-100 mt-2"
          >
            Continue
          </button>
        </div>
      )}

      {/* --- Show Calculator Section --- */}
      {showCalculator && (
        <div className="mx-auto" style={{ maxWidth: "700px", width: "100%" }}>
         <div className="text-end mb-3">
  <button
    className="btn btn-outline-secondary btn-sm"
    onClick={() => setShowCalculator(false)} // ✅ only hide calculator
  >
    ← Back
  </button>
</div>


          {calcType === "GPA" && selectedUniversity && (
            <GPACalculator selectedUniversity={selectedUniversity} />
          )}

          {calcType === "CGPA" && selectedUniversity && (
            <CGPACalculator selectedUniversity={selectedUniversity} />
          )}

          {calcType === "Predictor" && selectedUniversity && (
            <GPAPredictor selectedUniversity={selectedUniversity} />
          )}
        </div>
      )}
    </div>
  );
}
