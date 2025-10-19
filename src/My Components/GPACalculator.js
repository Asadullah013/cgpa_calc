import React, { useState } from "react";
import calculateGPA from "../utils/calculateGPA.js";

export default function GPACalculator({ selectedUniversity }) {
  const [subjects, setSubjects] = useState([{ grade: "", credit: "" }]);
  const [gpa, setGpa] = useState(null);

  const handleChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  const addSubject = () => {
    setSubjects([...subjects, { grade: "", credit: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const numericSubjects = subjects.map((s) => ({
      grade: s.grade,
      credit: Number(s.credit),
    }));

    const result = calculateGPA(numericSubjects, selectedUniversity.gradingScale);
    setGpa(result);
  };

  return (
    <div
      className="card shadow-sm p-4 mt-3 mx-auto"
      style={{ maxWidth: "700px", width: "100%" }}
    >
      <img src="/gpa.png" alt="GPA Logo" className="calc-logo" />
      <p className="text-center text-secondary">
        University: <strong>{selectedUniversity.name}</strong>
      </p>

      {/* ---------- GPA Form ---------- */}
      <form onSubmit={handleSubmit}>
        {subjects.map((subj, i) => (
          <div className="row mb-3" key={i}>
            <div className="col">
              <select
                className="form-select"
                style={{ fontFamily: "monospace", whiteSpace: "pre" }}
                value={subj.grade}
                onChange={(e) => handleChange(i, "grade", e.target.value)}
                required
              >
                <option value="">Select Grade</option>
                {Object.entries(selectedUniversity.gradingScale).map(
                  ([grade, info]) => {
                    const range = info.range ? info.range : info.note ? info.note : "";
                    const targetColumn = 5;
                    const spacesNeeded = Math.max(1, targetColumn - grade.length);
                    const spaces = " ".repeat(spacesNeeded);
                    return (
                      <option key={grade} value={grade}>
                        {`${grade}${spaces}(${range})`}
                      </option>
                    );
                  }
                )}
              </select>
            </div>

            <div className="col">
              <input
                type="number"
                className="form-control"
                placeholder="Credit hours"
                value={subj.credit}
                onChange={(e) => handleChange(i, "credit", e.target.value)}
                required
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addSubject}
          className="btn btn-outline-secondary w-100 mb-3"
        >
          + Add Course
        </button>

        <button type="submit" className="btn btn-primary w-100">
          Calculate GPA
        </button>
      </form>

      {/* ---------- GPA Result ---------- */}
      {gpa !== null && (
        <div className="alert alert-success mt-4 text-center">
          <p>Your GPA is: <strong>{gpa.gpa}</strong></p>
          <p>Equivalent Grade: <strong>{gpa.letter}</strong></p>
        </div>
      )}

      {/* ---------- Grading System Table ---------- */}
      {selectedUniversity?.gradingScale && (
        <div className="mt-4">
          <h5 className="text-center mb-3">Grading System</h5>
          <div className="table-responsive">
            <table className="table table-bordered table-striped text-center">
              <thead className="table-success">
                <tr>
                  <th>Grade</th>
                  <th>Grade Point</th>
                  <th>Percentage / Note</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(selectedUniversity.gradingScale).map(
                  ([grade, info]) => (
                    <tr key={grade}>
                      <td><strong>{grade}</strong></td>
                      <td>{info.points !== undefined ? info.points : "-"}</td>
                      <td>{info.range ? info.range : info.note ? info.note : "-"}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
