import React, { useState } from "react";
import calculateCGPA from "../utils/calculateCGPA.js";

export default function CGPACalculator({ selectedUniversity }) {
  const [semesters, setSemesters] = useState([{ gpa: "", credit: "" }]);
  const [cgpaResult, setCgpaResult] = useState(null);

  const handleChange = (index, field, value) => {
    const updated = [...semesters];
    updated[index][field] = value;
    setSemesters(updated);
  };

  const addSemester = () => {
    setSemesters([...semesters, { gpa: "", credit: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = calculateCGPA(semesters, selectedUniversity.gradingScale);
    setCgpaResult(result);
  };

  return (
    <div
      className="card shadow-sm p-4 mt-3 mx-auto"
      style={{ maxWidth: "700px", width: "100%" }}
    >
      <img src="/cgpa.png" alt="App Logo" className="calc-logo" />


      <p className="text-center text-secondary">
        University: <strong>{selectedUniversity?.name || "Not selected"}</strong>
      </p>

      <form onSubmit={handleSubmit}>
        {semesters.map((sem, i) => (
          <div className="row mb-3" key={i}>
            <div className="col">
              <input
                type="number"
                className="form-control"
                placeholder="Semester GPA"
                value={sem.gpa}
                onChange={(e) => handleChange(i, "gpa", e.target.value)}
                required
                step="0.01"
              />
            </div>
            <div className="col">
              <input
                type="number"
                className="form-control"
                placeholder="Credit Hours"
                value={sem.credit}
                onChange={(e) => handleChange(i, "credit", e.target.value)}
                required
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addSemester}
          className="btn btn-outline-secondary w-100 mb-3"
        >
          + Add Semester
        </button>

        <button type="submit" className="btn btn-primary w-100">
          Calculate CGPA
        </button>
      </form>

      {cgpaResult && (
        <div className="alert alert-success mt-4 text-center">
          <p>Your CGPA is: <strong>{cgpaResult.cgpa}</strong></p>
          <p>Equivalent Grade: <strong>{cgpaResult.letter}</strong></p>
        </div>
      )}
    </div>
  );
}
